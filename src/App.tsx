import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { v4 as uuidv4 } from 'uuid';

import { addNode, selectWorkflowJson } from './store/workflowSlice';
import AddNodePanel from './components/AddNodePanel';
import Workflow from './components/Workflow';
import EditPanel from './components/EditPanel';
import type { RootState } from './store/store';

export default function App() {
  const dispatch = useDispatch();
  const selectedNodeId = useSelector((state: RootState) => state.workflow.selectedNodeId);
  const workflowJson = useSelector(selectWorkflowJson);
  const data = useSelector((state: RootState) => {
    const node = state.workflow.nodes.find(n => n.id === selectedNodeId);
    return node ? node.data : { label: '', description: '' };
  });
  const id = selectedNodeId as string;

  const handleExportWorkflow = useCallback(() => {
    const blob = new Blob([workflowJson], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'workflow.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [workflowJson]);

  const onAddNode = useCallback((nodeType: string) => {
    const newNode = {
      id: uuidv4(),
      type: nodeType,
      position: { x: Math.random() * 250, y: Math.random() * 250 },
      data: { label: `${nodeType.replace('Node', '')} Node`, description: "" }
    };
    dispatch(addNode(newNode));
  }, [dispatch]);
 
  return (
    <div>
      <AddNodePanel onAddNode={onAddNode} onExportWorkflow={handleExportWorkflow} />
      {selectedNodeId && <EditPanel selectedNodeId={selectedNodeId} data={data} id={id} />}
      <Workflow />
    </div>
  );
}
