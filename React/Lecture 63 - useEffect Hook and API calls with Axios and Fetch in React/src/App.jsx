import { useEffect, useState } from "react";
import axios from "axios"

function Timer() {
  /* example of backend se every 2 sec m data mangana */
  useEffect(() => {
    const id = setInterval(() => {
      console.log("Data ....");
    }, 1000);

    return () => {
      console.log("timer Clean up");
      clearInterval(id);
    };
  }, []);

  return (
    <div style={{ backgroundColor: "red" }}>
      <h2>Timer Component</h2>
    </div>
  );
}

function App() {
  const [productCount, setProductCount] = useState(0);
  const [product, setProduct] = useState([]);
  const [name, setName] = useState("");
  const [showTimer, setShowTimer] = useState(true);
  const [isLoading, setIsLoading] = useState(true); // for CSS loader

  useEffect(() => {
    async function getProducts() {
      // let response = await fetch("https://dummyjson.com/products");
      // let data = await response.json();

      let {data} = await axios.get("https://dummyjson.com/products"); // one line fetch using axios

      setProductCount(data.total);
      setProduct(data.products);
      setIsLoading(false)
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
      <ul>
        {isLoading ? (
          <div className="loader"></div>
        ) : (
          product.map((p) => <li key={p.id}>{p.title}</li>)
        )}
      </ul>
    </div>
  );
}

export default App;
