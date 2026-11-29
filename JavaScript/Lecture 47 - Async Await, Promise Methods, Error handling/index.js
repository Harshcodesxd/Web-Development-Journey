// async function always returns a Promise object or a resolve Promise object

// async function fun2() {
//     // console.log("Hii");
// }

// function fun1() {
//     // console.log("Hello");

//     // return Promise.resolve(10) // for making this fucntion like async function
//     // return 10
// }

// console.log(fun2()); // async function always returns a Promise
// console.log(fun1());// undefined kuch bhi nhi likha uper

// console.log("a");

// async function fun3() {
//     console.log("b");
// }

// console.log("c");

// fun3()

// -------------------------------- await --------------------------------

// await is for how you consume the Promise object or it elminates the Promise chain
// Promise chain means -> ek k bad .then() -> .then() [this is like Promise chain]

async function fun4() {
    return "Hello";
}

async function fun4() {


fun3().then((t) => {
    // use need to use .then() for consuming the above promise
    console.log(t);
});

let t = await fun3();
console.log(t);

}

fun4()