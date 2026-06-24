import { Link } from "react-router-dom";

function Cart({ cart, removeFromCart, updateQuantity }) {
  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  if (cart.length === 0) {
    return (
      <div style={{ padding: "20px" }}>
        <h1>Your Cart</h1>
        <p>Your cart is empty.</p>
        <Link to="/">← Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px", maxWidth: "700px" }}>
      <h1>Your Cart</h1>

      {cart.map(item => (
        <div key={item.id} style={{
          display: "flex",
          alignItems: "center",
          gap: "16px",
          borderBottom: "1px solid #eee",
          paddingBottom: "16px",
          marginBottom: "16px"
        }}>
          <img
            src={item.image}
            alt={item.title}
            style={{ width: "60px", height: "60px", objectFit: "contain" }}
          />
          <div style={{ flex: 1 }}>
            <p style={{ fontWeight: "bold", fontSize: "14px" }}>
              {item.title.slice(0, 50)}...
            </p>
            <p style={{ color: "#e44d26" }}>₹{item.price}</p>
          </div>

          {/* Quantity controls */}
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <button onClick={() => updateQuantity(item.id, -1)}>-</button>
            <span>{item.quantity}</span>
            <button onClick={() => updateQuantity(item.id, 1)}>+</button>
          </div>

          <p style={{ fontWeight: "bold", width: "80px", textAlign: "right" }}>
            ₹{(item.price * item.quantity).toFixed(2)}
          </p>

          <button
            onClick={() => removeFromCart(item.id)}
            style={{ color: "red", background: "none", border: "none", cursor: "pointer" }}
          >
            ✕
          </button>
        </div>
      ))}

      <h2 style={{ textAlign: "right" }}>
        Total: ₹{total.toFixed(2)}
      </h2>
      <Link to="/">← Continue Shopping</Link>
    </div>
  );
}

export default Cart;