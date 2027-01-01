import { useMemo, useState } from "react"
import ChlidComponent from "./components/ChlidComponent";

function calculateTotalSum(){
  let sum = 0;
  
  for (let i = 0 ; i < 10000000 ; i++) {
    sum +=i;
  }
  return sum;
}

function App() {
 const [count, setCount] = useState(0);

 const value = useMemo(() => {
  return calculateTotalSum();
 }, []);

let obj = {
  count
}

  return (
    <div>
      <p>value : {count}</p>
      <button onClick={() => setCount((p) => p + 1)}>Click</button>
      <p>Total Sum : {value}</p>
      <ChlidComponent {...obj}/> 
    </div>
  )
}

export default App
