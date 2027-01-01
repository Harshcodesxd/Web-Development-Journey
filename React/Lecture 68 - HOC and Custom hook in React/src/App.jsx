// HOC -> High Order Component

import { AuthDashboard } from "./components/Dashboard";
import Navbar from "./components/Navbar";
import { Route, Routes } from "react-router";
import { AuthProfile } from "./components/Profile";

function App() {

  let user = {
    name : "Harshit",
    role : "Student Dev </>"
  }
  
  return (
    <>
      {/* <Dashboard/> */}
      {/* <AuthDashboard /> */}

      <Navbar />
      <Routes>
        <Route path="/" element={<p>Home</p>} />
        <Route path="/dashboard" element={<AuthDashboard />} />
        <Route
          path="/profile"
          element={<AuthProfile {...user} />}
        />
      </Routes>
    </>
  );
}

export default App;
