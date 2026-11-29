// async function always returns a Promise object

async function fun2() {
    // console.log("Hii");
}

function fun1() {
    // console.log("Hello");
    
    // return Promise.resolve(10) // for making this fucntion like async function 
    // return 10
}

console.log(fun2()); // async function always returns a Promise
console.log(fun1());// undefined kuch bhi nhi likha uper 


