// Generics
// 👉 Instead of fixing a type (like string or number),
// you allow the type to be decided later.

function getValue(arg: any) {
  return arg;
}

let myName = getValue("KRA"); // it will have any type because ts doesn't not ability to find

// generics
function getArg<myType>(arg: myType): myType {
  return arg;
}
let myAge = getArg(22);

// Generics with Array
function getFirstElement<T>(arr: T[]): T | undefined {
  return arr[0];
}

let myNum = getFirstElement([1, 2, 3]);
let myNames = getFirstElement(["KRA", "RAK", "AKR"]);

//  interface in generics

interface keyValuePair<k, v> {
  key: k;
  value: v;
}
let stringNumberPair: keyValuePair<string, number> = {
  key: "age",
  value: 27,
};
