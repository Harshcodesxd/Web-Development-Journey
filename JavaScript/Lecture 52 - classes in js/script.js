// function outter() {
//     const random = () => {
//         console.log(this);
//     }
//     random()
// }

// outter()
// // random()

// console.log(this);


// function Product(name, price) {
//     this.name = name
//     this.price = price
//     //  return "hiii"  //return automatically kr deta object bna k h new keyword 4 step process m so "hiii" return se kuch nhi hoga 
// }
// const p1 = new Product("Iphone 2324 pro max ultra galaxy fold", 3425235531);

// const p2 = new Product("Samsung 54321 galaxy fold black hole spaceship", 4532528797);

// console.log(p1);
// console.log(p2.name);



//  class User{} // class ek keyword h like function || ye ek convention h class captital letter se start hoti h 
// "class m let const nhi kr sakte error ayega"

// class User{
//     country = "india" //small "i"
//     constructor(name, country) { // constructor function automatically invoked while creating new instance of class
//         this.name = name // instance property
//         // this.country = country // instance property
//     }

//     printName() { // instance method || no need to write function keyword for making a function in class
//         console.log(this.name);
//     }
// }

// const u1 = new User("Harshit", "India") // new keyword -> creates new instance(copy) of the class
// const u2 = new User("Nishant", "India") 

// u1.name = "Name updated"
// console.log(u1);




class BankAccount {
    #balance; // this is private property used to prevent the balance change outside the class
    constructor(initialBalance) {
        this.#balance = initialBalance
    }

    get() {
        console.log(this.#balance);
    }

    withdraw(amount) {
        if (amount > this.#balance) {
            console.log("greeb h tu bete");
            return
        }

        this.#balance = this.#balance - amount
    }

    deposit(amount) {
        if(amount <= 0 ) {
            console.log("Bete Pagal samja hua kya, mujhe aate hai edge cases handle krne greeb!");
            return
        }
        this.#balance = this.#balance + amount

    }
}


let acc1 = new BankAccount(500);


acc1.get()
acc1.withdraw(5152)
acc1.get()
acc1.deposit(12)
acc1.get()
acc1.withdraw(1420)
acc1.get()




