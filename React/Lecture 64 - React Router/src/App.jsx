import { useState } from "react";
import { BrowserRouter, Routes, Route, Router, Outlet, Link } from "react-router-dom";
import NotFoundPage from "./components/NotFoundPage";
import Login from "./components/Login";
import Dashbaord from "./components/Dashbaord";

function Home() {
  return <h1>Home</h1>;
}

function ProductPage() {
  return <h1>Product Page</h1>;
}

function AboutUs() {
  return <h1>About Us</h1>;
}

function Navbar() {
  return (
    <>
      <ul>
        <Link to={"/"}>Home</Link>
        <br />
        <Link to={"/product-page"}>Product Page</Link>
        <br />
        <Link to={"/about-us"}>About us</Link>
        <br />
        <Link to={"/contact-us"}>Contact Us</Link>
        <br />
        <Link to={"/login"}>Login</Link>
        <br />
         
       
      </ul>
      <Outlet />{/* for rendering childs */}
      
    </>
  );
}

/*   <ul>
        <li onClick={() => setPage("home")}>Home</li>
        <li onClick={() => setPage("productPage")}>Product Page</li>
        <li onClick={() => setPage("AboutUs")}>About Us</li>
      </ul>

      {page == "home" && <Home />}
      {page == "productPage" && <ProductPage />}
      {page == "AboutUs" && <AboutUs />} */

function App() {
  const [page, setPage] = useState("Home");

  return (
    <Routes>
      <Route path="/" element={<Navbar />}>
        {" "}
        {/* Nested routing */}
        <Route path="/" element={<Home />} />
        <Route path="/product-page" element={<ProductPage />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/dashboard" element={<Dashbaord />} />
      </Route>

      
      <Route path="/contact-us" element={<h1>Contact Us Page</h1>}/> 
      <Route path="/login" element={<Login/> }/>                          


      
      <Route path="*" element={<NotFoundPage />}/>                   {/* fallback Route for 404 page */}

    </Routes>
  );
}

export default App;
