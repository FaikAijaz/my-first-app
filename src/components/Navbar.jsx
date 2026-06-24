import { Link } from "react-router-dom";

function Navbar({ cart }) {
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav style={{
      display: "flex",
      gap: "20px",
      padding: "16px",
      backgroundColor: "#222",
      color: "white"
    }}>
      <Link to="/" style={{ color: "white", textDecoration: "none" }}>
        🛍️ Shop
      </Link>
      <Link to="/cart" style={{ color: "white", textDecoration: "none" }}>
        🛒 Cart {totalItems > 0 && `(${totalItems})`}
      </Link>
    </nav>
  );
}

export default Navbar;