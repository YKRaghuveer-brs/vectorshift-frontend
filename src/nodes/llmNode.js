// src/nodes/LLMNode.js
import { BaseNode } from './BaseNode';

export const LLMNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      data={{ label: 'LLM' }}
      type="llm"
      targetHandles={[
        { id: 'system' },
        { id: 'prompt' }
      ]}
      sourceHandles={[{ id: 'response' }]}
    >
      <div style={{ textAlign: 'center', fontStyle: 'italic' }}>
        This is a LLM.
      </div>
    </BaseNode>
  );
};