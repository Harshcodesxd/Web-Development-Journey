

let user1 = {
    name: "Harshit",
    age: 23,
}

let user2 = {
    name: "Nishant",
    age: 22,
}

let user3 = {
    name: "Tarun",
    age: 200,
}

function printName(country, state) {
    console.log(`Hii , I am ${this.name}, from ${country}, ${state}`);
}

// user1.printName()

// user1.printName.call(user2)
// user1.printName.call(user3)


// printName.call(user1, "India", "Delhi") // call creates a  new this and changed the old this so we recieve Nishant in output
// printName.call(user2, "Australia", "Melbourne")
// printName.call(user3, "Sri Lanka", "Colombia")

// printName.apply(user1, ["India", "Delhi"])
// printName.apply(user2, ["Australia", "Melbourne"])
// printName.apply(user3, ["Sri Lanka", "Colombia"])

const newFun = printName.bind(user1 ,"India", "Delhi")
console.log(newFun);

newFun()