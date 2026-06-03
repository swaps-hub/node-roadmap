import { useState } from "react";
import NodeRoadmap from "./components/NodeRoadmap";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <NodeRoadmap />
    </>
  );
}

export default App;
