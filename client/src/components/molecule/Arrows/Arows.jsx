import React from "react";
import Svg from "../../atoms/svg/Svg";

const Arrows = ({ d, arrowDir}) => {
  return (
    <span className="inline-flex items-center justify-center w-10 h-10  bg-white/30 group-hover:bg-white/50">
      <Svg d={d}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={d} /></Svg>
      <span className="sr-only">{arrowDir}</span>
    </span>
  );
};

export default Arrows;
