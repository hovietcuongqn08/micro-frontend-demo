import React from "react";
import Button from "./components/Button";
import Counter from "./components/Counter";

const App = () => {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Remote Application</h1>
      <div style={{ marginBottom: "20px" }}>
        <Button />
      </div>
      <Counter />
    </div>
  );
};

export default App;
