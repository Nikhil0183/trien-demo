import { useParams, useNavigate } from "react-router-dom";

const messages = Array.from({ length: 30 }).map((_, i) => ({
  fromMe: i % 2 === 0,
  text:
    i % 5 === 0
      ? "🎙️ Voice message"
      : i % 3 === 0
      ? "That makes sense. Let’s talk more later."
      : "Hey! How are things going?",
}));

export default function ChatConversation() {
  const { name } = useParams();
  const navigate = useNavigate();

  return (
    <div style={styles.page}>

      {/* HEADER */}
      <div style={styles.header}>
        <span style={styles.back} onClick={() => navigate(-1)}>←</span>
        <b>{decodeURIComponent(name)}</b>
      </div>

      {/* MESSAGES */}
      <div style={styles.messages}>
        {messages.map((m, i) => (
          <div
            key={i}
            style={{
              ...styles.msg,
              alignSelf: m.fromMe ? "flex-end" : "flex-start",
              background: m.fromMe ? "#FFD700" : "#222",
              color: m.fromMe ? "#000" : "#fff",
            }}
          >
            {m.text}
          </div>
        ))}
      </div>

      {/* INPUT */}
      <div style={styles.inputBar}>
        <input placeholder="Type a message…" style={styles.input} />
        <button style={styles.send}>🎙️</button>
      </div>
    </div>
  );
}

const styles = {
  page: { background: "#000", color: "#fff", height: "100vh", display: "flex", flexDirection: "column" },
  header: {
    display: "flex",
    gap: 12,
    alignItems: "center",
    padding: 12,
    borderBottom: "1px solid #222",
  },
  back: { cursor: "pointer" },
  messages: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    gap: 8,
    padding: 12,
    overflowY: "auto",
  },
  msg: {
    maxWidth: "70%",
    padding: 10,
    borderRadius: 14,
    fontSize: 14,
  },
  inputBar: {
    display: "flex",
    gap: 8,
    padding: 10,
    borderTop: "1px solid #222",
  },
  input: {
    flex: 1,
    background: "#111",
    border: "none",
    color: "#fff",
    padding: 10,
    borderRadius: 20,
  },
  send: {
    background: "gold",
    border: "none",
    borderRadius: "50%",
    width: 44,
    height: 44,
  },
};
