// Task1- Variables and Template literals
const firstName = "Sushan"
const lastName = "Shrestha"
console.log(`Greetings! Mr. ${firstName} ${lastName}`)


// Task2- let and cost scope
{
    let name = "Sushan"
}
console.log(name)


{
    const name1= "Shrestha"
}
console.log(name1)
// output: error->name is not defined


// Task3-Arrow function simple
const greet =()=>{
    let name= "Sushan"
    return "Hello,"+`${name}!`
}
let result = greet()
console.log(result)


// Task4-Arrow function with multiple parameters
const multiply = (a,b)=>a*b
let res= multiply(5,6)
console.log("Multiplication: ", res)


// Task5-Object Destructuring
const person ={
    name: "Sushan",
    age: 20,
    country: "Nepal"
}
const {name, country} = person
console.log("NAME: ", name)
console.log("COUNTRY: ", country)


// Task6-Array destructuring
const MultipleOfTen = [10, 20, 30, 40]
const [ten, twenty] = MultipleOfTen 
console.log(ten)
console.log(twenty)


// Task7-Default Parameters
const sayHello = (name= "Guest") =>{
    return `Hello, ${name}!!`
}
console.log(sayHello())
console.log(sayHello("Sushan"))



// Task8-Rest Operators(Sum of numbers)
const sumOfNumbers = (...numbers)=>{
    return numbers.reduce((total,n)=>total+n, 0)
}
console.log(sumOfNumbers(1,2,3,4))


// Task9-Spread Operator with arrays
const array1 = [1, 2, 3]
const array2 = [4, 5]
const merge = [...array1, ...array2]
console.log("Merged values: ",merge)


// Task10-Merge and Destructure Object
const var1 = {a: 1, b: 2}
const var2 = {c: 3, d: 4}

const merged = {...var1,...var2}
const {a, d} = merged
console.log("A:",a)
console.log("D:",d)