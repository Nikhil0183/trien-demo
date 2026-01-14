import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

export default function CartIcon() {
  const { cartItems } = useContext(CartContext);

  return (
    <Link to="/cart" style={{ position: "relative", color: "white" }}>
      🛒
      {cartItems.length > 0 && (
        <span
          style={{
            position: "absolute",
            top: -6,
            right: -10,
            background: "gold",
            color: "#000",
            borderRadius: "50%",
            padding: "2px 6px",
            fontSize: 12,
          }}
        >
          {cartItems.length}
        </span>
      )}
    </Link>
  );
}
