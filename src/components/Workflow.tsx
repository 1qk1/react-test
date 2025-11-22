import { useCallback } from 'react';
import { ReactFlow, type NodeChange, type EdgeChange, type Connection } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import CustomNode from './customNode';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../store/store';
import type { NodeData } from '../store/workflowSlice';
import {
  onNodesChange,
  onEdgesChange,
  onConnect,
  setSelectedNode,
} from '../store/workflowSlice';
 
export default function Workflow() {
  const dispatch = useDispatch();
  const { nodes, edges, selectedNodeId } = useSelector((state: RootState) => state.workflow);


  const onNodeClick = useCallback((_event: React.MouseEvent, node: { id: string; data: NodeData; type: string }) => {
    dispatch(setSelectedNode(node.id));
  }, [dispatch]);
  
  const handleNodesChange = useCallback((changes: NodeChange[]) => {
    dispatch(onNodesChange(changes));
  }, [dispatch]);

  const handleEdgesChange = useCallback((changes: EdgeChange[]) => {
    dispatch(onEdgesChange(changes));
  }, [dispatch]);

  const handleConnect = useCallback((connection: Connection) => {
    dispatch(onConnect(connection));
  }, [dispatch]);
 
  return (
    <div style={{ width: '100vw', height: '100vh', backgroundColor: 'lightblue' }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={{
          startNode: (props) => <CustomNode {...props} selectedNodeId={selectedNodeId} onClick={onNodeClick} />,
          serviceNode: (props) => <CustomNode {...props} selectedNodeId={selectedNodeId} onClick={onNodeClick} />,
          decisionNode: (props) => <CustomNode {...props} selectedNodeId={selectedNodeId} onClick={onNodeClick} />,
          endNode: (props) => <CustomNode {...props} selectedNodeId={selectedNodeId} onClick={onNodeClick} />,
        }}
        onClick={() => dispatch(setSelectedNode(null))}
        onNodesChange={handleNodesChange}
        onEdgesChange={handleEdgesChange}
        onConnect={handleConnect}
        fitView
      />
    </div>
  );
}
