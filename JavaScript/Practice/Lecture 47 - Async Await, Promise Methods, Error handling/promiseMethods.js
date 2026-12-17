


// function fun1() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve("fun1")
//         }, 3000)
//     })
// }

// function fun2() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve("fun2")
//         }, 1000)
//     })
// }

// function fun3() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve("fun3")
//         }, 7000)
//     })
// }




// We use all when we need all data together. 
// Just take an example of YouTube -> When everything came from the database to your device, then YouTube will show. Otherwise, it will show an error. 
// All promises are fulfilled, to output same sequence mein hoga. Agar koi promise reject hua, to output reject hoga. 

// let result = Promise.all([fun1(), fun2(), fun3()]);
// let result = Promise.allSettled([fun1(), fun2(), fun3()]);
// let result = Promise.race([fun1(), fun2(), fun3()]); // isko fark nahi padta, `fulfill` aur `rejected` se. jo pehle finish hua, wo output hai. 
// let result = Promise.any([fun1(), fun2(), fun3()]);  // isko sabse phele jo `fulfill` aur `rejected` jo pehle finish hua, wo output hai.

// result.then(data =>{
//     console.log(data);
// }).catch(err =>{
//     console.log(err);
// })
// console.log(result);




// extra stuff
// async function getGithubUser(username) {
//     const response = await fetch(`https://api.github.com/users/${username}`);
//     const data = await response.json();
//     return data
// }

// console.log(getGithubUser("harshcodesxd"));