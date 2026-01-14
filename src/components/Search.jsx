import { useState } from "react";

/* DATA */
const trendingTopics = [
  "#StartupIndia",
  "#AIRevolution",
  "#ContentCreators",
  "#LocalBusinesses",
  "#TechNews",
  "#DesignThinking",
  "#Funding2026",
  "#RemoteWork",
];

const suggestedPeople = [
  "Aarav Mehta",
  "Meera Kapoor",
  "Kabir Singh",
  "Ananya Rao",
  "Ritika Sharma",
  "Kunal Oberoi",
];

const trendingPosts = Array.from({ length: 12 }).map((_, i) => ({
  img: `https://picsum.photos/seed/search-post-${i}/300/300`,
}));

export default function Search() {
  const [query, setQuery] = useState("");
  const [recentSearches, setRecentSearches] = useState([]);

  const handleSearch = (value) => {
    setQuery(value);
    if (value && !recentSearches.includes(value)) {
      setRecentSearches([value, ...recentSearches.slice(0, 4)]);
    }
  };

  return (
    <div style={{ background: "#000", color: "#fff", minHeight: "100vh" }}>

      {/* SEARCH BAR */}
      <div style={styles.searchBar}>
        🔍
        <input
          placeholder="Search people, topics, communities"
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          style={styles.input}
        />
      </div>

      {/* RECENT SEARCHES */}
      {recentSearches.length > 0 && (
        <div style={styles.section}>
          <h4>Recent Searches</h4>
          {recentSearches.map((r, i) => (
            <div key={i} style={styles.row}>⏱ {r}</div>
          ))}
        </div>
      )}

      {/* TRENDING TOPICS */}
      <div style={styles.section}>
        <h4>Trending</h4>
        {trendingTopics.map((t, i) => (
          <div key={i} style={styles.row}>
            🔥 {t}
          </div>
        ))}
      </div>

      {/* SUGGESTED PEOPLE */}
      <div style={styles.section}>
        <h4>People you may know</h4>
        {suggestedPeople.map((p, i) => (
          <div key={i} style={styles.personRow}>
            <img
              src={`https://picsum.photos/seed/person-${i}/60`}
              style={styles.avatar}
            />
            <span>{p}</span>
            <button style={styles.follow}>Follow</button>
          </div>
        ))}
      </div>

      {/* TRENDING POSTS GRID */}
      <div style={styles.section}>
        <h4>Trending Posts</h4>
        <div style={styles.grid}>
          {trendingPosts.map((p, i) => (
            <img
              key={i}
              src={p.img}
              style={styles.gridImg}
              onClick={() => alert("Post preview (demo)")}
            />
          ))}
        </div>
      </div>

    </div>
  );
}

/* STYLES */
const styles = {
  searchBar: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    padding: 12,
    borderBottom: "1px solid #222",
  },
  input: {
    flex: 1,
    background: "#111",
    border: "none",
    color: "#fff",
    padding: 10,
    borderRadius: 10,
  },
  section: {
    padding: 14,
    borderBottom: "1px solid #111",
  },
  row: {
    padding: "8px 0",
    color: "#ddd",
    cursor: "pointer",
  },
  personRow: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    padding: "8px 0",
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: "50%",
  },
  follow: {
    marginLeft: "auto",
    background: "#111",
    border: "1px solid gold",
    color: "gold",
    padding: "6px 12px",
    borderRadius: 10,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: 4,
  },
  gridImg: {
    width: "100%",
    aspectRatio: "1 / 1",
    objectFit: "cover",
    cursor: "pointer",
  },
};
