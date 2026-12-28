import { useEffect, useState } from "react";

function Timer() { /* example of backend se every 2 sec m data mangana */
  useEffect(() => {
    const id = setInterval(() => {
      console.log("Data ....");
    }, 1000);
 
    return () => { 
      console.log("timer Clean up");
      clearInterval(id)
    };
  }, []);

  return (
    <div>
      <h2>Timer Component</h2>
    </div>
  );
}

function App() {
  const [productCount, setProductCount] = useState(0);
  const [product, setProduct] = useState([]);
  const [name, setName] = useState("");
  const [showTimer, setShowTimer] = useState(true);

  useEffect(() => {
    async function getProducts() {
      let response = await fetch("https://dummyjson.com/products");
      let data = await response.json();

      setProductCount(data.total);
      setProduct(data.products);
    }
    getProducts();
  }, [name]);


  return (
    <div>
      {showTimer && <Timer />}
      <button onClick={() => setShowTimer((prev) => !prev)}>
        Toggle Timer Component
      </button>
      <br />
      Product - {productCount}
      <br />
      <input type="text" onInput={(e) => setName(e.target.value)} />
      <br />
      {/* <ul>
      {
        product.map((p) => <li key={p.id}>{p.title}</li>)
      }
    </ul> */}
    </div>
  );
}

export default App;
