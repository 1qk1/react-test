import { Position, Handle } from '@xyflow/react';
import Classes from './customNode.module.scss';

import type { NodeProps } from '@xyflow/react';
import type { NodeData } from '../store/workflowSlice';

interface CustomNodeProps extends NodeProps {
  selectedNodeId: string | null;
  onClick: (_event: React.MouseEvent, node: { id: string; data: NodeData; type: string }) => void;
  data: NodeData;
  id: string;
}

function CustomNode({selectedNodeId, onClick, id, data, type }: CustomNodeProps) {
  return (
    <div onClick={event => {
      event.stopPropagation();
      onClick(event, { id, data, type });
    }} className={`${Classes.customNode} ${Classes[type]} ${selectedNodeId === id ? Classes.selected : ''}`}>
      <div className="node-body">
        <p>{data.label}</p>
        {data.description && <p><small>{data.description}</small></p>}
        <Handle type="source" position={Position.Top} />
        <Handle type="target" position={Position.Bottom} />
      </div>
    </div>
  );
}

export default CustomNode;
