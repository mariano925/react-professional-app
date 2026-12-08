import { useState } from "react";
import { useBooks } from "../hooks/useBooks";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const { fetchBooks } = useBooks();

  const handleSearch = () => fetchBooks(query);

  return (
    <div>
      <input value={query} onChange={(e) => setQuery(e.target.value)} />
      <button onClick={handleSearch}>Buscar</button>
    </div>
  );
}
