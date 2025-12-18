import { BaseNode } from './BaseNode';

export const JSONNode = ({ id }) => {
  return (
    <BaseNode 
      id={id} 
      data={{ label: 'Parse JSON' }} 
      type="json"
      targetHandles={[{ id: 'input' }]} 
      sourceHandles={[{ id: 'output' }]}
    >
      <div>Parses JSON string</div>
    </BaseNode>
  );
};