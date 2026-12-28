import { useState } from "react"

function App({title = "App Component"}) {
 const [count , setCount] = useState(0)

let productCount = 0;

 fetch("https://dummyjson.com/products?limit=0")
  .then((res) => res.json())
  .then((data) => {
    console.log("data");
    productCount = data.length;
  });

  return (
    <div>App - {productCount}, {title}</div>
  )
}

export default App
 