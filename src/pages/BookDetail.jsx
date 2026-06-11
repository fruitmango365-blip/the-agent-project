import { useParams, Link } from "react-router-dom";

function BookDetail({ books }) {
  const { id } = useParams();
  const book = books.find((m) => {
    m.id === id;
  });

  if (!book) {
    return (
      <section>
        <h1>Book not found</h1>
        <Link to="/books">Back to Catalogue</Link>
      </section>
    );

    return (
      <section>
        <Link to="/books">Back to Catalogue</Link>
        <h1>{books.title}</h1>
        <p style={{ color: "#555" }}>By {book.authour}</p>
        <p>{books.description}</p>
        <p>
          <strong>
            {book.price}MAD. {book.stock}in stock
          </strong>
        </p>
        <Link to={`/books/${book.id}/edit`}>Edit this book</Link>
      </section>
    );
  }
  return <h1>BookDetail</h1>;
}
export default BookDetail;
