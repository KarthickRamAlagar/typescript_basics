// Utility types

interface Todo {
  title: string;
  description: string;
  completed: boolean;
  createdAt: Date;
  assignedTo: string;
}

// Partial - makes all properties optional
type PartialTodo = Partial<Todo>;
let updateTodo: PartialTodo = {
  completed: true,
};

// Required - makes all properties required
type RequiredTodo = Required<Todo>;

// Readonly - makes all properties readonly
type ReadOnlyTodo = Readonly<Todo>;

// usage
let myTodo: ReadOnlyTodo = {
  title: "Learn Typescript",
  description: "Complete basics to Advance",
  completed: true,
  createdAt: new Date(),
  assignedTo: "KRA",
};

// myTodo.title = "Learn Core TS"  -> cannot be assigned , only readonly

// pick - pick specific properites
type TodoPreview = Pick<Todo, "title" | "description">;

// Omit - omit specific properites

type TodoWithoutDate = Omit<Todo, "createdAt">;

// Record - construct object type with specific keys and value
type PageInfo = {
  title: string;
  url: string;
};

type Pages = "home" | "about" | "contact";

type Merged = Record<Pages, PageInfo>;

// usage

let pages: Merged = {
  home: {
    title: " ",
    url: "",
  },
  about: {
    title: " ",
    url: "",
  },
  contact: {
    title: " ",
    url: "",
  },
};

// ReturnType - get return type of function

function createUser() {
  return {
    id: 1,
    name: "kra",
    email: "karthickramalagar@gmail.com",
  };
}

type UserType = ReturnType<typeof createUser>;
