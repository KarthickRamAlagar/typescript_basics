"use strict";
//  for compile - > tsc
// for run  -> node dist/basics.js
// Primitives
let username = "KRA";
let age = 22;
let isAdmin = true;
// Arrays
let numbers = [1, 2, 3, 4, 5];
let names = ["kra", "Ram", "Alagar"];
// Tuples
let person = ["kra", 2];
// Enums
var Color;
(function (Color) {
    Color[Color["Red"] = 0] = "Red";
    Color[Color["Green"] = 1] = "Green";
    Color[Color["Blue"] = 2] = "Blue";
})(Color || (Color = {}));
let favoriteColor = Color.Green;
// Any (avoid when possible)
let randomValue = 10;
randomValue = "Hello";
randomValue = true;
//Unknown(safer than any)
let userInput;
userInput = 5;
userInput = "KRA";
// Void (used for functions that do not return a value)
function subscribe(message) {
    console.log(message);
}
// Null and Undefined
let nullValue = null;
let undefinedValue = undefined;
