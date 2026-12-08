import "./App.css";
import Footer from "./components/Footer";
import Header from "./components/Header";
import MainContent from "./components/MainContent";
import { BookProvider } from "./context/BookContext";

function App() {
  return (
    <BookProvider>
      <div className="app-layout">
        <Header />
        <MainContent />
        <Footer />
      </div>
    </BookProvider>
  );
}

export default App;
