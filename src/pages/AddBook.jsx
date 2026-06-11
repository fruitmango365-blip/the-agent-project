import { useNavigate } from "react-router-dom";
import BookForm from "../components/BookForm";
// src/pages/AddBook.jsx

function AddBook({ onAdd }) {
  // useNavigate gives us a function to programmatically change the URL.
  const navigate = useNavigate();

  function handleSubmit(values) {
    // TODO 1: build a complete book object.
    // It needs everything from `values` PLUS a fresh id.
    // Hint: use crypto.randomUUID().
    const newBook = {
      id: crypto.randomUUID(),
      ...values,
    };

    // TODO 2: call the callback the parent (App) gave us.
    console.log(onAdd);
    onAdd(newBook, true);
    navigate("./books");
  }
  // TODO 3: send the user back to the catalogue.
  // navigate accepts a pa
  return (
    <section>
      <h1>AddBook</h1>
      <BookForm onSubmit={handleSubmit} submitLabel="Add it to the Catalogue" />
    </section>
  );
}
export default AddBook;
