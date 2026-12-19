import React from 'react'

function Counter() {

    let count = 0; // normal variable

    function increment(){
        count++;
    }
    function decrement(){
        count--;
    }

  return (
    <div>
        <h1>Counter</h1>

        <button onClick={increment}>+</button>
        <p>{count}</p>
        <button onClick={decrement}>-</button>
    </div>
  )
}

export default Counter