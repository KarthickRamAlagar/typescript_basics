"use strict";
// Basics function with types
function add(a, b) {
    return a + b;
}
// Optional parameters
function greet(name, greeting) {
    if (greeting) {
        return `${greeting}, ${name}!`;
    }
    return `Hello, ${name}!`;
}
// Default parameters
function multiply(a, b = 1) {
    return a * b;
}
//Rest Parameters
function Sum(...numbers) {
    return numbers.reduce((acc, curr) => acc + curr, 0);
}
// Arrow Functions
const divide = (a, b) => {
    if (b === 0) {
        throw new Error("Cannot divide by zero");
    }
    return a / b;
};
