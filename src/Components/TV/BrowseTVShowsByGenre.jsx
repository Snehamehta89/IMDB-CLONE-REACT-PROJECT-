import { useState } from "react";
import { Link } from "react-router-dom";

const genres = [
  { name: "Action", icon: "💥", count: 234, color: "#e74c3c" },
  { name: "Adventure", icon: "🗺️", count: 189, color: "#e67e22" },
  { name: "Animation", icon: "🎨", count: 312, color: "#9b59b6" },
  { name: "Comedy", icon: "😂", count: 456, color: "#f39c12" },
  { name: "Crime", icon: "🔫", count: 198, color: "#2c3e50" },
  { name: "Documentary", icon: "📽️", count: 167, color: "#16a085" },
  { name: "Drama", icon: "🎭", count: 621, color: "#2980b9" },
  { name: "Fantasy", icon: "🧙", count: 143, color: "#8e44ad" },
  { name: "Horror", icon: "👻", count: 211, color: "#c0392b" },
  { name: "Mystery", icon: "🔍", count: 178, color: "#34495e" },
  { name: "Reality", icon: "📺", count: 289, color: "#27ae60" },
  { name: "Romance", icon: "❤️", count: 154, color: "#e91e63" },
  { name: "Sci-Fi", icon: "🚀", count: 196, color: "#00bcd4" },
  { name: "Thriller", icon: "😱", count: 203, color: "#795548" },
  { name: "Western", icon: "🤠", count: 87, color: "#a0522d" },
  { name: "Sport", icon: "⚽", count: 95, color: "#4caf50" },
];

const featuredByGenre = {
  Drama: [
    { title: "Breaking Bad", rating: 9.5, img: "https://m.media-amazon.com/images/M/MV5BYmQ4YWMxYjUtNjZmYi00MDdmLWJjOTUtYjc5MDQ2ZTY1OWQwXkEyXkFqcGdeQXVyMTMzNDExODE5._V1_FMjpg_UX1000_.jpg" },
    { title: "The Wire", rating: 9.3, img: "https://m.media-amazon.com/images/M/MV5BYTRiMDZmNzMtNDU3MS00ZGY5LTkxNzAtZDQ3MzIyMzU4ZjQ2XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
    { title: "Succession", rating: 8.8, img: "https://m.media-amazon.com/images/M/MV5BMTkyODQzMDUtMWYwYy00ZmFlLWFhNjUtMjEwNzg0YjQxYjQ4XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
  ],
  Crime: [
    { title: "Fargo", rating: 8.9, img: "https://m.media-amazon.com/images/M/MV5BMjIwNzEwOTMwNF5BMl5BanBnXkFtZTgwOTY3NzUxNjE@._V1_FMjpg_UX1000_.jpg" },
    { title: "True Detective", rating: 9.0, img: "https://m.media-amazon.com/images/M/MV5BMjIwMjE1Nzc4NV5BMl5BanBnXkFtZTgwNjk3MTcyMjE@._V1_FMjpg_UX1000_.jpg" },
    { title: "Ozark", rating: 8.5, img: "https://m.media-amazon.com/images/M/MV5BNzgzMDczN2MtMzNkZS00YjU0LWE5NjUtYjkzNGMwOGFmOTQ4XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
  ],
};

function BrowseTVShowsByGenre() {
  const [selectedGenre, setSelectedGenre] = useState("Drama");

  return (
    <div style={{ backgroundColor: "rgb(29, 28, 28)", minHeight: "100vh", color: "white" }}>
      <div className="container py-5">
        <h6 className="text-secondary">IMDb Charts</h6>
        <div className="d-flex align-items-center gap-3 mb-2">
          <div className="line" />
          <h2 className="mb-0">Browse TV Shows by Genre</h2>
        </div>
        <p className="text-secondary mb-5">Find your next favourite show by genre.</p>

        {/* Genre Grid */}
        <div className="row g-3 mb-5">
          {genres.map((g) => (
            <div className="col-6 col-md-4 col-lg-3" key={g.name}>
              <button
                onClick={() => setSelectedGenre(g.name)}
                className="w-100 p-3 text-start rounded"
                style={{
                  backgroundColor: selectedGenre === g.name ? g.color : "#1a1a1a",
                  border: `1px solid ${selectedGenre === g.name ? g.color : "#333"}`,
                  color: "white",
                  transition: "all 0.2s",
                  cursor: "pointer",
                }}
              >
                <div className="d-flex align-items-center justify-content-between">
                  <div>
                    <span style={{ fontSize: "1.5rem" }}>{g.icon}</span>
                    <div className="fw-bold mt-1">{g.name}</div>
                    <small className="text-secondary">{g.count} shows</small>
                  </div>
                  {selectedGenre === g.name && <i className="bi bi-check-circle-fill" style={{ fontSize: "1.2rem" }} />}
                </div>
              </button>
            </div>
          ))}
        </div>

        {/* Featured Shows for Selected Genre */}
        <div>
          <div className="d-flex align-items-center gap-3 mb-4">
            <div className="line" />
            <h3 className="mb-0">Top {selectedGenre} Shows</h3>
          </div>
          {featuredByGenre[selectedGenre] ? (
            <div className="row g-4">
              {featuredByGenre[selectedGenre].map((show) => (
                <div className="col-md-4" key={show.title}>
                  <div className="rounded overflow-hidden" style={{ backgroundColor: "#1a1a1a", border: "1px solid #333" }}>
                    <img src={show.img} alt={show.title} className="w-100" style={{ height: "280px", objectFit: "cover" }} />
                    <div className="p-3">
                      <h5>{show.title}</h5>
                      <span>
                        <i className="bi bi-star-fill" style={{ color: "rgb(234, 199, 3)" }} />{" "}
                        <strong>{show.rating}</strong>
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-5 text-secondary">
              <i className="bi bi-tv" style={{ fontSize: "3rem" }} />
              <p className="mt-3">Top {selectedGenre} shows coming soon.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export { BrowseTVShowsByGenre };
