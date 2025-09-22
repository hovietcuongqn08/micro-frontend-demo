import React from "react";

const Button = () => {
  return (
    <div>
      <h2>Remote Button Component</h2>
      <button
        style={{
          padding: "10px 20px",
          fontSize: "16px",
          backgroundColor: "#007bff",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
        }}
        onClick={() => alert("Hello from Remote App!")}
      >
        Click Me!
      </button>
    </div>
  );
};

export default Button;
