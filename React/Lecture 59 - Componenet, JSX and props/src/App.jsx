


import Footer2, { Footer } from "./components/Footer";
import Navbar from "./components/Navbar"; //IMPORT KIYA JISKO EXPORT KRAYA THA
import { Product } from "./components/Product";
import Products from "./components/Products";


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
    <div>
      <Navbar />
      <Products products={products}/>

      <Footer/>
</div>
  );
}

export default App;
