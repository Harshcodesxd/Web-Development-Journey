


import Footer2, { Footer } from "./components/Footer";
import Navbar from "./components/Navbar"; //IMPORT KIYA JISKO EXPORT KRAYA THA
import { Product } from "./components/Product";


const products = [
  {
    title : "Nike AIR 1 (My-Choice)",
    price : 19999
  },
  {
    title : "Puma AIR 60",
    price : 1592
  },
  {
    title : "NIKE 1st Copy",
    price : 199
  },
  
]


function App() {
  //functional component

  return (
    <>
      <Navbar />
      <div style={{backgroundColor : "white", color:"black"}}>
     {products.map(({title, price  , i}) => {                 // i = index  // we will use map coz forEach doesn't return anything it returns undefiend
        return <Product key={i} title={title} price={price} />
      })}
      </div>

      <Footer/>
</>
  );
}

export default App;
