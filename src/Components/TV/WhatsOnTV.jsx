import { useState } from "react";
import { Link } from "react-router-dom";

const streamingShows = [
  {
    id: 1,
    title: "The Last of Us",
    year: 2023,
    seasons: 2,
    rating: 8.7,
    votes: "450K",
    genre: "Drama, Horror",
    platform: "HBO Max",
    platformColor: "#8B1A8E",
    img: "https://m.media-amazon.com/images/M/MV5BZGUzYTI3M2EtZmM0Yy00NGUyLWI4ODEtN2Q3ZGJlYzhhZjU3XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    desc: "After a global pandemic destroys civilization, a hardened survivor takes charge of a 14-year-old girl.",
  },
  {
    id: 2,
    title: "Succession",
    year: 2018,
    seasons: 4,
    rating: 8.8,
    votes: "480K",
    genre: "Drama",
    platform: "HBO Max",
    platformColor: "#8B1A8E",
    img: "https://m.media-amazon.com/images/M/MV5BMTkyODQzMDUtMTc5MC00ZmFmLWI1ZmItNzM4ZjgwOTRiNjA2XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    desc: "The Roy family navigates power, loyalty, and betrayal in the world of global media.",
  },
  {
    id: 3,
    title: "Stranger Things",
    year: 2016,
    seasons: 5,
    rating: 8.7,
    votes: "1.2M",
    genre: "Drama, Fantasy, Horror",
    platform: "Netflix",
    platformColor: "#E50914",
    img: "https://m.media-amazon.com/images/M/MV5BMDZkYmVhNjMtNWU4MC00MDQxLWE3MjYtZGMzZWI1ZjhlOWJmXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    desc: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments.",
  },
  {
    id: 4,
    title: "The Bear",
    year: 2022,
    seasons: 3,
    rating: 8.7,
    votes: "210K",
    genre: "Comedy, Drama",
    platform: "Hulu",
    platformColor: "#1CE783",
    img: "https://m.media-amazon.com/images/M/MV5BODhjYjQ0NTMtNjI5ZC00ZTYxLWI1YjMtMzk3YTc5YWQxMzQ3XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    desc: "A young chef returns home to run his family's sandwich shop after a tragedy.",
  },
  {
    id: 5,
    title: "House of the Dragon",
    year: 2022,
    seasons: 2,
    rating: 8.4,
    votes: "380K",
    genre: "Action, Drama, Fantasy",
    platform: "HBO Max",
    platformColor: "#8B1A8E",
    img: "https://m.media-amazon.com/images/M/MV5BZjZiNTBjMDUtMWYwYy00ZmFlLWFhNjUtMjEwNzg0YjQxYjQ4XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    desc: "An internal succession war within House Targaryen at the height of its power.",
  },
  {
    id: 6,
    title: "Wednesday",
    year: 2022,
    seasons: 2,
    rating: 8.1,
    votes: "340K",
    genre: "Comedy, Crime, Fantasy",
    platform: "Netflix",
    platformColor: "#E50914",
    img: "https://m.media-amazon.com/images/M/MV5BODZkMTBiNTYtYzQ1ZS00NDgyLWIwYzgtM2I5NTQwMDExMDQ0XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    desc: "Wednesday Addams navigates her years as a student at Nevermore Academy.",
  },
];

const topNetworks = [
  { name: "Netflix", color: "#E50914", shows: 42 },
  { name: "HBO Max", color: "#8B1A8E", shows: 38 },
  { name: "Disney+", color: "#0072D2", shows: 31 },
  { name: "Prime Video", color: "#00A8E1", shows: 29 },
  { name: "Apple TV+", color: "#555555", shows: 22 },
  { name: "Hulu", color: "#1CE783", shows: 25 },
];

function WhatsOnTV() {
  const [activeTab, setActiveTab] = useState("streaming");
  const [watchlist, setWatchlist] = useState([]);

  const toggleWatchlist = (id) => {
    setWatchlist((prev) =>
      prev.includes(id) ? prev.filter((w) => w !== id) : [...prev, id]
    );
  };

  return (
    <div style={{ backgroundColor: "rgb(29, 28, 28)", minHeight: "100vh", color: "white" }}>
      <div className="container py-5">
        {/* Header */}
        <div className="mb-4">
          <h6 className="text-secondary">IMDb Charts</h6>
          <div className="d-flex align-items-center gap-3 mb-2">
            <div className="line" />
            <h2 className="mb-0">What's on TV &amp; Streaming</h2>
          </div>
          <p className="text-secondary">
            Explore what's trending on TV and popular streaming platforms right now.
          </p>
        </div>

        {/* Tabs */}
        <div className="d-flex gap-2 mb-4 flex-wrap">
          {["streaming", "network", "cable"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="btn btn-sm rounded-pill"
              style={{
                backgroundColor: activeTab === tab ? "rgb(234, 199, 3)" : "transparent",
                color: activeTab === tab ? "black" : "white",
                border: "1px solid rgb(234, 199, 3)",
                fontWeight: activeTab === tab ? "bold" : "normal",
                transition: "all 0.2s",
              }}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        <div className="row">
          {/* Left — Show List */}
          <div className="col-lg-8">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <span className="text-secondary">{streamingShows.length} titles</span>
              <div className="d-flex align-items-center gap-2">
                <label className="text-secondary small mb-0">Sort by:</label>
                <select
                  className="form-select form-select-sm"
                  style={{ backgroundColor: "#2a2a2a", color: "white", border: "1px solid #444", width: "auto" }}
                >
                  <option>Popularity</option>
                  <option>IMDb Rating</option>
                  <option>Alphabetical</option>
                </select>
              </div>
            </div>

            {streamingShows.map((show, idx) => (
              <div
                key={show.id}
                className="d-flex align-items-start gap-3 py-3"
                style={{ borderBottom: "1px solid #333" }}
              >
                {/* Rank */}
                <span
                  className="text-secondary fw-bold"
                  style={{ minWidth: "28px", marginTop: "4px", fontSize: "0.95rem" }}
                >
                  {idx + 1}
                </span>

                {/* Poster */}
                <img
                  src={show.img}
                  alt={show.title}
                  style={{ width: "70px", height: "100px", objectFit: "cover", borderRadius: "4px", flexShrink: 0 }}
                />

                {/* Info */}
                <div className="flex-grow-1">
                  <div className="d-flex align-items-start justify-content-between">
                    <div>
                      <h5 className="mb-1" style={{ cursor: "pointer", color: "white" }}>
                        {show.title}
                      </h5>
                      <small className="text-secondary">
                        {show.year} &bull; {show.seasons} Seasons &bull; {show.genre}
                      </small>
                    </div>
                    <span
                      className="badge ms-3"
                      style={{ backgroundColor: show.platformColor, fontSize: "0.7rem", flexShrink: 0 }}
                    >
                      {show.platform}
                    </span>
                  </div>
                  <p className="text-secondary small mt-2 mb-2" style={{ lineHeight: 1.4 }}>
                    {show.desc}
                  </p>
                  <div className="d-flex align-items-center gap-3">
                    <span>
                      <i className="bi bi-star-fill" style={{ color: "rgb(234, 199, 3)" }} />{" "}
                      <strong>{show.rating}</strong>{" "}
                      <small className="text-secondary">({show.votes})</small>
                    </span>
                    <button className="btn btn-sm p-0 text-primary">
                      <i className="bi bi-star" /> Rate
                    </button>
                    <button
                      className="btn btn-sm p-0"
                      style={{ color: watchlist.includes(show.id) ? "rgb(234, 199, 3)" : "#888" }}
                      onClick={() => toggleWatchlist(show.id)}
                    >
                      <i className={`bi bi-bookmark${watchlist.includes(show.id) ? "-fill" : "-plus"}`} />
                      {watchlist.includes(show.id) ? " In Watchlist" : " Watchlist"}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right — Sidebar */}
          <div className="col-lg-4 mt-4 mt-lg-0">
            <div
              className="p-3 mb-4"
              style={{ backgroundColor: "#1a1a1a", borderRadius: "8px", border: "1px solid #333" }}
            >
              <h5 className="mb-3">
                <div className="line d-inline-block me-2" style={{ height: "20px", width: "4px" }} />
                Top Networks & Platforms
              </h5>
              {topNetworks.map((n) => (
                <div
                  key={n.name}
                  className="d-flex justify-content-between align-items-center py-2"
                  style={{ borderBottom: "1px solid #2a2a2a", cursor: "pointer" }}
                >
                  <span style={{ color: n.color, fontWeight: "600" }}>{n.name}</span>
                  <span className="text-secondary small">{n.shows} shows</span>
                </div>
              ))}
            </div>

            <div
              className="p-3"
              style={{ backgroundColor: "#1a1a1a", borderRadius: "8px", border: "1px solid #333" }}
            >
              <h5 className="mb-3">More to Explore</h5>
              {[
                { label: "Top 250 TV Shows", path: "/tv/Top250TVShows", desc: "Best rated by IMDb users" },
                { label: "Most Popular TV Shows", path: "/tv/MostPopularTVShows", desc: "As determined by IMDb users" },
                { label: "Browse by Genre", path: "/tv/BrowseTVShowsByGenre", desc: "Find shows by category" },
                { label: "TV News", path: "/tv/TVNews", desc: "Latest from the TV world" },
              ].map((item) => (
                <div key={item.label} className="mb-3">
                  <Link to={item.path} style={{ color: "rgb(234, 199, 3)", fontWeight: "500" }}>
                    {item.label} <i className="bi bi-caret-right-fill" />
                  </Link>
                  <p className="text-secondary small mb-0">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export { WhatsOnTV };
