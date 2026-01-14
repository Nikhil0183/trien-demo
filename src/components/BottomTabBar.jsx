import { NavLink } from "react-router-dom";

const tabs = [
  { path: "/", label: "Home", icon: "🏠" },
  { path: "/search", label: "Search", icon: "🔍" },
  { path: "/shop", label: "Shop", icon: "🛒" },
  { path: "/community", label: "Community", icon: "👥" },
  { path: "/profile", label: "Profile", icon: "👤" },
];

export default function BottomTabBar() {
  return (
    <div style={styles.bar}>
      {tabs.map((tab) => (
        <NavLink
          key={tab.path}
          to={tab.path}
          style={({ isActive }) => ({
            ...styles.item,
            color: isActive ? "#FFD700" : "#aaa",
          })}
        >
          <div style={styles.icon}>{tab.icon}</div>
          <div>{tab.label}</div>
        </NavLink>
      ))}
    </div>
  );
}

const styles = {
  bar: {
    position: "fixed",
    bottom: 0,
    left: 0,
    right: 0,
    background: "#111",
    borderTop: "1px solid #333",
    display: "flex",
    justifyContent: "space-around",
    padding: "8px 0",
  },
  item: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    fontSize: "12px",
  },
  icon: {
    fontSize: "20px",
  },
};
