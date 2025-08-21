import React from "react";

function Button({ text, onClick }) {
  return (
    <button 
      onClick={onClick} 
      style={{ padding: "8px 15px", margin: "5px", cursor: "pointer" }}
    >
      {text}
    </button>
  );
}

export default Button;
