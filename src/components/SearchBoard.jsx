import { useState } from "react";
import useDebounce from "../hooks/useDebounce";
import useFetch from "../hooks/useFetch";

const CHARACTERS_API_URL =
  "https://rickandmortyapi.com/api/character/?name=";

export default function SearchBoard() {
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounce(searchTerm.trim(), 500);
  const url = debouncedSearchTerm
    ? `${CHARACTERS_API_URL}${encodeURIComponent(debouncedSearchTerm)}`
    : "";
  const { data, status, error } = useFetch(url);
  const isDebouncing = searchTerm.trim() !== debouncedSearchTerm;
  const characters = Array.isArray(data?.results) ? data.results : [];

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

      {!searchTerm.trim() ? (
        <p>Ingresá un nombre para buscar personajes.</p>
      ) : isDebouncing ? (
        <p>Actualizando búsqueda...</p>
      ) : status === "loading" ? (
        <p>Cargando personajes...</p>
      ) : status === "error" ? (
        <p role="alert">No se pudieron cargar los personajes: {error}</p>
      ) : status === "success" && characters.length === 0 ? (
        <p>No se encontraron personajes con ese nombre.</p>
      ) : status === "success" ? (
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
