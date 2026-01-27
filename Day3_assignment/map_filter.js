// 1. Use map to double all numbers in [1, 2, 3, 4, 5]
let numbers1 = [1, 2, 3, 4, 5];
let doubled = numbers1.map(num => num * 2);
console.log(doubled); 


// 2. Use filter to get all even numbers from [1, 2, 3, 4, 5, 6]
let numbers2 = [1, 2, 3, 4, 5, 6];
let evens = numbers2.filter(num => num % 2 === 0);
console.log(evens); 


// 3. Use reduce to calculate the sum of [10, 20, 30, 40]
let numbers3 = [10, 20, 30, 40];
let sum = numbers3.reduce((total, num) => total + num, 0);
console.log(sum); 


// 4. Use find to get the first object with age > 18 from an array of user objects
let users = [
    { name: "Sushan Shrestha", age: 16 },
    { name: "Amit", age: 20 },
    { name: "Nishan", age: 18 }
];
let adult = users.find(user => user.age > 18);
console.log(adult); 


// 5. Use forEach to log each element of ["apple", "banana", "orange"] with its index
let fruits = ["apple", "banana", "orange"];
fruits.forEach((fruit, index) => console.log(index, fruit));


// 6. Use map to extract only names from an array of user objects
let users2 = [
    { name: "Sushan Shrestha", age: 21 },
    { name: "Rita", age: 22 },
    { name: "Suresh", age: 30 }
];
let names = users2.map(user => user.name);
console.log(names); 


// 7. Use filter to get products with price < 100 from an array of product objects
let products = [
    { name: "Pen", price: 50 },
    { name: "Book", price: 120 },
    { name: "Eraser", price: 30 }
];
let cheapProducts = products.filter(p => p.price < 100);
console.log(cheapProducts); 


// 8. Use reduce to find the maximum value in an array of numbers
let numbers4 = [5, 10, 3, 25, 8];
let max = numbers4.reduce((a, b) => a > b ? a : b, numbers4[0]);
console.log(max); 


// 9. Use map and filter together to get names of adults (age >= 18) in uppercase
let people = [
    { name: "Sushan Shrestha", age: 17 },
    { name: "Asha", age: 20 },
    { name: "Nishan", age: 19 }
];
let adultNamesUpper = people.filter(person => person.age >= 18).map(person => person.name.toUpperCase());
console.log(adultNamesUpper); 


// 10. Use forEach to build an HTML unordered list string from an array of items
let items = ["Home", "About", "Contact"];
let htmlList = "<ul>";
items.forEach(item => htmlList += `<li>${item}</li>`);
htmlList += "</ul>";
console.log(htmlList); 