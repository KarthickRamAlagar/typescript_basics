//  for compile - > tsc
// for run  -> node dist/basics.js

// Primitives

let username: string = "KRA";
let age: number = 22;
let isAdmin: boolean = true;

// Arrays

let numbers: number[] = [1, 2, 3, 4, 5];
let names: string[] = ["kra", "Ram", "Alagar"];

// Tuples
let person: [string, number] = ["kra", 2];

// Enums
enum Color {
  Red,
  Green,
  Blue,
}

let favoriteColor: Color = Color.Green;

// Any (avoid when possible)

let randomValue: any = 10;
randomValue = "Hello";
randomValue = true;

//Unknown(safer than any)

let userInput: unknown;
userInput = 5;
userInput = "KRA";

// Void (used for functions that do not return a value)
function subscribe(message: string): void {
  console.log(message);
}

// Null and Undefined
let nullValue: null = null;
let undefinedValue: undefined = undefined;
