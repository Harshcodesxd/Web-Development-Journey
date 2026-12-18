let colors = ["red", "green", "pink", "yellow", "black", "blue"]

let user = {
  name : "Harshit",
  isOnline : true 
}

function printName(){
  console.log(user.name);
}

function App() {
  return (
    <>
     <div>Harshit Here !</div>
     <div>Learning React !</div>
     <p>{5 + 10}</p>
     <p>5 + 10</p>
     <ul>
      {colors.map((c) => {
        return <li>{c}</li>
      })}
     </ul>

     <p>{user.isOnline ? `${user.name} is online` : `${user.name} is offline`}</p>

      <button className="" onClick={printName}>Click on me</button>

      <img src="" alt="" />



    </>
  )
}

export default App
