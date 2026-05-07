import { useState } from "react";

const celebs = [
  { rank: 1, name: "Pedro Pascal", trend: "+15", img: "https://m.media-amazon.com/images/M/MV5BMjI2ODYxNjMxMl5BMl5BanBnXkFtZTgwNDYxNzcxMTE@._V1_FMjpg_UX1000_.jpg", known: "The Last of Us, Narcos", nationality: "Chilean-American", projects: "Gladiator II, The Last of Us S2", starmeter: 12 },
  { rank: 2, name: "Zendaya", trend: "+8", img: "https://m.media-amazon.com/images/M/MV5BNDkzZmFmYzctZWY4MC00NzU5LThmZWQtNzY0MmI3ZGI3NDliXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg", known: "Euphoria, Dune", nationality: "American", projects: "Dune: Part Three", starmeter: 8 },
  { rank: 3, name: "Tom Holland", trend: "-2", img: "https://m.media-amazon.com/images/M/MV5BMTkzNjY3MDQtZDJiOC00MjgwLTg1YzEtMGE5NmM5NmVlMmRlXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg", known: "Spider-Man, Cherry", nationality: "British", projects: "Spider-Man 4", starmeter: 15 },
  { rank: 4, name: "Florence Pugh", trend: "+22", img: "https://m.media-amazon.com/images/M/MV5BMjQ3NjkwMzgxOF5BMl5BanBnXkFtZTgwNzMxMzkxNzM@._V1_FMjpg_UX1000_.jpg", known: "Oppenheimer, Little Women", nationality: "British", projects: "The Sisters Brothers", starmeter: 11 },
  { rank: 5, name: "Timothée Chalamet", trend: "+5", img: "https://m.media-amazon.com/images/M/MV5BOWU1MDYzNTktODMxOS00MDM4LWI0ZTAtM2I4NGJiMDhlZDkwXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg", known: "Dune, Call Me by Your Name", nationality: "American-French", projects: "Marty Supreme, Bob Dylan Biopic", starmeter: 6 },
  { rank: 6, name: "Ana de Armas", trend: "+3", img: "https://m.media-amazon.com/images/M/MV5BZjM5ZjgxMGUtNTU0MS00NTljLWJlMWMtMTk5NmJjNDJmNDkxXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg", known: "Blonde, No Time to Die", nationality: "Cuban-Spanish", projects: "Ghost", starmeter: 9 },
  { rank: 7, name: "Austin Butler", trend: "new", img: "https://m.media-amazon.com/images/M/MV5BNjI2ZTU4MDAtNzVjZi00NmIzLTk2MTgtZmQ4YWY0YzA5ZmVmXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg", known: "Elvis, Dune", nationality: "American", projects: "Masters of the Air S2", starmeter: 18 },
  { rank: 8, name: "Anya Taylor-Joy", trend: "+7", img: "https://m.media-amazon.com/images/M/MV5BM2ZjOGEwMmYtZTIwMC00ZTFlLTk1YTQtYTE4N2FkNGUyNzg5XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg", known: "The Queen's Gambit, Mad Max", nationality: "Argentine-British", projects: "Furiosa 2", starmeter: 14 },
  { rank: 9, name: "Ryan Gosling", trend: "-1", img: "https://m.media-amazon.com/images/M/MV5BMTkzOTQ5NDkxN15BMl5BanBnXkFtZTgwNjcwOTQ1MTE@._V1_FMjpg_UX1000_.jpg", known: "La La Land, Barbie", nationality: "Canadian", projects: "The Fall Guy 2", starmeter: 7 },
  { rank: 10, name: "Margot Robbie", trend: "-3", img: "https://m.media-amazon.com/images/M/MV5BMjMzMDM4MDUxNV5BMl5BanBnXkFtZTgwNzM1ODA3NzE@._V1_FMjpg_UX1000_.jpg", known: "Barbie, I, Tonya", nationality: "Australian", projects: "Wuthering Heights", starmeter: 5 },
  { rank: 11, name: "Cillian Murphy", trend: "+12", img: "https://m.media-amazon.com/images/M/MV5BNWYwMzkyMTUtMzA1ZC00OTgwLWEyMWMtZmNiNTYxNGIwNDIxXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg", known: "Oppenheimer, Peaky Blinders", nationality: "Irish", projects: "Peaky Blinders Movie", starmeter: 10 },
  { rank: 12, name: "Sydney Sweeney", trend: "+28", img: "https://m.media-amazon.com/images/M/MV5BZDQ5ZGYxMGMtMDlhZC00MjQxLWI5ZGUtZWUxNmIxOGYzZTk4XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg", known: "Euphoria, Anyone But You", nationality: "American", projects: "Echo Valley", starmeter: 4 },
];

function MostPopularCelebs() {
  const [watchlist, setWatchlist] = useState([]);
  const [filter, setFilter] = useState("All");

  const toggleFollow = (rank) =>
    setWatchlist((prev) => prev.includes(rank) ? prev.filter((r) => r !== rank) : [...prev, rank]);

  return (
    <div style={{ backgroundColor: "rgb(29, 28, 28)", minHeight: "100vh", color: "white" }}>
      <div className="container py-5">
        {/* Header */}
        <div className="mb-5">
          <h6 className="text-secondary">IMDb Charts</h6>
          <div className="d-flex align-items-center gap-3 mb-2">
            <div className="line" />
            <h2 className="mb-0">Most Popular Celebrities</h2>
          </div>
          <p className="text-secondary">As determined by IMDb users — updated weekly.</p>
        </div>

        {/* Filter Row */}
        <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
          <div className="d-flex gap-2">
            {["All", "Actors", "Directors", "Producers"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className="btn btn-sm rounded-pill"
                style={{
                  backgroundColor: filter === f ? "rgb(234,199,3)" : "transparent",
                  color: filter === f ? "black" : "white",
                  border: "1px solid " + (filter === f ? "rgb(234,199,3)" : "#555"),
                  fontWeight: filter === f ? "bold" : "normal",
                }}
              >
                {f}
              </button>
            ))}
          </div>
          <span className="text-secondary small">Updated: May 6, 2025</span>
        </div>

        {/* Celebs Grid */}
        <div className="row g-4">
          {celebs.map((celeb) => (
            <div className="col-md-6 col-lg-3" key={celeb.rank}>
              <div
                className="rounded overflow-hidden h-100"
                style={{ backgroundColor: "#1a1a1a", border: "1px solid #333", transition: "border-color 0.2s" }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = "rgb(234,199,3)")}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = "#333")}
              >
                {/* Image */}
                <div className="position-relative">
                  <img src={celeb.img} alt={celeb.name} className="w-100" style={{ height: "280px", objectFit: "cover", objectPosition: "top" }} />
                  {/* Rank Badge */}
                  <span
                    className="position-absolute top-0 start-0 m-2 fw-bold"
                    style={{ backgroundColor: "rgba(0,0,0,0.8)", color: "rgb(234,199,3)", padding: "4px 10px", borderRadius: "4px", fontSize: "0.9rem" }}
                  >
                    #{celeb.rank}
                  </span>
                  {/* Trend Badge */}
                  <span
                    className="position-absolute top-0 end-0 m-2 badge"
                    style={{
                      backgroundColor: celeb.trend === "new" ? "#28a745" : celeb.trend.startsWith("+") ? "#17a2b8" : "#dc3545",
                      fontSize: "0.7rem",
                    }}
                  >
                    {celeb.trend === "new" ? "NEW" : celeb.trend}
                  </span>
                </div>
                {/* Info */}
                <div className="p-3">
                  <h6 className="mb-1">{celeb.name}</h6>
                  <small className="text-secondary d-block mb-1">{celeb.nationality}</small>
                  <small className="text-secondary d-block mb-2">Known for: <em>{celeb.known}</em></small>
                  <div className="d-flex align-items-center gap-1 mb-2">
                    <i className="bi bi-graph-up-arrow small" style={{ color: "rgb(234,199,3)" }} />
                    <small style={{ color: "rgb(234,199,3)" }}>STARmeter #{celeb.starmeter}</small>
                  </div>
                  <p className="text-secondary mb-2" style={{ fontSize: "0.72rem" }}>
                    <strong>Upcoming:</strong> {celeb.projects}
                  </p>
                  <button
                    className="btn btn-sm w-100"
                    style={{
                      backgroundColor: watchlist.includes(celeb.rank) ? "rgb(234,199,3)" : "#2a2a2a",
                      color: watchlist.includes(celeb.rank) ? "black" : "white",
                      border: "1px solid " + (watchlist.includes(celeb.rank) ? "rgb(234,199,3)" : "#444"),
                      fontSize: "0.8rem",
                      transition: "all 0.2s",
                    }}
                    onClick={() => toggleFollow(celeb.rank)}
                  >
                    <i className={`bi bi-person-${watchlist.includes(celeb.rank) ? "check-fill" : "plus"} me-1`} />
                    {watchlist.includes(celeb.rank) ? "Following" : "Follow"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export { MostPopularCelebs };
