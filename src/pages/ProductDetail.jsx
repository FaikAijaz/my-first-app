import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

function ProductDetail({ addToCart }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const response = await fetch(`https://fakestoreapi.com/products/${id}`);
        const data = await response.json();
        setProduct(data);
        setLoading(false);
      } catch (error) {
        console.log("Error:", error);
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);
  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500); // reset after 1.5s
  };

  if (loading) return <p style={{ padding: "20px" }}>Loading...</p>;
  if (!product) return <p style={{ padding: "20px" }}>Product not found.</p>;

  return (
    <div style={{ padding: "20px", maxWidth: "600px" }}>
      <Link to="/">← Back to Home</Link>
      <img
        src={product.image}
        alt={product.title}
        style={{ width: "200px", display: "block", margin: "20px 0" }}
      />
      <h2>{product.title}</h2>
      <p style={{ color: "#888" }}>{product.category}</p>
      <p style={{ color: "#e44d26", fontSize: "24px", fontWeight: "bold" }}>
        ₹{product.price}
      </p>
      <p>{product.description}</p>
      <button
        onClick={handleAddToCart}
        style={{
          marginTop: "16px",
          padding: "10px 24px",
          backgroundColor: added ? "green" : "#222",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
          fontSize: "16px"
        }}
      >
        {added ? "✓ Added to Cart" : "Add to Cart"}
      </button>
    </div>
  );
}

export default ProductDetail;