// this is the way how you import data via props
   
export const Product = ({ title, price}) => { //you can write props too here but i destructured
  return (
      <article >
            <p>{title}</p>
            <p>${price}</p>
     </article>
  );
}
