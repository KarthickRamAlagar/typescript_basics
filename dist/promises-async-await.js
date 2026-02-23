"use strict";
// Promises with TypeScript
function fetchUser(id) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({ id, name: "KRA" });
        }, 1000);
    });
}
// Async /Awaituser.
async function getUserData(id) {
    try {
        const user = await fetchUser(id);
        console.log(user.name);
    }
    catch (error) {
        console.error("Error fetching user:", error);
    }
}
// Generic async/Await
async function fetchData(url) {
    const response = await fetch(url);
    return response.json();
}
fetchData("");
