import { useState } from "react";

const notificationsData = [
  // FOLLOW REQUESTS
  { type: "request", user: "Rohan Verma", text: "requested to follow you", time: "2m ago" },
  { type: "request", user: "Simran Kaur", text: "requested to follow you", time: "10m ago" },

  // ENGAGEMENT
  { type: "like", user: "Meera Kapoor", text: "liked your post", time: "15m ago" },
  { type: "comment", user: "Kabir Singh", text: "commented: “This is 🔥”", time: "18m ago" },
  { type: "like", user: "Ananya Rao", text: "liked your reel", time: "22m ago" },
  { type: "comment", user: "Arjun Khanna", text: "commented on your post", time: "30m ago" },

  // FOLLOWS
  { type: "follow", user: "Pooja Nair", text: "started following you", time: "45m ago" },
  { type: "follow", user: "Siddharth Jain", text: "started following you", time: "1h ago" },

  // COMMUNITY
  { type: "community", user: "Startup India", text: "New post: Funding trends 2026", time: "1h ago" },
  { type: "community", user: "AI Builders", text: "New discussion started", time: "2h ago" },
  { type: "community", user: "Design Circle", text: "3 new posts today", time: "3h ago" },

  // SHOP / LOCAL
  { type: "shop", user: "Green Basket", text: "New organic products near you", time: "Today" },
  { type: "shop", user: "Urban Cafe", text: "20% off for nearby users", time: "Today" },

  // SUGGESTIONS
  { type: "suggestion", user: "Kunal Oberoi", text: "People you may know", time: "Today" },
  { type: "suggestion", user: "Founders Hub", text: "Community you may like", time: "Today" },

  // SYSTEM / ACTIVITY
  { type: "system", user: "Trien", text: "Your post reached 1,200 views", time: "Yesterday" },
  { type: "system", user: "Trien", text: "New features added to chat", time: "Yesterday" },
  { type: "system", user: "Trien", text: "Complete your profile for more reach", time: "2 days ago" },

  // OLDER ACTIVITY
  { type: "like", user: "Rahul Iyer", text: "liked your photo", time: "2 days ago" },
  { type: "comment", user: "Sanya Gill", text: "commented: “Love this!”", time: "3 days ago" },
  { type: "follow", user: "Varun Malhotra", text: "started following you", time: "3 days ago" },
];

export default function Notifications() {
  const [requests, setRequests] = useState(
    notificationsData.filter(n => n.type === "request")
  );

  return (
    <div style={{ background: "#000", color: "#fff", minHeight: "100vh" }}>

      {/* TOP BAR */}
      <div style={styles.topBar}>
        <b>Activity</b>
      </div>

      {/* FOLLOW REQUESTS */}
      {requests.length > 0 && (
        <div style={styles.section}>
          <h4>Follow Requests</h4>
          {requests.map((n, i) => (
            <div key={i} style={styles.row}>
              <Avatar seed={n.user} />
              <div style={{ flex: 1 }}>
                <b>{n.user}</b> {n.text}
                <div style={styles.time}>{n.time}</div>
              </div>
              <button style={styles.accept}>Accept</button>
              <button style={styles.ignore}>Ignore</button>
            </div>
          ))}
        </div>
      )}

      {/* RECENT ACTIVITY */}
      <div style={styles.section}>
        <h4>Recent</h4>
        {notificationsData
          .filter(n => n.type !== "request")
          .map((n, i) => (
            <div key={i} style={styles.row}>
              <Avatar seed={n.user} />
              <div style={{ flex: 1 }}>
                <b>{n.user}</b> {n.text}
                <div style={styles.time}>{n.time}</div>
              </div>

              {n.type === "follow" && (
                <button style={styles.follow}>Follow back</button>
              )}
              {n.type === "suggestion" && (
                <button style={styles.follow}>View</button>
              )}
              {n.type === "community" && (
                <button style={styles.follow}>Open</button>
              )}
            </div>
          ))}
      </div>

    </div>
  );
}

/* AVATAR */
function Avatar({ seed }) {
  return (
    <img
      src={`https://picsum.photos/seed/${seed}/60`}
      style={{ width: 44, height: 44, borderRadius: "50%" }}
    />
  );
}

/* STYLES */
const styles = {
  topBar: {
    padding: 14,
    borderBottom: "1px solid #222",
    fontSize: 18,
  },
  section: {
    padding: 14,
    borderBottom: "1px solid #111",
  },
  row: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    padding: "10px 0",
  },
  time: {
    fontSize: 12,
    color: "#aaa",
  },
  accept: {
    background: "gold",
    border: "none",
    padding: "6px 10px",
    borderRadius: 8,
  },
  ignore: {
    background: "#222",
    color: "#aaa",
    border: "none",
    padding: "6px 10px",
    borderRadius: 8,
  },
  follow: {
    background: "#111",
    border: "1px solid gold",
    color: "gold",
    padding: "6px 10px",
    borderRadius: 8,
  },
};
