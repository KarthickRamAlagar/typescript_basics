// Type assertions
let someValue: unknown = "this is a string";

let strLength: number = (someValue as string).length;

// or

let strLength2: number = (<string>someValue).length;

// type guards
function processValue(value: string | number):void {
  if (typeof value === "string") {
    console.log(value.toUpperCase());
  } else if (typeof value === "number") {
    console.log(value.toFixed(2));
  }
}


// instance of type guard 
class Dog {
    bark()
    {
        console.log("Woof!");
    }
}

class Cat {
    meow()
    {
        console.log("Meow!");
    }
}

function makeSound(animal: Dog | Cat):void {
    if (animal instanceof Dog) {
        animal.bark();
    } else if (animal instanceof Cat) {
        animal.meow();
    }
}

