import React, { useCallback, useState } from 'react'
import './EditPanel.scss'
import { updateNodeData, type NodeData } from '../store/workflowSlice';
import { useDispatch } from 'react-redux';

interface EditPanelProps {
  selectedNodeId: string | null;
  data: NodeData;
  id: string;
}

const EditPanel: React.FC<EditPanelProps> = ({selectedNodeId, data, id}) => {
  const dispatch = useDispatch();

  const onChange = useCallback((change: { id: string; data: Partial<NodeData> }) => {
    dispatch(updateNodeData(change));
  }, [dispatch]);

  const [labelError, setLabelError] = useState<string | null>(data.label === '' ? 'Label cannot be empty' : null);

  const handleLabelChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const newLabel = event.target.value;
    if (newLabel.trim() === '') {
      setLabelError('Label cannot be empty');
    } else {
      setLabelError(null);
      onChange({ id: id, data: { label: newLabel } });
    }
  }, [id, onChange]);

  const handleDescriptionChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    onChange({ id: id, data: { description: event.target.value } });
  }, [id, onChange]);

  if (!selectedNodeId) {
    return null;
  }
  
  return (
    <div className="editPanel">
      <label htmlFor="labelInput">Label:</label>
      <input type="text" id="labelInput" name="labelInput" value={data.label} onChange={handleLabelChange} className={labelError ? 'input-error' : ''} />
      {labelError && <p className="error-message">{labelError}</p>}
      <label htmlFor="descriptionInput">Description:</label>
      <input type="text" id="descriptionInput" name="descriptionInput" value={data.description} onChange={handleDescriptionChange} />
    </div>
  )
}

export default EditPanel