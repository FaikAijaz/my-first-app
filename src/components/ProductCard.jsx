import { Link } from "react-router-dom";

function ProductCard({ id, title, price, image, category }) {
  return (
    <div style={{
      border: "1px solid #ddd",
      borderRadius: "8px",
      padding: "16px",
      width: "220px",
      display: "flex",
      flexDirection: "column",
      gap: "8px"
    }}>
      <img
        src={image}
        alt={title}
        style={{ width: "100%", height: "200px", objectFit: "contain" }}
      />
      <p style={{ fontSize: "12px", color: "#888" }}>{category}</p>
      <p style={{ fontWeight: "bold", fontSize: "14px" }}>
        {title.length > 50 ? title.slice(0, 50) + "..." : title}
      </p>
      <p style={{ color: "#e44d26", fontWeight: "bold" }}>₹{price}</p>
      <Link to={`/product/${id}`}>
        <button style={{ width: "100%", padding: "8px", cursor: "pointer" }}>
          View Details
        </button>
      </Link>
    </div>
  );
}

export default ProductCard;