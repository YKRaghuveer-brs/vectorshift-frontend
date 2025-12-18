import { BaseNode } from './BaseNode';

export const ConditionNode = ({ id }) => {
  return (
    <BaseNode 
      id={id} 
      data={{ label: 'If Condition' }} 
      type="condition"
      targetHandles={[{ id: 'condition' }]} 
      sourceHandles={[{ id: 'true' }, { id: 'false' }]}
    >
      <div>Branch based on condition</div>
    </BaseNode>
  );
};