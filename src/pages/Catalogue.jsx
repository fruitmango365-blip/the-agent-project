import { Link } from "react-router-dom";
import BookCard from "../components/BookCard";
import books from "../data/initialBooks";
function Catalogue({ books, onDelete }) {
  return (
    <>
      <h1>Catalogue: ({books.length} books)</h1>
      {books.length === 0 ? (
        <p>
          No book yet.<Link to="/Add">Add the first one.</Link>
        </p>
      ) : (
        <section>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {books.map((book) => (
              <li
                key={books.id}
                style={{ borderBottom: "1px solid #ddd", padding: "0.75rem 0" }}
              >
                <strong>{book.title}</strong> by {book.author}
                <span style={{ marginLeft: "1rem", color: "#1B5E20" }}>
                  {book.price} MAD
                </span>
                {"."}
                <Link
                  to={`/books/${book.id}`}
                  style={{ marginLeft: "0.5rem", color: "#1565C0" }}
                >
                  View Details
                </Link>
              </li>
            ))}

            {/* {books.map((booko) => (
              <BookCard key={booko.id} book={booko} onDelete={onDelete} />
            ))} */}
          </ul>
        </section>
      )}
    </>
  );
}

export default Catalogue;
