import { Handle, Position } from 'reactflow';
import { Card } from 'antd';

export const BaseNode = ({ id, data, children, sourceHandles = [], targetHandles = [], type }) => {
  const colorMap = {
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
  const headerBg = colorMap[type] || '#d9d9d9';

  return (
    <Card
      title={data.label || 'Node'}
      size="small"
       style={{
        minWidth: 300,
        minHeight: 'fit-content',  // ← Add this
        height: 'auto',            // ← Add this
        border: `3px solid ${headerBg}`,
        boxShadow: '0 6px 16px rgba(0,0,0,0.1)',
      }}
      headStyle={{
        background: headerBg,
        color: 'white',
        fontWeight: 'bold',
        fontSize: '16px',
      }}
       bodyStyle={{ 
        padding: '16px', 
        paddingLeft: '60px',
        minHeight: '100px',  // optional, gives space
        height: 'auto',
      }}
    >
      <div style={{ minHeight: 60 }}>
        {children}
      </div>
      {/* Target Handles (left) — THIS WAS MISSING */}
{targetHandles.map((handle, index) => {
  const handleCount = targetHandles.length || 1;
  const positionPercent = handleCount === 1 
    ? 50 
    : (index + 1) * (100 / (handleCount + 1));

  return (
    <Handle
      key={handle.id}
      type="target"
      position={Position.Left}
      id={`${id}-${handle.id}`}
      style={{
        top: `${positionPercent}%`,
        transform: 'translateY(-50%)',
        background: '#555',
        width: '18px',
        height: '18px',
        border: '3px solid white',
        borderRadius: '50%',
        zIndex: 10,
      }}
    />
  );
})}
      {/* Labels for target handles (left) */}
      {/* Labels for target handles (left) - Fixed for no overlap */}
{targetHandles.map((handle, index) => {
  const handleCount = targetHandles.length || 1;
  const positionPercent = handleCount === 1 
    ? 50 
    : (index + 1) * (100 / (handleCount + 1));

  return (
    <div
      key={`label-${handle.id}`}
      style={{
        position: 'absolute',
        left: '-75px',  // Farther left — no overlap even with very long names
        top: `${positionPercent}%`,
        transform: 'translateY(-50%)',
        fontSize: '12px',
        color: '#333',
        whiteSpace: 'nowrap',
        pointerEvents: 'none',
        maxWidth: '55px',       // Prevents super-long names from stretching forever
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        background: 'rgba(255,255,255,0.9)',  // Slight background for readability
        padding: '2px 6px',
        borderRadius: '4px',
      }}
    >
      {handle.id}
    </div>
  );
})}

      {/* Source Handles (right) */}
      {sourceHandles.map((handle, index) => (
        <Handle
          key={handle.id}
          type="source"
          position={Position.Right}
          id={`${id}-${handle.id}`}
          style={{
            top: `${(index + 1) * (100 / (sourceHandles.length + 1))}%`,
            background: '#555',
            width: '18px',
            height: '18px',
            border: '3px solid white',
            zIndex: 10,
          }}
        />
      ))}

      {/* Fallback handles */}
      {targetHandles.length === 0 && (
        <Handle
          type="target"
          position={Position.Left}
          id={`${id}-input`}
          style={{ background: '#555', width: '18px', height: '18px', border: '3px solid white', zIndex: 10 }}
        />
      )}
      {sourceHandles.length === 0 && (
        <Handle
          type="source"
          position={Position.Right}
          id={`${id}-output`}
          style={{ background: '#555', width: '18px', height: '18px', border: '3px solid white', zIndex: 10 }}
        />
      )}
    </Card>
  );
};