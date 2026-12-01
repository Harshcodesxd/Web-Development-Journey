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

// async function fun3() {
//     return "Hello";
// }

// // fun3().then((data) => {  // use need to use `.then() for consuming the above promise
// //     console.log(data);
// // })

// function fun4() {
//     return Promise.resolve("Hiie")
// }

// console.log("1");
// async function fun5() {

//     // fun3().then(data => {
//     //     console.log(data);
//     // })

//     console.log("2");
//     let data = await fun3()
//     console.log("3");
//     let data2 = await fun3()
//     console.log("4");
//     console.log(data, data2);
// }

//  await without async function is a bad practise
// await ka mtlb h wait kroo | and `await` async code ko handle karta hai like .then() 
// await -> pausing without blocking. 

// console.log("harsh tha");

// fun5()

// console.log("5");
// OUTPUT -> 
// 1
// harsh tha
// 2
// 5
// 3
// 4
// Hello Hello

// await wait karega jab tak synchronous code khatam nahi hoga. 

// console.log("a");

// async function random(){

//     console.log("b");

//     await 1; // await 1 likhne ki vajah se isne wait kiyaa 

//     console.log("c");

// }

// random()

// console.log("d");



// async function userData() {
//     return { name: "Harshhu" }
// }

// function fun4() {
//     return Promise.reject("error Came!")
// }

// async function fun5() {
//     try {
//         let data = await userData()
//         let data2 = await fun4()
//         console.log(data,data2);
//     } catch (err) {
//         console.log(err);
//     } finally {
//         console.log("I will run always anyways");
//     }
// }

//  fun5()


// try , catch, finally isse syntax bahut zyada achha ho jata hai, `async function` me. 


