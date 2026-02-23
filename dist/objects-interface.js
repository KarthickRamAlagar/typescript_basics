"use strict";
// Object Type annotaation
let user = {
    name: "KRA",
    age: 22,
};
let user1 = {
    name: "KRA",
    age: 22,
    id: 1,
    getInfo: function (data) {
        throw new Error("Function not implemented.");
    }
};
let product = {
    name: "Laptop",
    price: 1000,
    getDiscountedPrice(discount) {
        return this.price - discount;
    },
};
//  Combination of Interface with Enum
var Gender;
(function (Gender) {
    Gender["Male"] = "Male";
    Gender["Female"] = "Female";
    Gender["Other"] = "Other";
})(Gender || (Gender = {}));
const u = {
    name: "KRA",
    gender: Gender.Male,
    age: 22,
    id: 1,
    getInfo: function (data) {
        throw new Error("Function not implemented.");
    }
};
let Customer = {
    name: "KRA",
    age: 22,
    id: 1,
    getInfo(data) {
        return `I'm ${this.name} and i'm ${this.age} years old and can you react out me via these ${data.contact} number`;
    },
};
console.log(Customer.getInfo({ contact: 9360600425 }));
