// frontend/src/submit.js
import { useReactFlow } from 'reactflow';
import { Button } from 'antd';

export const SubmitButton = () => {
  const { getNodes, getEdges } = useReactFlow();

  const handleSubmit = async () => {
    const nodes = getNodes();
    const edges = getEdges();

    const pipeline = {
      nodes,
      edges,
    };

    try {
      const response = await fetch('https://take-home-task-backend-1.onrender.com/pipelines/parse', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(pipeline),
      });

      const result = await response.json();

      const message = `
        Pipeline Analysis:
        • Number of Nodes: ${result.num_nodes}
        • Number of Edges: ${result.num_edges}
        • Is DAG: ${result.is_dag ? 'Yes ✅' : 'No ❌ (contains cycle)'}
      `;

      alert(message.trim());
    } catch (error) {
      alert('Error connecting to backend. Is it running on port 8000?');
      console.error(error);
    }
  };

  return (
    <Button type="primary" size="large" onClick={handleSubmit}>
      Submit Pipeline
    </Button>
  );
};