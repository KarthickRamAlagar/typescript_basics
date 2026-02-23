// Promises with TypeScript

function fetchUser(id: number): Promise<{ id: number; name: string }> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ id, name: "KRA" });
    }, 1000);
  });
}

// Async /Awaituser.

async function getUserData(id: number): Promise<void> {
  try {
    const user = await fetchUser(id);
    console.log(user.name);
  } catch (error) {
    console.error("Error fetching user:", error);
  }
}

// Generic async/Await

async function fetchData<K>(url: string): Promise<K> {
  const response = await fetch(url);
  return response.json();
}

fetchData<string>("");
