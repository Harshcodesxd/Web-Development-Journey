function Navbar({ user = {isLoggedIn: false , name: "Anonymous"} }) {
  const { isLoggedIn, name } = user;
  return (
    <ul>
      <li>Home</li>
      <li>Shop</li>
      <li>About us</li>
      <li>{isLoggedIn ? name : "login"}</li>         {/* Conditional Rendering  */}
     
    </ul>
  );
}

export default Navbar; //EXPORT KIYA TAKI WE ABLE TO USE IN ANOTHER FILES
