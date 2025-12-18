// import { PipelineToolbar } from './toolbar';
// import { PipelineUI } from './ui';
// import { SubmitButton } from './submit';
// import { MathNode } from './nodes/MathNode';
// import { EmailNode } from './nodes/EmailNode';
// import { SearchNode } from './nodes/SearchNode';
// import { JSONNode } from './nodes/JSONNode';
// import { ConditionNode } from './nodes/ConditionNode';
// import 'antd/dist/reset.css'; 
// function App() {
//   return (
//     <div>
//       <PipelineToolbar />
//       <PipelineUI />
//       <SubmitButton />
//     </div>
//   );
// }

// export default App;

// src/App.js

// src/App.js
import { ReactFlowProvider } from 'reactflow';
import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';

import 'antd/dist/reset.css';
import 'reactflow/dist/style.css';

const FlowWithProvider = () => {
  const {
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    addNode,
    getNodeID,
  } = useStore(
    (state) => ({
      nodes: state.nodes,
      edges: state.edges,
      onNodesChange: state.onNodesChange,
      onEdgesChange: state.onEdgesChange,
      onConnect: state.onConnect,
      addNode: state.addNode,
      getNodeID: state.getNodeID,
    }),
    shallow
  );

  return (
    <ReactFlowProvider>
      <PipelineUI
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        addNode={addNode}
        getNodeID={getNodeID}
      />
      {/* Move SubmitButton INSIDE the provider */}
      <div style={{
        position: 'absolute',
        left: '50%',
        bottom: '30px',
        transform: 'translateX(-50%)',
        zIndex: 10,
      }}>
        <SubmitButton />
      </div>
    </ReactFlowProvider>
  );
};

function App() {
  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative' }}>
      <PipelineToolbar />
      <FlowWithProvider />
    </div>
  );
}

export default App;