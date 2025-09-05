import React from "react";

const Loader = ({ size = 40 }) => {
  return (
    <div
      style={{
        width: `${size}px`,
        height: `${size}px`,
        border: `${size / 8}px solid #e5e7eb`,   
        borderTop: `${size / 8}px solid #3b82f6`, 
        borderRadius: "50%",
        animation: "spin 1s linear infinite",
      }}
    />
  );
};


const style = document.createElement("style");
style.innerHTML = `
@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}`;
document.head.appendChild(style);

export default Loader;

