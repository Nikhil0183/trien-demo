import { useState } from "react";
import { useNavigate } from "react-router-dom";

/* ---------------- REAL NAMES ---------------- */
const names = [
  "Aarav Mehta","Meera Kapoor","Rohan Verma","Isha Malhotra","Kabir Singh",
  "Ananya Rao","Arjun Khanna","Pooja Nair","Siddharth Jain","Neha Bansal",
  "Kunal Oberoi","Ritika Sharma","Aditya Sen","Simran Kaur","Nikhil Arora",
  "Tanya Choudhary","Rahul Iyer","Sanya Gill","Varun Malhotra","Kritika Joshi"
];

/* ---------------- STORIES ---------------- */
const stories = names.map((name, i) => ({
  name,
  avatar: `https://picsum.photos/seed/story-${i}/120/120`,
  full: `https://picsum.photos/seed/story-full-${i}/500/800`,
}));

/* ---------------- POSTS ---------------- */
const posts = names.map((name, i) => ({
  user: name,
  avatar: `https://picsum.photos/seed/avatar-${i}/100/100`,
  image: `https://picsum.photos/seed/post-${i}/900/700`,
  caption: `A moment from ${name}`,
  followed: i % 3 === 0,
}));

/* ---------------- SAFE VIDEO SOURCES ---------------- */
const SAFE_VIDEOS = [
  "https://www.w3schools.com/html/mov_bbb.mp4",
  "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  "https://www.w3schools.com/html/movie.mp4",
  "https://media.w3.org/2010/05/sintel/trailer.mp4",
];

/* ---------------- SHORTS ---------------- */
const shortVideos = Array.from({ length: 20 }).map((_, i) => ({
  user: names[i],
  avatar: `https://picsum.photos/seed/short-avatar-${i}/100/100`,
  video: `${SAFE_VIDEOS[i % SAFE_VIDEOS.length]}#t=${i * 2}`,
}));

/* ---------------- LONG VIDEOS ---------------- */
const longVideos = Array.from({ length: 20 }).map((_, i) => ({
  title: `Life & Creativity • Episode ${i + 1}`,
  user: names[i],
  video: `${SAFE_VIDEOS[(i + 1) % SAFE_VIDEOS.length]}#t=${i * 3}`,
}));

export default function HomeFeed() {
  const [feedType, setFeedType] = useState("feed");
  const [activeStory, setActiveStory] = useState(null);
  const navigate = useNavigate();

  return (
    <div style={{ background: "#000", color: "#fff", paddingBottom: 90 }}>

      {/* TOP BAR */}
      <div style={styles.topBar}>
        <b>TRIEN</b>
        <div style={styles.topIcons}>
          <span style={styles.icon} onClick={() => navigate("/chats")}>💬</span>
          <span style={styles.icon} onClick={() => navigate("/notifications")}>🔔</span>
        </div>
      </div>

      {/* STORIES */}
      <div style={styles.stories}>
        {stories.map((s, i) => (
          <div key={i} style={styles.story} onClick={() => setActiveStory(i)}>
            <div style={styles.storyRing}>
              <img src={s.avatar} style={styles.storyImg} />
            </div>
            <small>{s.name.split(" ")[0]}</small>
          </div>
        ))}
      </div>

      {/* STORY VIEWER */}
      {activeStory !== null && (
        <div style={styles.storyViewer}>
          <img src={stories[activeStory].full} style={styles.storyViewImg} />
          <button style={styles.closeBtn} onClick={() => setActiveStory(null)}>
            ✕
          </button>
        </div>
      )}

      {/* FEED TYPE TOGGLE */}
      <div style={styles.toggle}>
        {["feed","shorts","long"].map(t => (
          <button
            key={t}
            onClick={() => setFeedType(t)}
            style={{
              ...styles.toggleBtn,
              color: feedType === t ? "gold" : "#aaa",
              borderBottom: feedType === t ? "2px solid gold" : "none"
            }}
          >
            {t === "feed" ? "Feed" : t === "shorts" ? "Shorts" : "Long Videos"}
          </button>
        ))}
      </div>

      {/* FEED */}
      {feedType === "feed" && posts.map((p, i) => (
        <div key={i} style={styles.post}>
          <div style={styles.postHeader}>
            <div style={styles.userRow}>
              <img src={p.avatar} style={styles.avatar} />
              <b>{p.user}</b>
            </div>
            {!p.followed && <button style={styles.follow}>Follow</button>}
          </div>
          <img src={p.image} style={{ width: "100%" }} />
          <div style={styles.actions}>❤️ 💬 ↗️</div>
          <p style={{ padding: "0 12px 12px" }}>{p.caption}</p>
        </div>
      ))}

      {/* SHORTS */}
      {feedType === "shorts" && shortVideos.map((v, i) => (
        <div key={i} style={styles.short}>
          <video src={v.video} controls muted loop style={styles.shortVideo} />
          <div style={styles.shortOverlay}>
            <img src={v.avatar} style={styles.avatar} />
            {v.user}
          </div>
        </div>
      ))}

      {/* LONG VIDEOS */}
      {feedType === "long" && longVideos.map((v, i) => (
        <div key={i} style={styles.long}>
          <video src={v.video} controls style={{ width: "100%" }} />
          <h4>{v.title}</h4>
          <small>{v.user}</small>
        </div>
      ))}

    </div>
  );
}

/* ---------------- STYLES ---------------- */
const styles = {
  topBar: {
    display: "flex",
    justifyContent: "space-between",
    padding: 12,
    alignItems: "center",
  },
  topIcons: { display: "flex", gap: 14 },
  icon: { fontSize: 18, cursor: "pointer" },

  stories: { display: "flex", gap: 12, padding: 10, overflowX: "auto" },
  story: { textAlign: "center", fontSize: 12, cursor: "pointer" },
  storyRing: { border: "2px solid gold", borderRadius: "50%", padding: 2 },
  storyImg: { width: 56, height: 56, borderRadius: "50%" },

  storyViewer: { position: "fixed", inset: 0, background: "#000", zIndex: 999 },
  storyViewImg: { width: "100%", height: "100%", objectFit: "cover" },
  closeBtn: { position: "absolute", top: 20, right: 20 },

  toggle: { display: "flex", justifyContent: "space-around", borderBottom: "1px solid #222" },
  toggleBtn: { background: "none", border: "none", padding: 10 },

  post: { borderBottom: "1px solid #222", marginBottom: 16 },
  postHeader: { display: "flex", justifyContent: "space-between", padding: 12 },
  userRow: { display: "flex", gap: 8, alignItems: "center" },
  avatar: { width: 32, height: 32, borderRadius: "50%" },
  follow: { border: "1px solid gold", color: "gold", background: "transparent", padding: "4px 10px", borderRadius: 12 },
  actions: { padding: "8px 12px", fontSize: 18 },

  short: { height: "80vh", margin: 12, position: "relative" },
  shortVideo: { width: "100%", height: "100%", objectFit: "cover" },
  shortOverlay: { position: "absolute", bottom: 20, left: 20, display: "flex", gap: 8 },

  long: { padding: 16, borderBottom: "1px solid #222" },
};
