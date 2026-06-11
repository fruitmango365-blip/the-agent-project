import { Link } from "react-router-dom";

function BookCard({ book, onDelete }) {
  function handleDelete() {
    const isConfirmed = window.confirm(
      "Are you sure you want to delete this book?",
    );
    if (!isConfirmed) return;

    onDelete(book.id);
  }

  return (
    <article
      style={{
        border: "1px solid #ddd",
        borderRadius: 8,
        padding: "0.9rem",
        marginBottom: "0.6rem",
      }}
    >
      <h3 style={{ margin: 0 }}>{book.title}</h3>
      <p style={{ margin: "0.2rem 0", color: "#555" }}>{book.author}</p>

      <p>
        <strong style={{ color: "#1B5E20" }}>{book.price} MAD</strong>
        <span
          style={{
            marginLeft: "0.6rem",
            color: book.stock > 0 ? "#1B5E20" : "#B91C1C",
          }}
        >
          {book.stock > 0 ? `${book.stock} in stock` : "Out of stock"}
        </span>
      </p>

      <Link to={`/books/${book.id}`}>Details →</Link>

      {/* The button only renders if a callback was provided.
          That keeps BookCard reusable on pages where deletion is not allowed. */}
      {onDelete && (
        <button onClick={handleDelete} style={{ marginLeft: "0.8rem" }}>
          Delete
        </button>
      )}
    </article>
  );
}

export default BookCard;
