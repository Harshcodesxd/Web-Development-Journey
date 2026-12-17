
// Que - closures kya kehta hai? 
// to idhar, jaise abhi jo neeche tumhare ko ek program diya hua hai, is program ke andar jo inner hai, iski lexical binding ho chuki hai outer se. That's why he is remembering the value of `x`. aur ye point of times, it remembers the reference, usse ek number pehle wala. 

// function outter() {
//     let x = 1;
//     function inner() {
//         console.log(x);
//     }

//     return inner
// }


// outter()




// map ->  high-order function hota hai
// `map` array pe lagta hai. 
// Agar input mein `n` length ka array liya jata hai, 
// to output mein bhi `n` length ka hi array aata hai. 
// Why do we use `map`? 
// 


// let arr = [1, 3, 4, 5, 6]

// let output = arr.map((item) => { // ye jo humne item likha hai, item ka matlab hai ki jo array ka content hai, poore array ka, us array ke content ko humne map karke item ke andar store kar diya hai. ab uske neeche hum return karenge, to wo item se poora array call hota hai, aur uske andar hi poora plus-minus hoga.   return item + 1;
//     // if (item >= 5) {                 // only 5 m + 5 krne k liye 
//     //     return item + 5;
//     // }
//     // return item
//     return item + 4; // sabme +4 k liye 
// })

// console.log(output);



// Conversion -> convert karna 
// num = 1 ---> String(1) ---> 1

// Implicit JS: Automatic behaviors handled behind the scenes by the JS engine without explicit code—such as type coercion ("5" + 2 = "52"), arrow returns (x => x * 2), this binding (obj.fn()), and globals.


// bubbling:
// document.querySelector("#inner").addEventListener("click", () => {
//     console.log("inner");
// })

// document.querySelector("#button").addEventListener("click", (e) => {
//     e.stopPropagation() // for stoping bubbling 
//     console.log("button");
// })

