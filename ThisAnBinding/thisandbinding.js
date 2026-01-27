// Task1- "this" inside an object method
const user ={
    name: "Sushan",
    greet: function(){
        console.log("Welcome,", this.name)
    }   
}
user.greet()

// TASK2- Call method from another variable and see undefined.
const greetUser = user.greet
greetUser() 

// TASK3 - Fix with .bind().
const newGreet = user.greet.bind(user)
newGreet()

// TASK4- Create two objects and use the same method with .bind().
const person1 = {name: "Sushan"}
const person2 = {name: "Nishan"}
 
function getName(){
    console.log(this.name)
}

const bound1 = getName.bind(person1)
const bound2 = getName.bind(person2)

bound1()
bound2()

// TASK5- Use this inside a click handler (browser)
document.querySelector("#button").addEventListener("click", () => {
    console.log("Button is clicked");
});

// TASK6- Write function in strict mode and log this.
