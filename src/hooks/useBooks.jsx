import { useContext } from "react";
import { BookContext } from "../context/bookContextValue";
import { searchBooks } from "../services/bookService";

export const useBooks = () => {
  const { books, setBooks } = useContext(BookContext);

  const fetchBooks = async (query) => {
    const data = await searchBooks(query);
    setBooks(data.docs); // OpenLibrary devuelve "docs"
  };

  return { books, fetchBooks };
};
