import React from 'react';

const DividerWithArrows: React.FC = () => (
  <svg width="100%" height="50">
    <defs>
      <marker id="arrow-start" markerWidth="10" markerHeight="10" refX="5" refY="5" orient="auto-start-reverse">
          <path d="M10,0 L0,5 L10,10 z" fill="#000"></path>
      </marker>
      <marker id="arrow-end" markerWidth="10" markerHeight="10" refX="5" refY="5" orient="-180deg">
          <path d="M0,0 L10,5 L0,10 z" fill="#000"></path>
      </marker>
    </defs>
    <line x1="0%" y1="25" x2="100%" y2="25" stroke="#000" stroke-width="2" marker-start="url(#arrow-start)" marker-end="url(#arrow-end)"/>
  </svg>
);

export default DividerWithArrows;