import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <div>
      <img
        src="https://media1.tenor.com/m/wpXSmTb8se0AAAAC/juniper-cat.gif"
        alt=""
      />
      <h1>Page Not Found</h1>
      <br />
      <Link to={"/"}>Back to home</Link>
    </div>
  );
}

export default NotFoundPage;
