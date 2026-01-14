import { useNavigate } from "react-router-dom";

const communities = [
  {
    id: "startup",
    name: "Startup India",
    members: "48.2K members",
    description: "Ideas, funding, growth & founders"
  },
  {
    id: "ai",
    name: "AI Builders",
    members: "32.7K members",
    description: "AI, ML, automation & tools"
  },
  {
    id: "design",
    name: "Design Circle",
    members: "21.4K members",
    description: "UI/UX, branding & creativity"
  },
  {
    id: "creators",
    name: "Content Creators",
    members: "54.9K members",
    description: "Reels, YouTube, growth hacks"
  },
  {
    id: "finance",
    name: "Finance & Markets",
    members: "29.1K members",
    description: "Stocks, crypto & investing"
  }
];

export default function CommunityList() {
  const navigate = useNavigate();

  return (
    <div style={styles.page}>
      <h2>Communities</h2>

      {communities.map((c) => (
        <div
          key={c.id}
          style={styles.card}
          onClick={() => navigate(`/community/${c.id}`)}
        >
          <div>
            <h3>{c.name}</h3>
            <p style={styles.desc}>{c.description}</p>
            <small>{c.members}</small>
          </div>
          <button style={styles.join}>Open</button>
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
  card: {
    background: "#111",
    padding: 14,
    borderRadius: 12,
    marginBottom: 14,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    cursor: "pointer"
  },
  desc: {
    color: "#aaa",
    fontSize: 13
  },
  join: {
    background: "gold",
    border: "none",
    padding: "6px 12px",
    borderRadius: 10,
    fontWeight: "bold"
  }
};
