import React from 'react'
import './AddNodePanel.scss'

interface AddNodePanelProps {
  onAddNode: (nodeType: string) => void;
  onExportWorkflow: () => void;
}

const AddNodePanel: React.FC<AddNodePanelProps> = ({ onAddNode, onExportWorkflow }) => {
  return (
    <div className="addNodePanelWrapper">
      <p>Add node to workflow</p>
      <button className="startNodeButton" onClick={() => onAddNode('startNode')}>Start Node</button>
      <button className="serviceNodeButton" onClick={() => onAddNode('serviceNode')}>Service Node</button>
      <button className="decisionNodeButton" onClick={() => onAddNode('decisionNode')}>Decision Node</button>
      <button className="endNodeButton" onClick={() => onAddNode('endNode')}>End Node</button>
      <button className="exportWorkflowButton" onClick={onExportWorkflow}>Export Workflow JSON</button>
    </div>
  )
}

export default AddNodePanel