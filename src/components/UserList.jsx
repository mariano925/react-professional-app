import { useEffect, useState } from "react";
import { getUsers } from "../services/api";

export default function UserList() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const loadUsers = async () => {
      setError(null);

      try {
        const users = await getUsers();
        if (isMounted) {
          setData(users);
        }
      } catch (requestError) {
        if (isMounted) {
          setError(
            requestError instanceof Error
              ? requestError.message
              : "No se pudieron obtener los usuarios.",
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadUsers();

    return () => {
      isMounted = false;
    };
  }, []);

  if (loading) {
    return <p>Cargando usuarios...</p>;
  }

  if (error) {
    return <p role="alert">Error al cargar usuarios: {error}</p>;
  }

  return (
    <section>
      <h2>Usuarios</h2>
      <ul>
        {data.map((user) => (
          <li key={user.id}>
            <h3>{user.name}</h3>
            <p>Correo: {user.email}</p>
            <p>Ciudad: {user.address.city}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
