import { useState } from "react";
import { Link } from "react-router-dom";

const popularShows = [
  { rank: 1, title: "The Last of Us", year: "2023–", rating: 8.7, votes: "450K", img: "https://m.media-amazon.com/images/M/MV5BZGUzYTI3M2EtZmM0Yy00NGUyLWI4ODEtN2Q3ZGJlYzhhZjU3XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg", genre: "Action, Drama, Horror", trend: "+5" },
  { rank: 2, title: "House of the Dragon", year: "2022–", rating: 8.4, votes: "380K", img: "https://m.media-amazon.com/images/M/MV5BZjZiNTBjMDUtMWYwYy00ZmFlLWFhNjUtMjEwNzg0YjQxYjQ4XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg", genre: "Action, Adventure, Drama", trend: "+2" },
  { rank: 3, title: "Wednesday", year: "2022–", rating: 8.1, votes: "340K", img: "https://m.media-amazon.com/images/M/MV5BODZkMTBiNTYtYzQ1ZS00NDgyLWIwYzgtM2I5NTQwMDExMDQ0XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg", genre: "Comedy, Crime, Fantasy", trend: "-1" },
  { rank: 4, title: "Succession", year: "2018–2023", rating: 8.8, votes: "480K", img: "https://m.media-amazon.com/images/M/MV5BMTkyODQzMDUtMWYwYy00ZmFlLWFhNjUtMjEwNzg0YjQxYjQ4XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg", genre: "Drama", trend: "new" },
  { rank: 5, title: "The Bear", year: "2022–", rating: 8.7, votes: "210K", img: "https://m.media-amazon.com/images/M/MV5BODhjYjQ0NTMtNjI5ZC00ZTYxLWI1YjMtMzk3YTc5YWQxMzQ3XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg", genre: "Comedy, Drama", trend: "+8" },
  { rank: 6, title: "Stranger Things", year: "2016–", rating: 8.7, votes: "1.2M", img: "https://m.media-amazon.com/images/M/MV5BMDZkYmVhNjMtNWU4MC00MDQxLWE3MjYtZGMzZWI1ZjhlOWJmXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg", genre: "Drama, Fantasy, Horror", trend: "+3" },
  { rank: 7, title: "Breaking Bad", year: "2008–2013", rating: 9.5, votes: "2.2M", img: "https://m.media-amazon.com/images/M/MV5BYmQ4YWMxYjUtNjZmYi00MDdmLWJjOTUtYjc5MDQ2ZTY1OWQwXkEyXkFqcGdeQXVyMTMzNDExODE5._V1_FMjpg_UX1000_.jpg", genre: "Crime, Drama, Thriller", trend: "-2" },
  { rank: 8, title: "Ozark", year: "2017–2022", rating: 8.5, votes: "380K", img: "https://m.media-amazon.com/images/M/MV5BNzgzMDczN2MtMzNkZS00YjU0LWE5NjUtYjkzNGMwOGFmOTQ4XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg", genre: "Crime, Drama, Thriller", trend: "+1" },
];

function MostPopularTVShows() {
  const [watchlist, setWatchlist] = useState([]);
  const toggleWatchlist = (rank) =>
    setWatchlist((prev) => prev.includes(rank) ? prev.filter((r) => r !== rank) : [...prev, rank]);

  return (
    <div style={{ backgroundColor: "rgb(29, 28, 28)", minHeight: "100vh", color: "white" }}>
      <div className="container py-5">
        <div className="row">
          <div className="col-lg-8">
            <h6 className="text-secondary">IMDb Charts</h6>
            <div className="d-flex align-items-center gap-3 mb-2">
              <div className="line" />
              <h2 className="mb-0">Most Popular TV Shows</h2>
            </div>
            <p className="text-secondary mb-4">As determined by IMDb users.</p>

            <div className="d-flex justify-content-between align-items-center mb-4">
              <span className="text-secondary">{popularShows.length} titles</span>
              <div className="d-flex gap-2 align-items-center">
                <label className="text-secondary small mb-0">Sort by:</label>
                <select className="form-select form-select-sm" style={{ backgroundColor: "#2a2a2a", color: "white", border: "1px solid #444", width: "auto" }}>
                  <option>Popularity</option>
                  <option>IMDb Rating</option>
                  <option>Release Date</option>
                </select>
              </div>
            </div>

            {popularShows.map((show) => (
              <div key={show.rank} className="d-flex align-items-start gap-3 py-3" style={{ borderBottom: "1px solid #2a2a2a" }}>
                <span className="text-secondary fw-bold" style={{ minWidth: "28px", paddingTop: "4px" }}>{show.rank}.</span>
                <img src={show.img} alt={show.title} style={{ width: "60px", height: "90px", objectFit: "cover", borderRadius: "4px", flexShrink: 0 }} />
                <div className="flex-grow-1">
                  <div className="d-flex align-items-center gap-2 mb-1">
                    <h5 className="mb-0" style={{ color: "white" }}>{show.title}</h5>
                    <span className="badge" style={{
                      backgroundColor: show.trend === "new" ? "#28a745" : show.trend.startsWith("+") ? "#17a2b8" : "#dc3545",
                      fontSize: "0.7rem"
                    }}>
                      {show.trend === "new" ? "NEW" : show.trend}
                    </span>
                  </div>
                  <small className="text-secondary">{show.year} &bull; {show.genre}</small>
                  <div className="d-flex align-items-center gap-3 mt-2">
                    <span>
                      <i className="bi bi-star-fill" style={{ color: "rgb(234, 199, 3)" }} />{" "}
                      <strong>{show.rating}</strong>{" "}
                      <small className="text-secondary">({show.votes})</small>
                    </span>
                    <button className="btn btn-sm p-0 text-primary"><i className="bi bi-star" /> Rate</button>
                    <button className="btn btn-sm p-0 text-primary"><i className="bi bi-eye" /> Watched</button>
                  </div>
                </div>
                <button className="btn btn-sm p-0" style={{ color: watchlist.includes(show.rank) ? "rgb(234, 199, 3)" : "#888" }} onClick={() => toggleWatchlist(show.rank)}>
                  <i className={`bi bi-bookmark${watchlist.includes(show.rank) ? "-fill" : "-plus"}`} style={{ fontSize: "1.4rem" }} />
                </button>
              </div>
            ))}
          </div>

          <div className="col-lg-4 mt-4 mt-lg-0">
            <div className="p-3" style={{ backgroundColor: "#1a1a1a", borderRadius: "8px", border: "1px solid #333" }}>
              <div className="d-flex align-items-center gap-2 mb-3">
                <div className="line" style={{ height: "20px", width: "4px" }} />
                <h5 className="mb-0">More to Explore</h5>
              </div>
              {[
                { label: "Top 250 TV Shows", path: "/tv/Top250TVShows", desc: "Best rated by IMDb users" },
                { label: "What's on TV & Streaming", path: "/tv/WhatsOnTV", desc: "Find what to watch tonight" },
                { label: "Browse by Genre", path: "/tv/BrowseTVShowsByGenre", desc: "Find shows by category" },
                { label: "Top 250 Movies", path: "/movie/Top250movies", desc: "The best movies ever made" },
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

export { MostPopularTVShows };
