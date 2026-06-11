import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        gap: "1rem",
        padding: "1rem",
        borderBottom: "2px solid #1B5E20",
      }}
    >
      <Link to="/">Home</Link>
      <Link to="/books">Catalogue</Link>

      <Link to="/add">Add a Book</Link>
    </nav>
  );
}

export default Navbar;
