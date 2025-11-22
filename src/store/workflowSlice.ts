import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { Node, Edge, NodeChange, EdgeChange, Connection } from '@xyflow/react';
import { applyNodeChanges, applyEdgeChanges, addEdge } from '@xyflow/react';
import type { RootState } from './store';

const initialNodes = [
  { id: 'startNode', type: "startNode", position: { x: 0, y: 0 }, data: { label: 'Start', description: "" } },
  { id: 'serviceNode', type: "serviceNode", position: { x: 0, y: 100 }, data: { label: 'Service', description: "" } },
  { id: 'decisionNode', type: "decisionNode", position: { x: 0, y: 200 }, data: { label: 'Decision', description: "" } },
  { id: 'endNode', type: "endNode", position: { x: 0, y: 300 }, data: { label: 'End', description: "" } },
];

export interface NodeData {
  [key: string]: unknown; // Add index signature
  label: string;
  description?: string;
  serviceName?: string;
  type?: string;
}

interface WorkflowState {
  nodes: Node<NodeData>[];
  edges: Edge[];
  selectedNodeId: string | null;
}

const initialState: WorkflowState = {
  nodes: initialNodes,
  edges: [],
  selectedNodeId: null,
};

export const workflowSlice = createSlice({
  name: 'workflow',
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    onNodesChange: (state, action: PayloadAction<NodeChange[]>) => {
      state.nodes = applyNodeChanges(action.payload, state.nodes) as Node<NodeData>[];
    },
    onEdgesChange: (state, action: PayloadAction<EdgeChange[]>) => {
      state.edges = applyEdgeChanges(action.payload, state.edges) as Edge[];
    },
    onConnect: (state, action: PayloadAction<Connection>) => {
      state.edges = addEdge(action.payload, state.edges);
    },
    addNode: (state, action: PayloadAction<Node<NodeData>>) => {
      state.nodes.push(action.payload);
    },
    updateNodeData: (state, action: PayloadAction<{ id: string; data: Partial<NodeData> }>) => {
      const node = state.nodes.find((n) => n.id === action.payload.id);
      if (node) {
        node.data = { ...node.data, ...action.payload.data };
      }
    },
    setSelectedNode: (state, action: PayloadAction<string | null>) => {
      state.selectedNodeId = action.payload;
    },
  },
});

export const { onNodesChange, onEdgesChange, onConnect, addNode, updateNodeData, setSelectedNode } = workflowSlice.actions

export const selectWorkflowJson = (state: RootState) => {
  const workflowStructure = {
    nodes: state.workflow.nodes.map((node: Node<NodeData>) => ({
      id: node.id,
      type: node.type,
      position: node.position,
      data: node.data,
    })),
    edges: state.workflow.edges.map((edge: Edge) => ({
      id: edge.id,
      source: edge.source,
      target: edge.target,
      sourceHandle: edge.sourceHandle,
      targetHandle: edge.targetHandle,
    })),
  };
  return JSON.stringify(workflowStructure, null, 2);
}
  
export default workflowSlice.reducer