import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { shops } from "../data/shopData";
import CartIcon from "./CartIcon";

export default function ShopList() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const filteredShops = shops.filter(
    (s) =>
      s.name.toLowerCase().includes(query.toLowerCase()) ||
      s.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div style={styles.page}>
      
      {/* TOP BAR */}
      <div style={styles.topBar}>
        <h2>Local Shops</h2>
        <div style={styles.icons}>
          <span onClick={() => navigate("/orders")}>📦</span>
          <CartIcon />
        </div>
      </div>

      {/* SEARCH */}
      <div style={styles.searchBox}>
        🔍
        <input
          placeholder="Search shops or categories"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={styles.input}
        />
      </div>

      {/* SHOP LIST */}
      {filteredShops.map((shop) => (
        <div key={shop.id} style={styles.card}>
          
          {/* SHOP LINK */}
          <Link to={`/shop/${shop.id}`} style={styles.link}>
            <img src={shop.image} style={styles.image} />

            <div>
              <h3 style={{ margin: 0 }}>{shop.name}</h3>
              <p style={styles.muted}>{shop.category}</p>

              {/* META INFO */}
              <div style={styles.meta}>
                <span>⭐ {shop.rating}</span>
                <span>📍 {shop.distance} km</span>
              </div>
            </div>
          </Link>

          {/* CONTACT */}
          <button
            style={styles.contact}
            onClick={() => alert(`Contacting ${shop.name} (demo)`)}
          >
            ☎️
          </button>
        </div>
      ))}
    </div>
  );
}

const styles = {
  page: {
    background: "#000",
    color: "#fff",
    minHeight: "100vh",
    padding: 16,
  },
  topBar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  icons: {
    display: "flex",
    gap: 16,
    fontSize: 20,
    cursor: "pointer",
  },
  searchBox: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    background: "#111",
    padding: 10,
    borderRadius: 10,
    marginBottom: 16,
  },
  input: {
    flex: 1,
    background: "transparent",
    border: "none",
    color: "#fff",
    outline: "none",
  },
  card: {
    background: "#111",
    padding: 12,
    borderRadius: 12,
    marginBottom: 14,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  link: {
    display: "flex",
    gap: 12,
    textDecoration: "none",
    color: "#fff",
    alignItems: "center",
    flex: 1,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 10,
    objectFit: "cover",
  },
  muted: {
    color: "#aaa",
    fontSize: 13,
  },
  meta: {
    display: "flex",
    gap: 12,
    fontSize: 13,
    marginTop: 4,
    color: "#ccc",
  },
  contact: {
    background: "gold",
    border: "none",
    borderRadius: "50%",
    width: 40,
    height: 40,
    fontSize: 18,
    cursor: "pointer",
  },
};
