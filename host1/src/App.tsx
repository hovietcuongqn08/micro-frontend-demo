import React from "react";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";

// @ts-ignore
const RemoteButton = React.lazy(() => import("remote/Button"));
// @ts-ignore
const RemoteCounter = React.lazy(() => import("remote/Counter"));

const App = () => {
  return (
    <BrowserRouter>
      <div style={{ padding: "20px" }}>
        <h1>Host Application 1</h1>
        <nav style={{ marginBottom: "20px" }}>
          <Link to="/" style={{ marginRight: "10px" }}>
            Home
          </Link>
          <Link to="/button" style={{ marginRight: "10px" }}>
            Remote Button
          </Link>
          <Link to="/counter">Remote Counter</Link>
        </nav>

        <React.Suspense fallback="Loading...">
          <Routes>
            <Route
              path="/"
              element={<div>Welcome to the Host Application!</div>}
            />
            <Route path="/button" element={<RemoteButton />} />
            <Route path="/counter" element={<RemoteCounter />} />
          </Routes>
        </React.Suspense>
      </div>
    </BrowserRouter>
  );
};

export default App;
