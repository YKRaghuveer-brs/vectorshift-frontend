import { BaseNode } from './BaseNode';

export const SearchNode = ({ id }) => {
  return (
    <BaseNode 
      id={id} 
      data={{ label: 'Web Search' }} 
      type="search"
      targetHandles={[{ id: 'query' }]} 
      sourceHandles={[{ id: 'results' }]}
    >
      <div>Searches the web</div>
    </BaseNode>
  );
};