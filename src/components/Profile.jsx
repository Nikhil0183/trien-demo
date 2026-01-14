import { useState } from "react";
import { useNavigate } from "react-router-dom";

/* PROFILE DATA */
const profiles = {
  private: {
    name: "Nikhil Soni",
    username: "@nikhil.private",
    bio: "MBA | Finance | Building in stealth 🚀",
    followers: 312,
    following: 198,
    posts: 9,
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde",
    postsGrid: Array.from({ length: 9 }).map((_, i) =>
      `https://picsum.photos/seed/private-post-${i}/300`
    )
  },
  public: {
    name: "Nikhil",
    username: "@nikhil",
    bio: "Founder | Creator | Tech x Markets",
    followers: 28400,
    following: 412,
    posts: 36,
    avatar: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39",
    postsGrid: Array.from({ length: 18 }).map((_, i) =>
      `https://picsum.photos/seed/public-post-${i}/300`
    )
  }
};

export default function Profile() {
  const [mode, setMode] = useState("private");
  const navigate = useNavigate();
  const p = profiles[mode];

  return (
    <div style={styles.page}>

      {/* TOP BAR */}
      <div style={styles.topBar}>
        <b>Profile</b>
        <button style={styles.switch} onClick={() =>
          setMode(mode === "private" ? "public" : "private")
        }>
          Switch to {mode === "private" ? "Public" : "Private"}
        </button>
      </div>

      {/* AVATAR + INFO */}
      <div style={styles.header}>
        <img src={p.avatar} style={styles.avatar} />
        <div style={styles.stats}>
          <Stat label="Posts" value={p.posts} />
          <Stat label="Followers" value={p.followers} />
          <Stat label="Following" value={p.following} />
        </div>
      </div>

      <h3>{p.name}</h3>
      <p style={styles.username}>{p.username}</p>
      <p style={styles.bio}>{p.bio}</p>

      {/* AI AVATAR */}
      <div style={styles.aiBox} onClick={() => alert("AI Motion Avatar (demo)")}>
        🤖 AI Motion Avatar • Tap to animate
      </div>

      {/* ACTIONS */}
      <div style={styles.actions}>
        <button style={styles.primary} onClick={() => navigate("/create-post")}>
          ➕ Create Post
        </button>
        <button style={styles.secondary}>Edit Profile</button>
      </div>

      {/* POSTS GRID */}
      <div style={styles.grid}>
        {p.postsGrid.map((img, i) => (
          <img key={i} src={img} style={styles.gridImg} />
        ))}
      </div>

    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div style={{ textAlign: "center" }}>
      <b>{value}</b>
      <div style={{ fontSize: 12, color: "#aaa" }}>{label}</div>
    </div>
  );
}

const styles = {
  page: {
    background: "#000",
    color: "#fff",
    minHeight: "100vh",
    padding: 16,
    paddingBottom: 80
  },
  topBar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12
  },
  switch: {
    background: "gold",
    border: "none",
    padding: "6px 12px",
    borderRadius: 8,
    fontWeight: "bold"
  },
  header: {
    display: "flex",
    alignItems: "center",
    gap: 16,
    marginBottom: 12
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: "50%",
    border: "2px solid gold"
  },
  stats: {
    display: "flex",
    gap: 20
  },
  username: {
    color: "#aaa",
    marginTop: -4
  },
  bio: {
    marginTop: 6,
    marginBottom: 12
  },
  aiBox: {
    background: "#111",
    padding: 12,
    borderRadius: 12,
    marginBottom: 14,
    cursor: "pointer",
    border: "1px dashed gold"
  },
  actions: {
    display: "flex",
    gap: 10,
    marginBottom: 16
  },
  primary: {
    flex: 1,
    background: "gold",
    border: "none",
    padding: 10,
    borderRadius: 10,
    fontWeight: "bold"
  },
  secondary: {
    flex: 1,
    background: "#111",
    border: "1px solid gold",
    color: "gold",
    padding: 10,
    borderRadius: 10
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: 4
  },
  gridImg: {
    width: "100%",
    aspectRatio: "1 / 1",
    objectFit: "cover"
  }
};
