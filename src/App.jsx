import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
// src/App.jsx
import initialBooks from "./data/initialBooks";
import { Routes, Route, BrowserRouter } from "react-router-dom";
import NavBar from "./components/NavBar";
import Home from "./pages/Home";
import Catalogue from "./pages/Catalogue";
import BookDetail from "./pages/BookDetail";
import AddBook from "./pages/AddBook";
import EditBook from "./pages/EditBook";

function App() {
  const [books, setBooks] = useState(initialBooks);

  // The CREATE callback. It lives next to the state it touches.
  function addBook(book) {
    setBooks((previous) => [...previous, book]);
    // (Functional setter form: safer when the new value depends on the old one.)
  }
  function updateBook(updatedBook) {
    // map walks the array and returns a NEW one.
    // For the matching id we return updatedBook; for the others we return them as-is.

    setBooks((previous) =>
      previous.map((b) => (b.id === updatedBook.id ? updatedBook : b)),
    );
  }

  function deleteBook(books, setBooks, id) {
    setBooks((previous) => previous.flter((b) => b.id !== id));
  }
  return (
    <>
      <div>
        <h1>Mektaba- Loading...</h1>

        <main>
          <BrowserRouter>
            <NavBar />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route
                path="/books"
                element={<Catalogue books={books} onDelete={deleteBook} />}
              />
              <Route
                path="/books/:id/edit"
                element={<EditBook books={books} onUpdate={updateBook} />}
              />

              <Route path="/books/:id" element={<BookDetail books={books} />} />
              <Route path="/add" element={<AddBook onAdd={addBook} />} />
              <Route path="/books/:id/edit" element={<EditBook />} />
            </Routes>
          </BrowserRouter>
        </main>
      </div>
    </>
  );
}

export default App;
