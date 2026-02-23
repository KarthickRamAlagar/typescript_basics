// Type Alias

type Point = {
  x: number;
  y: number;
};

let point: Point = {
  x: 10,
  y: 20,
};

//Type Alias for Primitive Types
type ID = string | number;

let userId: ID = "abc123";
let productId: ID = 456;

// Types vs Interface

//Interface can be extended , type alias cannot be extended

interface Animal {
  name: string;
}

interface Dogs extends Animal {
  breed: string;
}

let myDog: Dogs = {
  name: "Buddy",
  breed: "Golden Retriever",
};

// Interface can be declared multiple times , type alias cannot be declared multiple times

interface Animals {
  name: string;
}

interface Animals {
  age: number;
}

let myAnimal: Animals = {
  name: "Lion",
  age: 5,
};

// Usage
// 1. Use interface for object shapes,
// 2.type aliases for union/ intersections

interface user {
  name: string;
  age: number;
}

type userId = string | number;
