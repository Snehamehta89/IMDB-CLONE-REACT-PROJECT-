import { useState } from "react";
import { Link } from "react-router-dom";

const categories = ["Best Picture", "Best Director", "Best Actor", "Best Actress", "Best Supporting Actor", "Best Supporting Actress", "Best Original Screenplay", "Best International Feature Film", "Best Animated Feature"];

const winners2025 = [
  { category: "Best Picture", film: "Anora", director: "Sean Baker", img: "https://m.media-amazon.com/images/M/MV5BZjBjNTBlNjctMGEzMS00ZDY5LTk0MDgtMTU2NDJlZGM0Y2M5XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
  { category: "Best Director", film: "Sean Baker", director: "Anora", img: "https://m.media-amazon.com/images/M/MV5BZjBjNTBlNjctMGEzMS00ZDY5LTk0MDgtMTU2NDJlZGM0Y2M5XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
  { category: "Best Actor", film: "Adrien Brody", director: "The Brutalist", img: "https://m.media-amazon.com/images/M/MV5BOTczMTMxMjktMTE4YS00ZGY3LTk0MjAtMGY4NDcwZDRhMTc5XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
  { category: "Best Actress", film: "Demi Moore", director: "The Substance", img: "https://m.media-amazon.com/images/M/MV5BNjNmZmM2ZGMtNDgzZS00MzNhLWI3NzMtNzI0NzI2ODlkNDRmXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
  { category: "Best Animated Feature", film: "Flow", director: "Gints Zilbalodis", img: "https://m.media-amazon.com/images/M/MV5BMzJhZjg5NWYtYzJkMS00N2M2LWI4MTgtNTVlNTM3M2Q5MmMxXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
  { category: "Best International Feature", film: "I'm Still Here", director: "Walter Salles", img: "https://m.media-amazon.com/images/M/MV5BZjI5NTQ2NWQtNGI5MC00YjlhLTk4N2EtNzY4ZGRiNzVlZjcxXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
];

const pastWinners = [
  { year: 2024, film: "Oppenheimer", img: "https://m.media-amazon.com/images/M/MV5BMDBmYTZjNjUtN2M1MS00MTQ2LTk2ODgtNzc2M2QyZGE5NTVjXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
  { year: 2023, film: "Everything Everywhere All at Once", img: "https://m.media-amazon.com/images/M/MV5BYThiZjAzY2QtNDgxYS00ZjZhLTkzMWQtOTM3YTc0ZTMxNTZlXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
  { year: 2022, film: "CODA", img: "https://m.media-amazon.com/images/M/MV5BZjZiNTBjMDUtMWYwYy00ZmFlLWFhNjUtMjEwNzg0YjQxYjQ4XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
  { year: 2021, film: "Nomadland", img: "https://m.media-amazon.com/images/M/MV5BZGEzZmQwMzktODk0NC00NWYwLWIzOWYtYTRlMjc4NTIxNTkzXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
  { year: 2020, film: "Parasite", img: "https://m.media-amazon.com/images/M/MV5BYWZjMjk3ZTItODQ2ZC00NTY0LWE2ZTgtOTY3ZGJhZTQyMzI3XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
];

function Oscars() {
  const [activeCategory, setActiveCategory] = useState("Best Picture");

  return (
    <div style={{ backgroundColor: "rgb(29, 28, 28)", minHeight: "100vh", color: "white" }}>
      {/* Hero Banner */}
      <div style={{ background: "linear-gradient(135deg, #1a1200 0%, #3d2c00 50%, #1a1200 100%)", borderBottom: "2px solid rgb(234,199,3)", padding: "60px 0" }}>
        <div className="container text-center">
          <div style={{ fontSize: "3rem" }}>🏆</div>
          <h1 style={{ color: "rgb(234, 199, 3)", fontWeight: "900", letterSpacing: "2px" }}>OSCARS</h1>
          <h4 className="text-secondary">97th Academy Awards — 2025</h4>
          <p className="text-secondary mt-2">March 2, 2025 &bull; Dolby Theatre, Hollywood</p>
        </div>
      </div>

      <div className="container py-5">
        {/* 2025 Winners Section */}
        <div className="mb-5">
          <div className="d-flex align-items-center gap-3 mb-4">
            <div className="line" />
            <h3 className="mb-0">2025 Winners</h3>
          </div>
          <div className="row g-4">
            {winners2025.map((winner) => (
              <div className="col-md-4 col-lg-2" key={winner.category} style={{ flex: "0 0 33.33%", maxWidth: "33.33%" }}>
                <div className="rounded overflow-hidden h-100" style={{ backgroundColor: "#1a1200", border: "1px solid #5a4500" }}>
                  <div className="position-relative">
                    <img src={winner.img} alt={winner.film} className="w-100" style={{ height: "200px", objectFit: "cover" }} />
                    <div className="position-absolute top-0 start-0 w-100 h-100" style={{ background: "linear-gradient(transparent 40%, rgba(0,0,0,0.9))" }} />
                    <div className="position-absolute bottom-0 start-0 p-3">
                      <span className="badge" style={{ backgroundColor: "rgb(234,199,3)", color: "black", fontSize: "0.7rem" }}>
                        {winner.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-3">
                    <h6 style={{ color: "rgb(234, 199, 3)" }}>{winner.film}</h6>
                    <small className="text-secondary">{winner.director}</small>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="row">
          {/* Categories */}
          <div className="col-lg-4 mb-4">
            <div className="p-3 rounded" style={{ backgroundColor: "#1a1a1a", border: "1px solid #333" }}>
              <h5 className="mb-3" style={{ color: "rgb(234, 199, 3)" }}>All Categories</h5>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className="d-block w-100 text-start p-2 mb-1 rounded"
                  style={{
                    backgroundColor: activeCategory === cat ? "#3d2c00" : "transparent",
                    color: activeCategory === cat ? "rgb(234,199,3)" : "#ccc",
                    border: activeCategory === cat ? "1px solid rgb(234,199,3)" : "1px solid transparent",
                    cursor: "pointer",
                    transition: "all 0.2s",
                  }}
                >
                  <i className={`bi bi-trophy${activeCategory === cat ? "-fill" : ""} me-2`} style={{ color: "rgb(234,199,3)" }} />
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Past Winners */}
          <div className="col-lg-8">
            <div className="p-3 rounded" style={{ backgroundColor: "#1a1a1a", border: "1px solid #333" }}>
              <h5 className="mb-4" style={{ color: "rgb(234, 199, 3)" }}>Past Best Picture Winners</h5>
              {pastWinners.map((pw) => (
                <div key={pw.year} className="d-flex align-items-center gap-3 py-2" style={{ borderBottom: "1px solid #2a2a2a" }}>
                  <span style={{ color: "rgb(234,199,3)", fontWeight: "bold", minWidth: "50px" }}>{pw.year}</span>
                  <img src={pw.img} alt={pw.film} style={{ width: "50px", height: "70px", objectFit: "cover", borderRadius: "4px" }} />
                  <div>
                    <h6 className="mb-0">{pw.film}</h6>
                    <small className="text-secondary">Best Picture Winner</small>
                  </div>
                  <i className="bi bi-trophy-fill ms-auto" style={{ color: "rgb(234,199,3)", fontSize: "1.2rem" }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export { Oscars };
