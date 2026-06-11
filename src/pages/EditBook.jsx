import { useParams, useNavigate } from "react-router-dom";
import BookForm from "../components/BookForm";

function EditBook(books, onUpdates) {
  const { id } = useParams();
  const navigate = useNavigate();

  const existing = books.find((bk) => bk.id === id);

  if (!existing) {
    return <h1>Sorry but no it isn't there</h1>;
  }
}
function handleSubmit(values, existing) {
  // TODO 2: build the updated book
  const updated = {
    ...existing, // keep existing fields (including id)
    ...values,
    id: existing.id,
    // override with form values
  };

  // TODO 3: call onUpdate, then navigate back
  onUpdate(updated);
  navigate(`/books/${existing.id}`);

  return (
    <section>
      <h1>Edit: {existing.title}</h1>
      {/* The same BookForm we used for creating, with starting values.
This is reuse paying off. */}
      <BookForm
        initialValues={existing}
        onSubmit={handleSubmit}
        submitLabel="Save changes"
      />
    </section>
  );
}

export default EditBook;
