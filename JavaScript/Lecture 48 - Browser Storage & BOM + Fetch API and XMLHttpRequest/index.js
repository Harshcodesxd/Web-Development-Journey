// key => kinda id 


// localStorage.setItem("num1", 1)
// localStorage.setItem("num2", 2)
// localStorage.setItem("num3", 3)

// let result = localStorage.getItem("num1") // output will be 1
// let result = localStorage.getItem("harshit") // ye null dega kyu ki Harshit key nhi hai localstorage mai
// console.log(result);

// let result2 = localStorage.key(0) // key index like an array: if it exists, then return the key name on particular, otherwise return null. 
// console.log(result2);

// localStorage.removeItem("num2") // for removing selective local storage 

// localStorage.clear() // for clearning full localstorage


// eg->
// document.querySelector("#add-local-storage").addEventListener("click", () => {
//     localStorage.setItem("local", "item")
// })

// document.querySelector("#clear-local-storage").addEventListener("click", () => {
//     localStorage.clear()
// })


// document.querySelector("#add-Session-item").addEventListener("click", () => {
//     sessionStorage.setItem("session", "item")
// })

// document.querySelector("#clear-Session-item").addEventListener("click", () => {
//     sessionStorage.clear()
// })



// --------------------------------------------------------- Fetch API --------------------------------------------------------------
// fetch is a two-step process ->
// 1st response dega (async process)
// phir humein "main data" ko nikalna hoga response mein se.async process)

async function getUser(username = "Harshcodesxd") {
    const response = await fetch(`https://api.github.com/users/${username}`) // fetch ka kam hota h ek api end point se data lana rightnow vo apigithub end point se la rha 
    const data = await response.json() //response.json ka use karke humne main data nikala hai isme. 
    console.log(data);
}

getUser("harshxflow69")


