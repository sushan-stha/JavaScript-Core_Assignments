// 1. Update an object's age from 25 to 26 immutably using spread operator
let person = { name: "Sushan Shrestha", age: 20 };
let updatedPerson = { ...person, age: 26 };
console.log(updatedPerson); 


// 2. Add a new hobby to a person's hobbies array immutably
let hobbies = ["reading", "gaming"];
let newHobbies = [...hobbies, "coding"];
console.log(newHobbies);


// 3. Remove the last element from an array immutably
let numbers = [1, 2, 3, 4];
let withoutLast = numbers.slice(0, -1);
console.log(withoutLast); 

// 4. Replace the second element in an array immutably
let arr = ["a", "b", "c"];
let newArr = arr.map((item, index) => index === 1 ? "x" : item);
console.log(newArr); 


// 5. Change a nested property address.city in an object immutably
let profile = { name: "Sushan Shrestha", address: { city: "Bhaktapur", country: "Nepal" } };
let updatedProfile = { ...profile, address: { ...profile.address, city: "Lalitpur" } };
console.log(updatedProfile);


// 6. Add a new key-value pair to an object immutably
let book = { title: "JS Basics", author: "Sushan Shrestha" };
let newBook = { ...book, pages: 300 };
console.log(newBook);


// 7. Remove a property deletedAt from an object immutably
let data = { id: 1, name: "Sushan Shrestha", deletedAt: "2026-01-26" };
let { deletedAt, ...cleanData } = data;
console.log(cleanData); 


// 8. Merge two arrays immutably into a new array
let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
let mergedArr = [...arr1, ...arr2];
console.log(mergedArr); 


// 9. Merge two objects immutably into a new object
let obj1 = { a: 1, b: 2 };
let obj2 = { b: 3, c: 4 };
let mergedObj = { ...obj1, ...obj2 };
console.log(mergedObj); 


// 10. Update a specific object in an array of objects immutably (by id)
let users = [
    { id: 1, name: "Sushan Shrestha" },
    { id: 2, name: "Nishan" }
];
let updatedUsers = users.map(user => user.id === 2 ? { ...user, name: "Sita" } : user);
console.log(updatedUsers);