import { useState } from "react";

function UnControlledComponent() {
  // const [name, setName] = useState("");
  // const [email, setEmail] = useState("");
  // const [password, setPassword] = useState("");
// SHORTHAND BELOW OPTIMISED WAY
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  function signup(e) {
    e.preventDefault();
    console.log(form);
  }

  function handleInput(e) {
    const {value ,name} = e.target;
    setForm((prev) => ({...prev, [name] : value}))
  }

  return (
    <div>
      <h1>Form in React(UnControlledComponent)</h1>
      <form action="" onSubmit={signup}>
        <label htmlFor="name">Name :</label>
        <input
          type="text"
          name="name"
          id="name"
          onInput={handleInput}
        />
        {/* way to get the data */}
        <br />
        <label htmlFor="email">Email :</label>
        <input
          type="text"
          name="email"
          id="email"
        onInput={handleInput}
        />
        <br />
        <label htmlFor="password">Password :</label>
        <input
          type="text"
          name="password"
          id="password"
       onInput={handleInput}
        />
        <br />
        <button>Submit Form</button>
      </form>
    </div>
  );
}

export default UnControlledComponent;
