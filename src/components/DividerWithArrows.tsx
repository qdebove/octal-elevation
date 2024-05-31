import React from "react";

const DividerWithArrows: React.FC = () => (
  <div className="md:h-auto">
    <svg className="w-full h-14 md:w-14 md:h-full">
      <defs>
        <marker
          id="arrow-start"
          markerWidth="10"
          markerHeight="10"
          refX="5"
          refY="5"
          orient="auto-start-reverse"
        >
          <path d="M10,0 L0,5 L10,10 z" fill="#5c655a"></path>
        </marker>
        <marker
          id="arrow-end"
          markerWidth="10"
          markerHeight="10"
          refX="5"
          refY="5"
          orient="-180deg"
        >
          <path d="M0,0 L10,5 L0,10 z" fill="#5c655a"></path>
        </marker>
        <marker
          id="arrow-end-2"
          markerWidth="10"
          markerHeight="10"
          refX="5"
          refY="5"
          orient="-90deg"
        >
          <path d="M0,0 L10,5 L0,10 z" fill="#5c655a"></path>
        </marker>
      </defs>
      <line
        className="md:hidden"
        x1="0%"
        y1="25"
        x2="100%"
        y2="25"
        stroke="#5c655a"
        strokeWidth="1"
        markerStart="url(#arrow-start)"
        markerEnd="url(#arrow-end)"
      />
      <line
        className="hidden md:block"
        x1="50%"
        y1="0%"
        x2="50%"
        y2="100%"
        stroke="#5c655a"
        strokeWidth="1"
        markerStart="url(#arrow-start)"
        markerEnd="url(#arrow-end-2)"
      />
    </svg>
  </div>
);

export default DividerWithArrows;
