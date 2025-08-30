import React from "react";

const ProgressBar = ({ heroCount, totalSlides }) => (
  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-200">
    <div
      className="h-full bg-gradient-to-r from-teal-500 to-cyan-500 transition-all duration-300 ease-out"
      style={{ width: `${((heroCount + 1) / totalSlides) * 100}%` }}
    />
  </div>
);

export default ProgressBar;
