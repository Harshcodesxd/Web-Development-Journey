import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createContext } from "react";

export let UserContext = createContext(null);

let username = "Harshit"

createRoot(document.getElementById("root")).render(
    <UserContext value={username}>
      <App />
    </UserContext>
);
