import { useState } from "react";
import "./App.css";
import Key from "./components/Key";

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
    {/*   <h2>Hii</h2>
      <h2>Hello</h2> */}
   {/*    {changeTag ? (
        <div>
          <p>Div Tag</p>
          <Counter />
        </div>
      ) : (
        <section>
          <p>Section Tag</p>
          <Counter />
        </section>
      )} */} 
 {/*      <div className={changeTag ? "active" : "inactive"}>
        <Counter />
      </div> */}

    {/* {
      changeTag ? <Counter /> : <h1>mai hu DON</h1>
    } */}

    {/*  {
      changeTag ? <Counter key={1} /> : <Counter key={2} />
    } */}{/* we can reset using keys  || key tells that he different am differen t*/}

      {/* <button onClick={() => setChangeTag((prev) => !prev)}>Change Tag</button> */}

      <Key/>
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
