import { useNavigate } from "react-router-dom";

export default function CreatePost() {
  const navigate = useNavigate();

  return (
    <div style={styles.page}>
      <h2>Create Post</h2>

      <div style={styles.options}>
        <button onClick={() => alert("Open camera (demo)")}>
          📷 Camera
        </button>
        <button onClick={() => alert("Upload from device (demo)")}>
          🖼️ Upload
        </button>
      </div>

      <textarea
        placeholder="Write a caption..."
        style={styles.input}
      />

      <button style={styles.post} onClick={() => navigate(-1)}>
        Post
      </button>
    </div>
  );
}

const styles = {
  page: {
    background: "#000",
    color: "#fff",
    minHeight: "100vh",
    padding: 16
  },
  options: {
    display: "flex",
    gap: 12,
    marginBottom: 12
  },
  input: {
    width: "100%",
    minHeight: 100,
    background: "#111",
    border: "1px solid #222",
    color: "#fff",
    padding: 10,
    borderRadius: 10,
    marginBottom: 12
  },
  post: {
    width: "100%",
    background: "gold",
    border: "none",
    padding: 12,
    borderRadius: 12,
    fontWeight: "bold"
  }
};
