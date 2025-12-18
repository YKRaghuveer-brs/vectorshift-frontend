// src/ui.js
import { useRef, useCallback, useState } from 'react';
import ReactFlow, { Controls, Background, MiniMap } from 'reactflow';
import { InputNode } from './nodes/inputNode';
import { LLMNode } from './nodes/llmNode';
import { OutputNode } from './nodes/outputNode';
import { TextNode } from './nodes/textNode';
import { MathNode } from './nodes/MathNode';
import { EmailNode } from './nodes/EmailNode';
import { SearchNode } from './nodes/SearchNode';
import { JSONNode } from './nodes/JSONNode';
import { ConditionNode } from './nodes/ConditionNode';

import 'reactflow/dist/style.css';

const gridSize = 20;
const proOptions = { hideAttribution: true };

const nodeTypes = {
  customInput: InputNode,
  llm: LLMNode,
  customOutput: OutputNode,
  text: TextNode,
  math: MathNode,
  email: EmailNode,
  search: SearchNode,
  json: JSONNode,
  condition: ConditionNode,
};

export const PipelineUI = ({ nodes, edges, onNodesChange, onEdgesChange, onConnect, addNode, getNodeID }) => {
  const reactFlowWrapper = useRef(null);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);

  const getInitNodeData = (nodeID, type) => {
    return { id: nodeID, nodeType: type };
  };

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();

      const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
      const appData = event.dataTransfer.getData('application/reactflow');

      if (!appData) return;

      const { nodeType: type } = JSON.parse(appData);

      if (!type) return;

      const position = reactFlowInstance.project({
        x: event.clientX - reactFlowBounds.left,
        y: event.clientY - reactFlowBounds.top,
      });

      const nodeID = getNodeID(type);
      const newNode = {
        id: nodeID,
        type,
        position,
        data: getInitNodeData(nodeID, type),
      };

      addNode(newNode);
    },
    [reactFlowInstance, addNode, getNodeID]
  );

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  return (
    <div ref={reactFlowWrapper} style={{ width: '100vw', height: '80vh' }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onInit={setReactFlowInstance}
        onDrop={onDrop}
        onDragOver={onDragOver}
        nodeTypes={nodeTypes}
        proOptions={proOptions}
        snapToGrid={true}
        snapGrid={[gridSize, gridSize]}
        connectionLineType="smoothstep"
      >
        <Background color="#aaa" gap={gridSize} />
        <Controls />
        <MiniMap
          nodeColor={(node) => {
            const colors = {
              customInput: '#1677ff',
              llm: '#722ed1',
              customOutput: '#52c41a',
              text: '#fa8c16',
              math: '#13c2c2',
              email: '#eb2f96',
              search: '#08979c',
              json: '#fadb14',
              condition: '#a0d911',
            };
            return colors[node.type] || '#d9d9d9';
          }}
        />
      </ReactFlow>
    </div>
  );
};