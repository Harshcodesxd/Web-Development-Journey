

function UnControlledComponent() {

  function signup(e) {
    e.preventDefault();
    const formData = new FormData(e.target); /* FormData is browser's feature */
    console.log(Object.fromEntries(formData)); /* frommEntries used FormData */
    
  }

  console.log("re rendered");

  return (
    <div>
      <h2>Form in React(UnControlledComponent)</h2>
      <form action="" onSubmit={signup}>
        <label htmlFor="name">Name :</label>
        <input
          type="text"
          name="name"
          id="name"
        />
        {/* way to get the data */}
        <br />
        <label htmlFor="email">Email :</label>
        <input
          type="text"
          name="email"
          id="email"
        />
        <br />
        <label htmlFor="password">Password :</label>
        <input
          type="text"
          name="password"
          id="password"
        />
        <br />
        <button>Submit Form</button>
      </form>
    </div>
  );
}

export default UnControlledComponent;
