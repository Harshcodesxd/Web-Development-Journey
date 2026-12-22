import { useState } from "react";
import "./App.css";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>{count}</h1>
      <button onClick={() => setCount((prev) => prev + 1)}>Increment</button>
    </div>
  );
}

function App() {
  const [changeTag, setChangeTag] = useState(true);
/* tag switch hoga to it will destory 1st then rebuild niche example h isko explain krne k liye. */
  return (
    <div>
      <h2>Hii</h2>
      <h2>Hello</h2>
      {changeTag ? (
        <div>
          <p>Div Tag</p>
          <Counter />
        </div>
      ) : (
        <section>
          <p>Section Tag</p>
          <Counter />
        </section>
      )}

      <button onClick={() => setChangeTag((prev) => !prev)}>Change Tag</button>

    </div>
  );
}

console.log(
  <h1 id="1">
    <p>im React element</p>
    <p>Hiiee</p>
  </h1>,
);

export default App;
