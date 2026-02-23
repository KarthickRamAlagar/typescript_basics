class Person {
  // properties
  private name: string;
  protected age: number;
  public email: string;

  // constructor
  constructor(name: string, age: number, email: string) {
    this.name = name;
    this.age = age;
    this.email = email;
  }

  //Methods
  public intoduce(): string {
    return `Hi, I'm ${this.name} and I'm ${this.age} years old. You can contact me at ${this.email}`;
  }

  // Getter

  public getName(): string {
    return this.name;
  }

  // Setter
  public setName(name: string): void {
    this.name = name;
  }
}

class Employee {
  constructor(
    private id: number,
    public name: string,
    protected department: string,
  ) {}

  getDetails(): string {
    return `Employee ID: ${this.id}, Name: ${this.name}, Department: ${this.department}`;
  }
}

let emp = new Employee(1, "KRA", "Engineering");
console.log(emp.getDetails());

// inheritance in typescript

class Manager extends Employee {
  constructor(
    id: number,
    name: string,
    department: string,
    private teamSize: number,
  ) {
    super(id, name, department);
  }

  getTeamInfo(): string {
    return `Manager of ${this.teamSize} people in ${this.department} department`;
  }
}

let manager = new Manager(2, "Ram", "Engineering", 5);
console.log(manager.getTeamInfo());
