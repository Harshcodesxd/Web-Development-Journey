import { Product } from "./Product";

function Products({ products = [] }) { /*  = [] is default value koi nhi aya to vo jayega, for avoiding errors */
    if(products.length < 1){
        return;
    }

    return (
    <div style={{ backgroundColor: "white", color: "black" }}>
      {products.map(({ title, price }, i) => {
        return <Product key={i} title={title} price={price} />;
      })}
    </div>
  );
}

export default Products;
