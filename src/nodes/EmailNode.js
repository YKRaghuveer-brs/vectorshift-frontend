import { BaseNode } from './BaseNode';

export const EmailNode = ({ id }) => {
  return (
    <BaseNode 
      id={id} 
      data={{ label: 'Send Email' }} 
      type="email"
      targetHandles={[{ id: 'to' }, { id: 'subject' }, { id: 'body' }]}
    >
      <div>Sends an email</div>
    </BaseNode>
  );
};