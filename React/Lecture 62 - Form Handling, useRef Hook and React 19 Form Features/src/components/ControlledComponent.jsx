import { useState } from "react";

function ControlledComponent() {
  // const [name, setName] = useState("");
  // const [email, setEmail] = useState("");
  // const [password, setPassword] = useState("");
// SHORTHAND BELOW OPTIMISED WAY
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  function signup(e) {
    e.preventDefault();
    console.log(form);
  }

  console.log("re rendered");

  function handleInput(e) {
    const {value ,name} = e.target;
    setForm((prev) => ({...prev, [name] : value}))
  }

  return (
    <div>
      <h2>Form in React(ControlledComponent) - {form.name}</h2>
      <form action="" onSubmit={signup}>
        <label htmlFor="name">Name :</label>
        <input
          type="text"
          name="name"
          id="name"
          onInput={handleInput}
          value={form.name} /* when we use value so think its a controlled componenet */
          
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

export default ControlledComponent;
