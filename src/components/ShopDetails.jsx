import { useParams } from "react-router-dom";
import { shops } from "../data/shopData";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import CartIcon from "./CartIcon";

export default function ShopDetails() {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);

  const shop = shops.find((s) => s.id === id);
  if (!shop) return <p>Shop not found</p>;

  return (
    <div style={{ background: "#000", color: "#fff", minHeight: "100vh", padding: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
        <h2>{shop.name}</h2>
        <CartIcon />
      </div>

      <div style={styles.grid}>
        {shop.items.map((item) => (
          <div key={item.id} style={styles.item}>
            <img src={item.image} style={styles.img} />
            <h4>{item.name}</h4>
            <p>₹{item.price}</p>
            <button onClick={() => addToCart(item)} style={styles.btn}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  grid: { display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 12 },
  item: { background: "#111", padding: 12, borderRadius: 12, textAlign: "center" },
  img: { width: "100%", height: 120, objectFit: "cover", borderRadius: 10 },
  btn: { marginTop: 8, width: "100%", background: "gold", border: "none", padding: 8 }
};
