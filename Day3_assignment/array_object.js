// Create an array colors with 5 color names and log the third element
let colors = ["red", "blue", "green", "yellow", "purple"];
console.log(colors[2]); // green




// Create an object book with properties
let book = {
    title: "JavaScript",
    author: "Sushan Shrestha",
    pages: 259,
    publishedYear: 2025
};
console.log(book);




// Add a new property isRead: true immutably
let newBook = { ...book, isRead: true };
console.log(newBook);



// Create an array of 3 student objects
let students = [
    { name: "Nitu", grade: 90 },
    { name: "Sita", grade: 85 },
    { name: "Hari", grade: 95 }
];
console.log(students);




// Create a nested object company
let company = {
    name: "Tech Solutions",
    location: "Kathmandu",
    employees: ["Nitu", "Sita", "Hari"]
};
console.log(company);



// Increase numbers array by 5 immutably
let numbers = [10, 20, 30];
let increasedNumbers = numbers.map(num => num + 5);
console.log(increasedNumbers); // [15, 25, 35]



// Add new property to car object immutably
let car = { model: "Toyota", year: 2020 };
let newCar = { ...car, color: "red" };
console.log(newCar);




// Add item at beginning of shoppingList immutably
let shoppingList = ["milk", "bread", "eggs"];
let newShoppingList = ["butter", ...shoppingList];
console.log(newShoppingList);



// Create profile object with nested address
let profile = {
    name: "Sushan",
    age: 20,
    address: {
        city: "Bhaktapur",
        country: "Nepal"
    }
};
console.log(profile);




// Create new array of objects with only name and price
let products = [
    { name: "Phone", price: 400, brand: "Samsung" },
    { name: "Laptop", price: 800, brand: "Lenovo" },
    { name: "Tablet", price: 200, brand: "Apple" }
];

let productinfo = products.map(p => ({ name: p.name, price: p.price }));
console.log(productinfo);