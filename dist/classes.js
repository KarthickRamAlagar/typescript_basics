"use strict";
class Person {
    // constructor
    constructor(name, age, email) {
        this.name = name;
        this.age = age;
        this.email = email;
    }
    //Methods
    intoduce() {
        return `Hi, I'm ${this.name} and I'm ${this.age} years old. You can contact me at ${this.email}`;
    }
    // Getter
    getName() {
        return this.name;
    }
    // Setter
    setName(name) {
        this.name = name;
    }
}
class Employee {
    constructor(id, name, department) {
        this.id = id;
        this.name = name;
        this.department = department;
    }
    getDetails() {
        return `Employee ID: ${this.id}, Name: ${this.name}, Department: ${this.department}`;
    }
}
let emp = new Employee(1, "KRA", "Engineering");
console.log(emp.getDetails());
// inheritance in typescript
class Manager extends Employee {
    constructor(id, name, department, teamSize) {
        super(id, name, department);
        this.teamSize = teamSize;
    }
    getTeamInfo() {
        return `Manager of ${this.teamSize} people in ${this.department} department`;
    }
}
let manager = new Manager(2, "Ram", "Engineering", 5);
console.log(manager.getTeamInfo());
