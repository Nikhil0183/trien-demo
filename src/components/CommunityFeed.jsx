import { useParams } from "react-router-dom";
import { useState } from "react";

const initialPosts = [
  {
    id: 1,
    author: "Aarav Mehta",
    text: "What’s the biggest mistake first-time founders make?",
    likes: 24
  },
  {
    id: 2,
    author: "Meera Kapoor",
    text: "AI tools that actually save time in startups?",
    likes: 41
  },
  {
    id: 3,
    author: "Rohan Verma",
    text: "Fundraising in India feels harder in 2026. Thoughts?",
    likes: 19
  }
];

export default function CommunityFeed() {
  const { id } = useParams();
  const [posts, setPosts] = useState(initialPosts);
  const [text, setText] = useState("");

  const addPost = () => {
    if (!text) return;
    setPosts([
      {
        id: Date.now(),
        author: "You",
        text,
        likes: 0
      },
      ...posts
    ]);
    setText("");
  };

  return (
    <div style={styles.page}>

      {/* HEADER */}
      <div style={styles.header}>
        <h3>Community • {id}</h3>
      </div>

      {/* CREATE POST */}
      <div style={styles.create}>
        <textarea
          placeholder="Share your idea or question..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          style={styles.input}
        />
        <div style={styles.actions}>
          <button style={styles.voice} onClick={() => alert("AI voice post (demo)")}>
            🎙️ Voice
          </button>
          <button style={styles.post} onClick={addPost}>
            Post
          </button>
        </div>
      </div>

      {/* POSTS */}
      {posts.map((p) => (
        <div key={p.id} style={styles.post}>
          <b>{p.author}</b>
          <p>{p.text}</p>
          <div style={styles.meta}>
            ❤️ {p.likes} · 💬 Reply
          </div>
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
    paddingBottom: 80
  },
  header: {
    borderBottom: "1px solid #222",
    paddingBottom: 10,
    marginBottom: 12
  },
  create: {
    background: "#111",
    padding: 12,
    borderRadius: 12,
    marginBottom: 16
  },
  input: {
    width: "100%",
    minHeight: 80,
    background: "#000",
    color: "#fff",
    border: "1px solid #222",
    borderRadius: 8,
    padding: 8
  },
  actions: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: 8
  },
  voice: {
    background: "#222",
    color: "#fff",
    border: "none",
    padding: "6px 12px",
    borderRadius: 10
  },
  post: {
    background: "gold",
    border: "none",
    padding: "6px 16px",
    borderRadius: 10,
    fontWeight: "bold"
  },
  post: {
    background: "#111",
    padding: 14,
    borderRadius: 12,
    marginBottom: 12
  },
  meta: {
    color: "#aaa",
    fontSize: 13,
    marginTop: 6
  }
};
