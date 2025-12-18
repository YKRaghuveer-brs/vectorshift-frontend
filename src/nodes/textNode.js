// src/nodes/TextNode.js
import { useState, useEffect, useRef } from 'react';
import { BaseNode } from './BaseNode';

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || 'Hello {{name}}, welcome!');
  const textareaRef = useRef(null);

  // Extract unique valid variables {{var}}
  const extractVariables = (text) => {
    const regex = /\{\{([a-zA-Z_][a-zA-Z0-9_]*)\}\}/g;
    const matches = [...text.matchAll(regex)];
    const uniqueVars = [...new Set(matches.map(m => m[1]))];
    return uniqueVars.map(varName => ({ id: varName }));
  };

  const [dynamicHandles, setDynamicHandles] = useState(extractVariables(currText));

  useEffect(() => {
    setDynamicHandles(extractVariables(currText));
  }, [currText]);

  // Auto-resize height on every change
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [currText]);

  return (
    <BaseNode
      id={id}
      data={{ label: 'Text' }}
      type="text"
      targetHandles={dynamicHandles}
      sourceHandles={[{ id: 'output' }]}
    >
      <div style={{ width: '100%' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', fontSize: '14px' }}>
          Text:
        </label>
        <div
          style={{
            position: 'relative',
            width: '100%',
            flex: 1,
            minHeight: '100px',
            height: 'auto',
            padding: '12px',
            border: '1px solid #d9d9d9',
            borderRadius: '8px',
            background: 'white',
            display: 'flex',
            flexDirection: 'column',
          }}
          onMouseDown={(e) => e.stopPropagation()}   // ← Add this
          onTouchStart={(e) => e.stopPropagation()}  // ← Add this
        >
          <textarea
            ref={textareaRef}
            value={currText}
            onChange={(e) => setCurrText(e.target.value)}
            onMouseDown={(e) => e.stopPropagation()} // Keep this as a backup
            onTouchStart={(e) => e.stopPropagation()} // Keep this as a backup
            placeholder="Type text here... Use {{variableName}} to create inputs"
            className="nodrag"  // ← Add this class
            style={{
              width: '100%',
              flex: 1,
              minHeight: '80px',
              padding: 0,
              border: 'none',
              background: 'transparent',
              outline: 'none',
              resize: 'none',
              fontFamily: 'inherit',
              fontSize: '14px',
              lineHeight: '1.5',
              wordBreak: 'break-word',
              overflowWrap: 'anywhere',
              whiteSpace: 'pre-wrap',
              boxSizing: 'border-box',
            }}
          />
        </div>
      </div>
    </BaseNode>
  );
};