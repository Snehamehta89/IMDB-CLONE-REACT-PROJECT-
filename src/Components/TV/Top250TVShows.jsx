import { useState } from "react";
import { Link } from "react-router-dom";

const topShows = [
  { rank: 1, title: "Breaking Bad", year: "2008–2013", rating: 9.5, votes: "2.2M", img: "https://m.media-amazon.com/images/M/MV5BYmQ4YWMxYjUtNjZmYi00MDdmLWJjOTUtYjc5MDQ2ZTY1OWQwXkEyXkFqcGdeQXVyMTMzNDExODE5._V1_FMjpg_UX1000_.jpg", genre: "Crime, Drama, Thriller" },
  { rank: 2, title: "Planet Earth II", year: "2016", rating: 9.5, votes: "160K", img: "https://m.media-amazon.com/images/M/MV5BMGExMzMwY2EtNTYxNC00OWZhLTgxMjQtNjg2ZDlkOTIyNWMyXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg", genre: "Documentary" },
  { rank: 3, title: "Planet Earth", year: "2006", rating: 9.4, votes: "220K", img: "https://m.media-amazon.com/images/M/MV5BNmZlYzIzMTItY2EzYS00YTEyLTg0ZjEtMDMzZjM3ODRmOThiXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg", genre: "Documentary" },
  { rank: 4, title: "Band of Brothers", year: "2001", rating: 9.4, votes: "530K", img: "https://m.media-amazon.com/images/M/MV5BMTI3ODc2ODc0M15BMl5BanBnXkFtZTYwNTg2NjI5._V1_FMjpg_UX1000_.jpg", genre: "Action, Drama, History" },
  { rank: 5, title: "Chernobyl", year: "2019", rating: 9.3, votes: "860K", img: "https://m.media-amazon.com/images/M/MV5BNDNlMjY2NjMtMzRhMi00ZGUwLTg5YTItOTMwYjRmNjI2MDU3XkEyXkFqcGdeQXVyMTEyMjM2NDc2._V1_FMjpg_UX1000_.jpg", genre: "Drama, History, Thriller" },
  { rank: 6, title: "The Wire", year: "2002–2008", rating: 9.3, votes: "380K", img: "https://m.media-amazon.com/images/M/MV5BZmY5ZDMxODEtNWIwOS00NjdkLWIzYjEtYWZmYjcxOTE1ZjhhXkEyXkFqcGdeQXVyNTA4NzY1MzY@._V1_FMjpg_UX1000_.jpg", genre: "Crime, Drama, Thriller" },
  { rank: 7, title: "Avatar: The Last Airbender", year: "2005–2008", rating: 9.3, votes: "370K", img: "https://m.media-amazon.com/images/M/MV5BMWRiMzA3YTctZDU1Zi00YmNlLWJhM2MtOTc5YWEyNmZmNzdhXkEyXkFqcGdeQXVyMTE0MzQwMjgz._V1_FMjpg_UX1000_.jpg", genre: "Animation, Action, Adventure" },
  { rank: 8, title: "Blue Planet II", year: "2017", rating: 9.2, votes: "44K", img: "https://m.media-amazon.com/images/M/MV5BNTIxNDIwZjktMzcyYi00OGM1LWJhOTktOTBlMjM4OTUzNGNjXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg", genre: "Documentary" },
  { rank: 9, title: "The Sopranos", year: "1999–2007", rating: 9.2, votes: "460K", img: "https://m.media-amazon.com/images/M/MV5BMTZjZTRhNzMtNzhmNS00NjA2LTgxODgtNTgwM2ZlMTY3NWU0XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg", genre: "Crime, Drama" },
  { rank: 10, title: "Cosmos: A Spacetime Odyssey", year: "2014", rating: 9.2, votes: "130K", img: "https://m.media-amazon.com/images/M/MV5BZmMyNjdjZTItOWZkYS00MTliLWE1ZmItNTNjYWViNDdjMTRkXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg", genre: "Documentary" },
];

function Top250TVShows() {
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
              <h2 className="mb-0">Top 250 TV Shows</h2>
            </div>
            <p className="text-secondary mb-4">Top 250 as rated by IMDb Users.</p>

            <div className="d-flex justify-content-between align-items-center mb-4">
              <span className="text-secondary">250 titles</span>
              <div className="d-flex gap-2 align-items-center">
                <label className="text-secondary small mb-0">Sort by:</label>
                <select className="form-select form-select-sm" style={{ backgroundColor: "#2a2a2a", color: "white", border: "1px solid #444", width: "auto" }}>
                  <option>Ranking</option>
                  <option>IMDb Rating</option>
                  <option>Release Date</option>
                  <option>Number of Ratings</option>
                  <option>Alphabetical</option>
                </select>
              </div>
            </div>

            {topShows.map((show) => (
              <div key={show.rank} className="d-flex align-items-start gap-3 py-3" style={{ borderBottom: "1px solid #2a2a2a" }}>
                <span className="text-secondary fw-bold" style={{ minWidth: "28px", paddingTop: "4px" }}>{show.rank}.</span>
                <img src={show.img} alt={show.title} style={{ width: "60px", height: "90px", objectFit: "cover", borderRadius: "4px", flexShrink: 0 }} />
                <div className="flex-grow-1">
                  <div className="d-flex align-items-center gap-2 mb-1">
                    <h5 className="mb-0" style={{ color: "white" }}>{show.title}</h5>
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
                { label: "Most Popular TV Shows", path: "/tv/MostPopularTVShows", desc: "Top shows right now" },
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

export { Top250TVShows };
