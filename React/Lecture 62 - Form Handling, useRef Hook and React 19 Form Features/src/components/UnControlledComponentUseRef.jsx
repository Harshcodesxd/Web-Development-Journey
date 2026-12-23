import { useRef } from "react";


function UnControlledComponentUseRef() {
  const nameRef = useRef(null)

  function signup(e) {
    e.preventDefault();
    const formData = new FormData(e.target); /* FormData is browser's feature */
    console.log(Object.fromEntries(formData));

      let nameTag1 = nameRef.current;
      let nameTag2 = document.querySelector("#name2")
      console.log(nameTag1.value , nameTag2.value);
      console.log(nameTag1 === nameTag2);



  }

  console.log("re rendered");

  return (
    <div>
      <h2>Form in React(UnControlledComponent - useRef)</h2>
      <form action="" onSubmit={signup}>
        <label htmlFor="name">Name :{" "}</label>
        <input ref={nameRef}
          type="text"
          name="name"
          id="name2"// we used this id above in signup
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

export default UnControlledComponentUseRef;
