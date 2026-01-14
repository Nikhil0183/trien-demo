import { useState } from "react";
import { useNavigate } from "react-router-dom";

/* REAL NAMES */
const names = [
  "Aarav Mehta","Meera Kapoor","Rohan Verma","Isha Malhotra","Kabir Singh",
  "Ananya Rao","Arjun Khanna","Pooja Nair","Siddharth Jain","Neha Bansal",
  "Kunal Oberoi","Ritika Sharma","Aditya Sen","Simran Kaur","Nikhil Arora",
  "Tanya Choudhary","Rahul Iyer","Sanya Gill","Varun Malhotra","Kritika Joshi",
  "Yash Gupta","Alisha Roy","Mohit Aggarwal","Sneha Patil","Dev Malhotra",
  "Aditi Kulkarni","Ravi Shetty","Naina Sood","Karthik Reddy","Ishaan Bose"
];

const stories = names.slice(0, 20).map((name, i) => ({
  name,
  img: `https://picsum.photos/seed/chatstory${i}/400/700`
}));

export default function ChatList() {
  const navigate = useNavigate();

  const [showCamera, setShowCamera] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [showNewChat, setShowNewChat] = useState(false);
  const [showAI, setShowAI] = useState(false);
  const [activeStory, setActiveStory] = useState(null);

  return (
    <div style={{ background: "#000", color: "#fff", minHeight: "100vh" }}>

      {/* TOP BAR */}
      <div style={styles.topBar}>
        <span onClick={() => setShowCamera(true)}>📷</span>
        <b>Chats</b>
        <div style={{ display: "flex", gap: 14 }}>
          <span onClick={() => setShowSearch(true)}>🔍</span>
          <span onClick={() => setShowNewChat(true)}>➕</span>
          <span onClick={() => setShowAI(true)}>🤖</span>
        </div>
      </div>

      {/* STORIES */}
      <div style={styles.stories}>
        {stories.map((s, i) => (
          <div key={i} style={styles.story} onClick={() => setActiveStory(i)}>
            <img
              src={`https://picsum.photos/seed/avatar${i}/100`}
              style={styles.storyImg}
            />
            <small>{s.name.split(" ")[0]}</small>
          </div>
        ))}
      </div>

      {/* CHAT LIST */}
      {names.map((name, i) => (
        <div
          key={i}
          style={styles.chatRow}
          onClick={() => navigate(`/chats/${encodeURIComponent(name)}`)}
        >
          <img
            src={`https://picsum.photos/seed/chat${i}/100`}
            style={styles.avatar}
          />
          <div style={{ flex: 1 }}>
            <b>{name}</b>
            <div style={{ color: "#aaa", fontSize: 13 }}>
              {i % 4 === 0 ? "🎤 Voice message" : "Hey, are you free?"}
            </div>
          </div>
          <small>{i + 1}m</small>
        </div>
      ))}

      {/* CAMERA OVERLAY */}
      {showCamera && (
        <Overlay title="Camera" onClose={() => setShowCamera(false)}>
          📷 Camera preview (filters, snap, video)
        </Overlay>
      )}

      {/* SEARCH OVERLAY */}
      {showSearch && (
        <Overlay title="Search chats" onClose={() => setShowSearch(false)}>
          <input
            placeholder="Search people..."
            style={styles.input}
          />
        </Overlay>
      )}

      {/* NEW CHAT */}
      {showNewChat && (
        <Overlay title="New message" onClose={() => setShowNewChat(false)}>
          Select people to start a chat
        </Overlay>
      )}

      {/* AI VOICE */}
      {showAI && (
        <Overlay title="AI Voice Creator" onClose={() => setShowAI(false)}>
          🎙️ Record → Adjust tone → Send
        </Overlay>
      )}

      {/* STORY VIEWER */}
      {activeStory !== null && (
        <div style={styles.storyViewer} onClick={() => setActiveStory(null)}>
          <img
            src={stories[activeStory].img}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>
      )}

    </div>
  );
}

/* REUSABLE OVERLAY */
function Overlay({ title, children, onClose }) {
  return (
    <div style={styles.overlay}>
      <div style={styles.overlayBox}>
        <b>{title}</b>
        <div style={{ marginTop: 12 }}>{children}</div>
        <button onClick={onClose} style={styles.closeBtn}>Close</button>
      </div>
    </div>
  );
}

/* STYLES */
const styles = {
  topBar: {
    display: "flex",
    justifyContent: "space-between",
    padding: 14,
    borderBottom: "1px solid #222",
    fontSize: 18
  },
  stories: {
    display: "flex",
    gap: 12,
    padding: 12,
    overflowX: "auto",
    borderBottom: "1px solid #222"
  },
  story: { textAlign: "center", fontSize: 11 },
  storyImg: {
    width: 56,
    height: 56,
    borderRadius: "50%",
    border: "2px solid gold"
  },
  chatRow: {
    display: "flex",
    gap: 12,
    padding: 12,
    alignItems: "center",
    borderBottom: "1px solid #111",
    cursor: "pointer"
  },
  avatar: { width: 48, height: 48, borderRadius: "50%" },

  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.9)",
    zIndex: 999
  },
  overlayBox: {
    background: "#111",
    margin: "20% auto",
    padding: 20,
    width: "80%",
    borderRadius: 12,
    textAlign: "center"
  },
  closeBtn: {
    marginTop: 16,
    background: "gold",
    border: "none",
    padding: "6px 14px",
    borderRadius: 8
  },
  input: {
    width: "100%",
    padding: 10,
    borderRadius: 8,
    border: "none"
  },
  storyViewer: {
    position: "fixed",
    inset: 0,
    zIndex: 1000,
    background: "#000"
  }
};
