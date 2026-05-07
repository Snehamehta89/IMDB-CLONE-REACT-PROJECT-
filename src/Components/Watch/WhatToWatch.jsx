import { useState } from "react";
import { Link } from "react-router-dom";

const collections = [
  {
    id: 1,
    title: "Weekend Picks",
    desc: "Best new releases to watch this weekend",
    icon: "🎬",
    count: 12,
  },
  {
    id: 2,
    title: "Top Rated This Month",
    desc: "Highest rated titles from the past 30 days",
    icon: "⭐",
    count: 10,
  },
  {
    id: 3,
    title: "Critically Acclaimed",
    desc: "Movies and shows loved by critics",
    icon: "🏆",
    count: 15,
  },
  {
    id: 4,
    title: "Hidden Gems",
    desc: "Underrated titles you might have missed",
    icon: "💎",
    count: 8,
  },
];

const recommendations = [
  { title: "The Shawshank Redemption", type: "Movie", rating: 9.3, img: "https://m.media-amazon.com/images/M/MV5BMDFkYTc0MGEtZmNhMC00ZDIzLWFmNTEtODM1ZmRlYWMwMWFmXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_FMjpg_UX1000_.jpg", reason: "Because you liked crime dramas" },
  { title: "Breaking Bad", type: "TV Series", rating: 9.5, img: "https://m.media-amazon.com/images/M/MV5BYmQ4YWMxYjUtNjZmYi00MDdmLWJjOTUtYjc5MDQ2ZTY1OWQwXkEyXkFqcGdeQXVyMTMzNDExODE5._V1_FMjpg_UX1000_.jpg", reason: "Most watched drama this week" },
  { title: "The Last of Us", type: "TV Series", rating: 8.7, img: "https://m.media-amazon.com/images/M/MV5BZGUzYTI3M2EtZmM0Yy00NGUyLWI4ODEtN2Q3ZGJlYzhhZjU3XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg", reason: "Trending right now" },
  { title: "Inception", type: "Movie", rating: 8.8, img: "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_FMjpg_UX1000_.jpg", reason: "Sci-Fi fans' top pick" },
  { title: "Parasite", type: "Movie", rating: 8.5, img: "https://m.media-amazon.com/images/M/MV5BYWZjMjk3ZTItODQ2ZC00NTY0LWE2ZTgtOTY3ZGJhZTQyMzI3XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg", reason: "Award-winning thriller" },
];

const platforms = [
  { name: "Netflix", logo: "N", color: "#E50914", available: 180 },
  { name: "Prime Video", logo: "P", color: "#00A8E1", available: 150 },
  { name: "Disney+", logo: "D+", color: "#0072D2", available: 120 },
  { name: "HBO Max", logo: "H", color: "#8B1A8E", available: 95 },
  { name: "Apple TV+", logo: "A", color: "#555", available: 75 },
  { name: "Hulu", logo: "H", color: "#1CE783", available: 88 },
];

function WhatToWatch() {
  const [activeFilter, setActiveFilter] = useState("All");
  const filters = ["All", "Movies", "TV Shows", "Documentaries", "New Releases"];

  return (
    <div style={{ backgroundColor: "rgb(29, 28, 28)", minHeight: "100vh", color: "white" }}>
      <div className="container py-5">
        {/* Header */}
        <div className="mb-5">
          <h6 className="text-secondary">IMDb Watch Guide</h6>
          <div className="d-flex align-items-center gap-3 mb-2">
            <div className="line" />
            <h2 className="mb-0">What to Watch</h2>
          </div>
          <p className="text-secondary">Personalized recommendations based on what's trending and top-rated.</p>
        </div>

        {/* Filter Tabs */}
        <div className="d-flex gap-2 mb-5 flex-wrap">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className="btn btn-sm rounded-pill"
              style={{
                backgroundColor: activeFilter === f ? "rgb(234, 199, 3)" : "#1a1a1a",
                color: activeFilter === f ? "black" : "white",
                border: "1px solid " + (activeFilter === f ? "rgb(234, 199, 3)" : "#444"),
                fontWeight: activeFilter === f ? "bold" : "normal",
              }}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Curated Collections */}
        <div className="mb-5">
          <div className="d-flex align-items-center gap-3 mb-4">
            <div className="line" />
            <h3 className="mb-0">Curated Collections</h3>
          </div>
          <div className="row g-3">
            {collections.map((col) => (
              <div className="col-md-6 col-lg-3" key={col.id}>
                <div
                  className="p-4 h-100 rounded"
                  style={{ backgroundColor: "#1a1a1a", border: "1px solid #333", cursor: "pointer", transition: "border-color 0.2s" }}
                  onMouseEnter={(e) => (e.currentTarget.style.borderColor = "rgb(234, 199, 3)")}
                  onMouseLeave={(e) => (e.currentTarget.style.borderColor = "#333")}
                >
                  <div style={{ fontSize: "2rem" }}>{col.icon}</div>
                  <h5 className="mt-2 mb-1">{col.title}</h5>
                  <p className="text-secondary small mb-2">{col.desc}</p>
                  <span className="badge" style={{ backgroundColor: "#2a2a2a", color: "#aaa" }}>{col.count} titles</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recommendations */}
        <div className="mb-5">
          <div className="d-flex align-items-center gap-3 mb-4">
            <div className="line" />
            <h3 className="mb-0">Recommended For You</h3>
          </div>
          <div className="row g-3">
            {recommendations.map((item) => (
              <div className="col-md-4 col-lg-2dot4" key={item.title} style={{ flex: "0 0 20%", maxWidth: "20%" }}>
                <div className="rounded overflow-hidden h-100" style={{ backgroundColor: "#1a1a1a", border: "1px solid #333" }}>
                  <div className="position-relative">
                    <img src={item.img} alt={item.title} className="w-100" style={{ height: "200px", objectFit: "cover" }} />
                    <span className="badge position-absolute top-0 start-0 m-2" style={{ backgroundColor: "rgba(0,0,0,0.7)", border: "1px solid #555" }}>
                      {item.type}
                    </span>
                  </div>
                  <div className="p-2">
                    <h6 className="mb-1 small">{item.title}</h6>
                    <div className="d-flex align-items-center gap-1 mb-1">
                      <i className="bi bi-star-fill small" style={{ color: "rgb(234, 199, 3)" }} />
                      <small className="fw-bold">{item.rating}</small>
                    </div>
                    <p className="text-secondary" style={{ fontSize: "0.7rem" }}>{item.reason}</p>
                    <button className="btn btn-sm w-100 mt-1" style={{ backgroundColor: "rgb(234, 199, 3)", color: "black", fontSize: "0.75rem" }}>
                      <i className="bi bi-bookmark-plus" /> Watchlist
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Streaming Platforms */}
        <div>
          <div className="d-flex align-items-center gap-3 mb-4">
            <div className="line" />
            <h3 className="mb-0">Browse by Platform</h3>
          </div>
          <div className="row g-3">
            {platforms.map((p) => (
              <div className="col-md-4 col-lg-2" key={p.name}>
                <div
                  className="p-3 rounded text-center"
                  style={{ backgroundColor: "#1a1a1a", border: `1px solid ${p.color}`, cursor: "pointer" }}
                >
                  <div style={{ fontSize: "2rem", color: p.color, fontWeight: "900" }}>{p.logo}</div>
                  <div className="fw-bold mt-1">{p.name}</div>
                  <small className="text-secondary">{p.available} titles</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export { WhatToWatch };
