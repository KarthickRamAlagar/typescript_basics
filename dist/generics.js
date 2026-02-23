"use strict";
// Generics
// 👉 Instead of fixing a type (like string or number),
// you allow the type to be decided later.
function getValue(arg) {
    return arg;
}
let myName = getValue("KRA"); // it will have any type because ts doesn't not ability to find
// generics
function getArg(arg) {
    return arg;
}
let myAge = getArg(22);
// Generics with Array
function getFirstElement(arr) {
    return arr[0];
}
let myNum = getFirstElement([1, 2, 3]);
let myNames = getFirstElement(["KRA", "RAK", "AKR"]);
let stringNumberPair = {
    key: "age",
    value: 27,
};
