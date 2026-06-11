import { useState } from "react";

function BookForm(props) {
  console.log(props); // object with 2 keys: onSubmit and initialValues
  const [title, setTitle] = useState(props?.title || "");
  const [author, setAuthor] = useState(props?.author || "");
  const [price, setPrice] = useState(props?.price ?? "");
  const [stock, setStock] = useState(props?.stock ?? "");
  const [description, setDescription] = useState(props?.description || "");

  function handleSubmit(e) {
    e.preventDefault();

    if (!title.trim() || !author.trim()) {
      alert("Title and Author are required.");
      return;
    }
    const bookData = {
      title: title.trim(),
      author: author.trim(),
      price: Number(price) || 0,
      stock: Number(stock) || 0,
      description: description.trim(),
    };
    props.onSubmit(bookData);
  }

  return (
    <>
      <form
        onSubmit={handleSubmit}
        style={{ display: "grid", gap: "0.7rem", maxWidth: 480 }}
      >
        <label>
          Title
          <br />
          <input value={title} onChange={(e) => setTitle(e.target.value)} />
        </label>
        <label>
          Author
          <br />
          <input value={author} onChange={(e) => setAuthor(e.target.value)} />
        </label>
        <label>
          Price (MAD)
          <br />
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
        </label>
        <label>
          Stock <br />
          <input
            type="number"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
          />
        </label>
        <label>
          Description
          <br />
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </label>

        <button
          type={"submit"}
          style={{
            background: "#1B5E20",
            color: "white",
            padding: "0.6rem 1rem",
            border: "none",
            borderRadius: 6,
            cursor: "pointer",
          }}
        >
          add new book
        </button>
      </form>
    </>
  );
}
export default BookForm;
