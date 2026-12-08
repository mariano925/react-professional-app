import { useMemo, useState } from "react";
import Spinner from "./Spinner";
import useDebounce from "../hooks/useDebounce.js";
import useFetch from "../hooks/useFetch.js";

const CHARACTERS_API_URL =
  "https://rickandmortyapi.com/api/character/?name=";

export default function SearchBoard() {
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounce(searchTerm.trim(), 500);
  const url = debouncedSearchTerm
    ? `${CHARACTERS_API_URL}${encodeURIComponent(debouncedSearchTerm)}`
    : "";
  const { data, isLoading, error, refetch } = useFetch(url);
  const isDebouncing = searchTerm.trim() !== debouncedSearchTerm;
  const isNotFound = error?.includes("HTTP 404");
  const characters = useMemo(
    () => (Array.isArray(data?.results) ? data.results : []),
    [data],
  );

  return (
    <section className="search-board">
      <label htmlFor="character-search">Buscar personaje</label>
      <input
        id="character-search"
        type="search"
        value={searchTerm}
        onChange={(event) => setSearchTerm(event.target.value)}
        placeholder="Escribí un nombre"
      />

      {debouncedSearchTerm && !isDebouncing && (
        <button type="button" onClick={refetch} disabled={isLoading}>
          Actualizar resultados
        </button>
      )}

      {!searchTerm.trim() ? (
        <p>Ingresá un nombre para buscar personajes.</p>
      ) : isDebouncing ? (
        <p>Actualizando búsqueda...</p>
      ) : isLoading ? (
        <Spinner label="Cargando personajes..." />
      ) : error ? (
        isNotFound ? (
          <p>No se encontraron personajes con ese nombre.</p>
        ) : (
          <p role="alert">No se pudieron cargar los personajes: {error}</p>
        )
      ) : data && characters.length === 0 ? (
        <p>No se encontraron personajes con ese nombre.</p>
      ) : data ? (
        <ul>
          {characters.map((character) => (
            <li key={character.id}>
              <h3>{character.name}</h3>
              <img src={character.image} alt={character.name} />
              <p>Especie: {character.species}</p>
              <p>Estado: {character.status}</p>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}
