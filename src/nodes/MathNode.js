import { BaseNode } from './BaseNode';

export const MathNode = ({ id, data }) => {
  return (
    <BaseNode 
      id={id} 
      data={{ label: 'Math' }} 
      type="math"  // ← added
      targetHandles={[{ id: 'a' }, { id: 'b' }]} 
      sourceHandles={[{ id: 'result' }]}
    >
      <div>Add / Multiply two numbers</div>
    </BaseNode>
  );
};