import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h1>Wsp!</h1>
    </>
  );
}

console.log(
  <h1 id="1">
    <p>im React element</p>
    <p>Hiiee</p>
  </h1>
);

export default App;
