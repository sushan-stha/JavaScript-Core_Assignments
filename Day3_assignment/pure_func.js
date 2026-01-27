// Multiply two numbers
function multiply(a, b) {
    return a * b;
}

// Get full name
function getFullName(firstName, lastName) {
    return firstName + " " + lastName;
}

// Check if number is even
function isEven(num) {
    return num % 2 === 0;
}

// Capitalize first letter
function capitalize(str) {
    if (!str) return "";
    return str[0].toUpperCase() + str.slice(1);
}

//  Area of circle
function calculateArea(radius) {
    const pi = 3.14;
    return pi * radius * radius;
}

//  Get initials
function getInitials(firstName, lastName) {
    return firstName[0].toUpperCase() + "." + lastName[0].toUpperCase() + ".";
}

// Fahrenheit to Celsius
function fahrenheitToCelsius(f) {
    return (f - 32) * 5 / 9;
}

// Reverse a string
function reverseString(str) {
    return str.split("").reverse().join("");
}

// Find largest number in an array
function findMax(arr) {
    if (arr.length === 0) return undefined;
    return Math.max(...arr);
}

// Format date as "DD/MM/YYYY"
function formatDate(year, month, day) {
    const dd = String(day).padStart(2, "0");
    const mm = String(month).padStart(2, "0");
    return dd + "/" + mm + "/" + year;
}


console.log(multiply(5, 3));
console.log(getFullName("Sushan", "Shrestha")); 
console.log(isEven(10)); 
console.log(capitalize("hello")); 
console.log(calculateArea(4)); 
console.log(getInitials("Deepak", "Shrestha")); 
console.log(fahrenheitToCelsius(98)); 
console.log(reverseString("Hello")); 
console.log(findMax([3, 5, 9, 2])); 
console.log(formatDate(2026, 1, 26)); 