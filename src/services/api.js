const USERS_API_URL = "https://jsonplaceholder.typicode.com/users";

export const getUsers = async () => {
  const response = await fetch(USERS_API_URL);

  if (!response.ok) {
    throw new Error(`Error al obtener usuarios: HTTP ${response.status}`);
  }

  return await response.json();
};

export const createUser = async (user) => {
  const response = await fetch(USERS_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(user),
  });

  if (!response.ok) {
    throw new Error(`Error al crear usuario: HTTP ${response.status}`);
  }

  return await response.json();
};
