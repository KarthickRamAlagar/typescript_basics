// Object Type annotaation

let user: { name: string; age: number } = {
  name: "KRA",
  age: 22,
};

interface User {
  name: string;
  age: number;
  email?: string; // optional property
  readonly id: number; // readonly property
}

let user1: User = {
  name: "KRA",
  age: 22,
  id: 1,
  getInfo: function (data: Dt): string {
    throw new Error("Function not implemented.");
  }
};

// user.id = 2; cannot reassign readonly property


// interface with method
interface Product {
  name: string;
  price: number;
  getDiscountedPrice(discount: number): number;
}

let product: Product = {
  name: "Laptop",
  price: 1000,
  getDiscountedPrice(discount: number): number {
    return this.price - discount;
  },
};

//  Combination of Interface with Enum
enum Gender {
  Male = "Male",
  Female = "Female",
  Other = "Other",
}

interface User {
  name: string;
}

interface User1 extends User {
  gender: Gender;
}

const u: User1 = {
  name: "KRA",
  gender: Gender.Male,
  age: 22,
  id: 1,
  getInfo: function (data: Dt): string {
    throw new Error("Function not implemented.");
  }
};


//  Combination of Multiple User interface 

interface User {
  name: string;
  age: number;
  email?: string;
  readonly id: number;
}

interface Dt {
  contact: number;
}
interface User {
  getInfo(data: Dt): string;
}

let Customer: User = {
  name: "KRA",
  age: 22,
  id: 1,
  getInfo(data: Dt): string {
    return `I'm ${this.name} and i'm ${this.age} years old and can you react out me via these ${data.contact} number`;
  },
};

console.log(Customer.getInfo({ contact: 9360600425 }));
