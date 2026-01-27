function fetchUsers() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { name: "Sushan", age: 20 },
        { name: "Nishan", age: 22 },
        { name: "Binu", age: 20 }
      ]);
    }, 1000);
  });
}

async function getUsers() {
  const users = await fetchUsers();
  console.log("Users:", users);
}

getUsers();