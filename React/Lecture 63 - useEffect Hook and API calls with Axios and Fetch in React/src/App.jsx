import { useState } from "react"

function App({title = "App Component"}) {
 const [count , setCount] = useState(0)

  return (
    <div>App - {count}, {title}</div>
  )
}

export default App
