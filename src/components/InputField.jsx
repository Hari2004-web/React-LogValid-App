import React from "react";

function InputField({ label, type, value, onChange }) {
  return (
    <div style={{ marginBottom: "10px" }}>
      <label>{label}</label><br />
      <input
        type={type}
        value={value}
        onChange={onChange}
        style={{ padding: "8px", width: "250px" }}
      />
    </div>
  );
}

export default InputField;
