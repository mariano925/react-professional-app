import SearchBar from "./components/SearchBar";
import UserList from "./components/UserList";
import { BookProvider } from "./context/BookContext";

function App() {
  return (
    <BookProvider>
      <h1>📚 Mi App de Libros</h1>
      <SearchBar />
      {/* Aquí luego mapearás los BookCard */}
      <UserList />
    </BookProvider>
  );
}

export default App;
