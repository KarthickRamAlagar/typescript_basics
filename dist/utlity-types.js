"use strict";
// Utility types
let updateTodo = {
    completed: true,
};
// usage
let myTodo = {
    title: "Learn Typescript",
    description: "Complete basics to Advance",
    completed: true,
    createdAt: new Date(),
    assignedTo: "KRA",
};
// usage
let pages = {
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
