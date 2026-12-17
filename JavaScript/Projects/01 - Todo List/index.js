const todoForm = document.querySelector("#todo-form");
const todoInput = document.querySelector("#todo-input");
const todoList = document.querySelector("#todo-list");
const formBtn = document.querySelector("#form-btn");
const taskCount = document.querySelector("#task-count");
const taskComplete = document.querySelector("#complete-count");


// 'Go to GYM', "Revision Web Dev", "Take class"
let todos = JSON.parse(localStorage.getItem("todos")) || [];


let editTodoId = null // flag

todoForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const todoValue = todoInput.value.trim();
formBtn.classList = "text-white px-5 py-3 bg-indigo-500 rounded-lg"
    if (!todoValue) return; // block empty tasks

    if (editTodoId) {
        
        todos = todos.map((todo) =>
            todo.id === Number(editTodoId)
                ? { ...todo, text: todoValue }
                : todo
        );
        editTodoId = null;
        formBtn.textContent = "Add";

        localStorage.setItem("todos", JSON.stringify(todos))
    } else {
        const newTodo = {
            id: Date.now(),
            text: todoValue,
            isCompleted: false
        };
        todos.push(newTodo);
        localStorage.setItem("todos", JSON.stringify(todos)) // for local storage
    }

    todoInput.value = "";
    renderTodo();
});


function renderTodo() {
    todoList.innerHTML = ""
    todos.forEach(function (todo) {
        addTodo(todo);
    });
    updateCounts()
}

renderTodo()

function addTodo(todo) {
    const li = document.createElement("li"); // <li></li> (created li)
    // li.textContent = todo // <li> {actuall todo} </li> (added actuall todo in li)

    li.dataset.id = todo.id // this is original method no jugad

    li.classList = `flex items-center gap-2 border border-slate-300 p-4 rounded-xl`
    li.innerHTML = ` <input  data-id = "${todo.id}" ${todo.isCompleted ? "checked" : ""} data-action="toggle" type="checkbox">
         <p class="flex-1 ${todo.isCompleted ? "line-through text-red-400" : ""} " > ${todo.text}</p>
            <div class="flex gap-3">
               <button type="button" class="rounded bg-amber-50 px-3.5 py-1.5 text-xs font-semibold text-amber-700 hover:bg-amber-100" data-action="edit">Edit</button>
<button type="button" class="rounded bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100" data-action="delete">Delete</button>
            </div>`

    todoList.append(li); // ul -> li

    /*   taskCount.textContent = `TASKS (${todos.length})`
      taskComplete.textContent = `COMPLETED:  (${todos.filter((todo) => todo.isCompleted).length})`
     niche function m add kr diye h sab  */
}

function updateCounts() {
    taskCount.textContent = `TASKS (${todos.length})`
    taskComplete.textContent = `COMPLETED: (${todos.filter((todo) => todo.isCompleted).length})`
}


// event delegation - 10 jagah nhi lga k 1 jagah lgaya h eventlistener optimised way
todoList.addEventListener('click', (e) => {
    e.stopPropagation();

    let li = e.target.closest('li')
    let btn = e.target.closest('button')
    let actionEl = e.target.closest('[data-action]') // check krega closest action
    let act = actionEl?.dataset.action;
    // console.log(btn?.dataset.action); // we used optional chaning '?' for avoding null
    let action = btn?.dataset.action;
    let id = li?.dataset?.id;
    // let checkbox = e.target.closest(`data-action`) // css selector to select only checkbox input element



    if (action === "edit") {
        startEdit(id);
    }


    if (action === "delete") {
        deleteTodo(id)
    }

    if (act === "toggle") { // act is capturing top button clip changed variables bit
        todos = todos.map((todo) => {
            if (todo.id === Number(id)) {
                return {
                    ...todo,
                    isCompleted: !todo.isCompleted
                }
            }
            return todo
        })
localStorage.setItem("todos", JSON.stringify(todos))
        renderTodo()

    }
})
function deleteTodo(id) { // deleting method
    //  id.target.closest('li').remove() // SELECTED WILL GET DELETED INSTEAD OF FULL LI REFRESH ON SINGLE DELETE

if (editTodoId === id) resetForm();
    todos = todos.filter((todo) => todo.id !== Number(id));
    renderTodo();
localStorage.setItem("todos", JSON.stringify(todos))
    // renderTodo() // ALL LI'S WILL REFRESH IF SOMEONE GET DELETED IT WILL MAKE THE PERFORMANCE SLOW IF THERE ARE 1LAKH TASKS

}


function startEdit(id) {
    editTodoId = id

    let currentTodo = todos.find((todo) => todo.id === Number(id));  // finding which todo is clicked for edit


    todoInput.value = currentTodo.text // input m add kr diya current todo found kr k
    formBtn.textContent = "Update"
    formBtn.classList = "text-white px-5 py-3 bg-amber-600  rounded-lg"

}

function resetForm() { // restes form to default
    editTodoId = null;
    todoInput.value = "";
    formBtn.textContent = "Add";
    formBtn.classList = "text-white px-5 py-3 bg-indigo-500 rounded-lg";
}

document.querySelector("#cancel-edit").addEventListener("click", (e) => {
    e.preventDefault();
    resetForm();
});