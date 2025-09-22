import React from "react";

// @ts-ignore
const RemoteButton = React.lazy(() => import("remote/Button"));
// @ts-ignore
const RemoteCounter = React.lazy(() => import("remote/Counter"));

const App = () => {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Host Application 2</h1>
      <p>This is a different layout using the same remote components</p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "20px",
          padding: "20px",
          backgroundColor: "#f5f5f5",
          borderRadius: "8px",
          marginTop: "20px",
        }}
      >
        <div
          style={{
            padding: "20px",
            backgroundColor: "white",
            borderRadius: "8px",
            boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
          }}
        >
          <h2>Remote Button Demo</h2>
          <React.Suspense fallback="Loading Button...">
            <RemoteButton />
          </React.Suspense>
        </div>

        <div
          style={{
            padding: "20px",
            backgroundColor: "white",
            borderRadius: "8px",
            boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
          }}
        >
          <h2>Remote Counter Demo</h2>
          <React.Suspense fallback="Loading Counter...">
            <RemoteCounter />
          </React.Suspense>
        </div>
      </div>
    </div>
  );
};

export default App;
