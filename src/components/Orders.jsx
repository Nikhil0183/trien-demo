export default function Orders() {
  const orders = [
    { id: 1, shop: "Green Basket", total: 820, date: "12 Aug 2026" },
    { id: 2, shop: "Urban Cafe", total: 360, date: "10 Aug 2026" },
    { id: 3, shop: "TechNest Electronics", total: 2499, date: "05 Aug 2026" },
  ];

  return (
    <div style={styles.page}>
      <h2>Your Orders</h2>

      {orders.map((o) => (
        <div key={o.id} style={styles.card}>
          <div>
            <b>{o.shop}</b>
            <p style={styles.muted}>{o.date}</p>
          </div>
          <div style={{ fontWeight: "bold" }}>₹{o.total}</div>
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
  card: {
    background: "#111",
    padding: 14,
    borderRadius: 12,
    marginBottom: 12,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  muted: {
    color: "#aaa",
    fontSize: 13,
  },
};
