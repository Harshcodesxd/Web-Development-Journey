import React from 'react'

function Todo() {

    let value = ""
    
  function printValue(e) {
    // console.log(e.target);
    // console.log(e.currentTarget);
    // console.log(e.target.value);
    value = e.target.value
}

function addTodo(e) {
    e.preventDefault();
    console.log(value);
}

  return (

    <div>
      <h1>Todo</h1>
      <form onSubmit={addTodo}>
        <input type="text" onChange={printValue} /> {/* eventlistner ki jagah onChange use kiya hmne bs || can use onInput too but we prefer onChange*/}
        <button>Add</button>
      </form>
    </div>

  );
}

export default Todo