// // src/nodes/BaseNode.js
// import { Handle, Position } from 'reactflow';
// import { Card } from 'antd';

// export const BaseNode = ({ id, data, children, sourceHandles = [], targetHandles = [], type }) => {
//   const colorMap = {
//     customInput: '#1677ff',   
//     llm: '#722ed1',           
//     customOutput: '#52c41a', 
//     text: '#fa8c16',          
//     math: '#13c2c2',          
//     email: '#eb2f96',         
//     search: '#08979c',        
//     json: '#fadb14',         
//     condition: '#a0d911',   
//   };
//   const headerBg = colorMap[type] || '#d9d9d9';

//   return (
//     <Card
//       title={data.label || 'Node'}
//       size="small"
//       style={{
//         width: 280,
//         border: `3px solid ${headerBg}`,
//         boxShadow: '0 6px 16px rgba(0,0,0,0.1)',
//       }}
//       headStyle={{
//         background: headerBg,
//         color: 'white',
//         fontWeight: 'bold',
//         fontSize: '16px',
//       }}
//       bodyStyle={{ padding: '16px' }}
//     >
//       <div style={{ minHeight: 60 }}>
//         {children}
//       </div>

//             {/* Target Handles (left) with labels */}
//       {targetHandles.map((handle, index) => (
//         <div
//           key={handle.id}
//           style={{
//             position: 'absolute',
//             left: '-80px',
//             top: `${(index + 1) * (100 / (targetHandles.length + 1))}%`,
//             transform: 'translateY(-50%)',
//             fontSize: '12px',
//             color: '#555',
//             whiteSpace: 'nowrap',
//             pointerEvents: 'none',
//           }}
//         >
//           {handle.id}
//           <Handle
//             type="target"
//             position={Position.Left}
//             id={`${id}-${handle.id}`}
//             style={{
//               position: 'absolute',
//               left: '70px',
//               top: '50%',
//               transform: 'translateY(-50%)',
//               background: '#555',
//               width: '14px',
//               height: '14px',
//               border: '2px solid white',
//             }}
//           />
//         </div>
//       ))}

//       {/* Source Handles (right) */}
//       {sourceHandles.map((handle, index) => (
//         <Handle
//           key={handle.id}
//           type="source"
//           position={Position.Right}
//           id={`${id}-${handle.id}`}
//           style={{
//             top: `${(index + 1) * (100 / (sourceHandles.length + 1))}%`,
//             background: '#555',
//             width: '14px',
//             height: '14px',
//             border: '2px solid white',
//           }}
//         />
//       ))}

//       {/* Fallback handles */}
//       {targetHandles.length === 0 && (
//         <Handle
//           type="target"
//           position={Position.Left}
//           id={`${id}-input`}
//           style={{ background: '#555', width: '14px', height: '14px', border: '2px solid white' }}
//         />
//       )}
//       {sourceHandles.length === 0 && (
//         <Handle
//           type="source"
//           position={Position.Right}
//           id={`${id}-output`}
//           style={{ background: '#555', width: '14px', height: '14px', border: '2px solid white' }}
//         />
//       )}
//     </Card>
//   );
// };
// src/nodes/BaseNode.js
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
        width: 320,                    // Fixed width – no growing left or right
        minWidth: 320,
        maxWidth: 320,
        border: `3px solid ${headerBg}`,
        boxShadow: '0 6px 16px rgba(0,0,0,0.1)',
        }}
      headStyle={{
        background: headerBg,
        color: 'white',
        fontWeight: 'bold',
        fontSize: '16px',
      }}
      bodyStyle={{ padding: '16px' }}
    >
      <div style={{ minHeight: 60 }}>
        {children}
      </div>
              {/* Target Handles (left) - NO LABELS AT ALL */}
      {targetHandles.map((handle, index) => {
        const handleCount = targetHandles.length;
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
              width: '16px',
              height: '16px',
              border: '3px solid white',
              borderRadius: '50%',
            }}
          />
        );
      })}
      {/* Target Handles (left) with labels */}
      {/* {targetHandles.map((handle, index) => (
        <div
          key={handle.id}
          style={{
            position: 'absolute',
            left: '-80px',
            top: `${(index + 1) * (100 / (targetHandles.length + 1))}%`,
            transform: 'translateY(-50%)',
            fontSize: '12px',
            color: '#555',
            whiteSpace: 'nowrap',
            pointerEvents: 'none',
          }}
        >
          {handle.id}
          <Handle
            type="target"
            position={Position.Left}
            id={`${id}-${handle.id}`}
            style={{
              position: 'absolute',
              left: '70px',
              top: '50%',
              transform: 'translateY(-50%)',
              background: '#555',
              width: '14px',
              height: '14px',
              border: '2px solid white',
            }}
          />
        </div>
      ))} */}
    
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
            width: '14px',
            height: '14px',
            border: '2px solid white',
          }}
        />
      ))}

      {/* Fallback handles */}
      {targetHandles.length === 0 && (
        <Handle
          type="target"
          position={Position.Left}
          id={`${id}-input`}
          style={{ background: '#555', width: '14px', height: '14px', border: '2px solid white' }}
        />
      )}
      {sourceHandles.length === 0 && (
        <Handle
          type="source"
          position={Position.Right}
          id={`${id}-output`}
          style={{ background: '#555', width: '14px', height: '14px', border: '2px solid white' }}
        />
      )}
    </Card>
  );
};