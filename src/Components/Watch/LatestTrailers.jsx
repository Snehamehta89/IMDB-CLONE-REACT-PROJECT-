import { useState } from "react";

const trailers = [
  {
    id: 1,
    title: "Mission: Impossible – The Final Reckoning",
    type: "Official Trailer",
    duration: "2:34",
    date: "May 2025",
    views: "18.2M",
    likes: 245000,
    img: "https://m.media-amazon.com/images/M/MV5BNzRmZWJhNjQtZDM5MC00YTMxLWI2MWYtMDg1OGY5OWYxMmE2XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    genre: "Action",
    isNew: true,
  },
  {
    id: 2,
    title: "The Fantastic Four: First Steps",
    type: "Teaser Trailer",
    duration: "1:48",
    date: "May 2025",
    views: "24.5M",
    likes: 312000,
    img: "https://m.media-amazon.com/images/M/MV5BNjY2MTYzMDQtNGY2ZS00YmI1LThmZDktMTVhZmJiNGQ2ZmU4XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    genre: "Sci-Fi",
    isNew: true,
  },
  {
    id: 3,
    title: "Karate Kid: Legends",
    type: "Official Trailer",
    duration: "2:12",
    date: "April 2025",
    views: "9.7M",
    likes: 128000,
    img: "https://m.media-amazon.com/images/M/MV5BMTc1MzQxNTgtODE0MS00MzkwLWE3OTgtM2U4Y2ZlYjMzN2MzXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    genre: "Action",
    isNew: false,
  },
  {
    id: 4,
    title: "The Conjuring: Last Rites",
    type: "Official Trailer",
    duration: "2:05",
    date: "April 2025",
    views: "11.3M",
    likes: 89000,
    img: "https://m.media-amazon.com/images/M/MV5BY2E1M2ZmYWItM2NhZi00ZjFmLTk2ZDUtNDI5YTMyYmJhYWJkXkEyXkFqcGdeQXVyODY0NTEzOTY@._V1_.jpg",
    genre: "Horror",
    isNew: false,
  },
  {
    id: 5,
    title: "Lilo & Stitch",
    type: "Official Trailer",
    duration: "2:20",
    date: "April 2025",
    views: "31.1M",
    likes: 489000,
    img: "https://m.media-amazon.com/images/M/MV5BODE3ZWY3YTEtY2NiMS00NWFlLWFhMDMtNDliNjJjNTM0NmFlXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    genre: "Family",
    isNew: false,
  },
  {
    id: 6,
    title: "Novocaine",
    type: "Official Trailer",
    duration: "1:59",
    date: "March 2025",
    views: "7.4M",
    likes: 62000,
    img: "https://m.media-amazon.com/images/M/MV5BMjAyMzM4MTItYWE1Zi00ZjNhLWJiMjEtNzI1OGNhM2NhNmJhXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    genre: "Thriller",
    isNew: false,
  },
];

const genres = ["All", "Action", "Sci-Fi", "Horror", "Family", "Thriller", "Drama", "Comedy"];

function LatestTrailers() {
  const [activeGenre, setActiveGenre] = useState("All");
  const [liked, setLiked] = useState([]);
  const [playing, setPlaying] = useState(null);

  const filtered = activeGenre === "All" ? trailers : trailers.filter((t) => t.genre === activeGenre);

  const toggleLike = (id) =>
    setLiked((prev) => (prev.includes(id) ? prev.filter((l) => l !== id) : [...prev, id]));

  return (
    <div style={{ backgroundColor: "rgb(29, 28, 28)", minHeight: "100vh", color: "white" }}>
      <div className="container py-5">
        {/* Header */}
        <div className="mb-5">
          <h6 className="text-secondary">IMDb Trailers</h6>
          <div className="d-flex align-items-center gap-3 mb-2">
            <div className="line" />
            <h2 className="mb-0">Latest Trailers</h2>
          </div>
          <p className="text-secondary">Watch the newest movie and TV show trailers.</p>
        </div>

        {/* Featured Trailer */}
        <div className="mb-5 rounded overflow-hidden position-relative" style={{ border: "1px solid #333", cursor: "pointer" }}
          onClick={() => setPlaying(playing === 1 ? null : 1)}>
          <img src={trailers[0].img} alt={trailers[0].title} className="w-100" style={{ height: "420px", objectFit: "cover", opacity: playing === 1 ? 0.4 : 0.7 }} />
          <div className="position-absolute top-50 start-50 translate-middle text-center">
            <div style={{ width: "80px", height: "80px", borderRadius: "50%", backgroundColor: "rgba(234, 199, 3, 0.9)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
              <i className={`bi bi-${playing === 1 ? "pause-fill" : "play-fill"}`} style={{ fontSize: "2rem", color: "black", marginLeft: playing === 1 ? 0 : "4px" }} />
            </div>
          </div>
          <div className="position-absolute bottom-0 start-0 p-4" style={{ background: "linear-gradient(transparent, rgba(0,0,0,0.95))", width: "100%" }}>
            <span className="badge mb-2" style={{ backgroundColor: "rgb(234, 199, 3)", color: "black" }}>FEATURED</span>
            {trailers[0].isNew && <span className="badge ms-2 mb-2" style={{ backgroundColor: "#e74c3c" }}>NEW</span>}
            <h3 className="mb-1">{trailers[0].title}</h3>
            <small className="text-secondary">{trailers[0].type} &bull; {trailers[0].duration} &bull; {trailers[0].views} views</small>
          </div>
        </div>

        {/* Genre Filter */}
        <div className="d-flex gap-2 mb-4 flex-wrap">
          {genres.map((g) => (
            <button
              key={g}
              onClick={() => setActiveGenre(g)}
              className="btn btn-sm rounded-pill"
              style={{
                backgroundColor: activeGenre === g ? "rgb(234, 199, 3)" : "transparent",
                color: activeGenre === g ? "black" : "white",
                border: "1px solid " + (activeGenre === g ? "rgb(234, 199, 3)" : "#555"),
                fontWeight: activeGenre === g ? "bold" : "normal",
              }}
            >
              {g}
            </button>
          ))}
        </div>

        {/* Trailer Grid */}
        <div className="row g-4">
          {filtered.map((trailer) => (
            <div className="col-md-6 col-lg-4" key={trailer.id}>
              <div className="rounded overflow-hidden h-100" style={{ backgroundColor: "#1a1a1a", border: "1px solid #333" }}>
                {/* Thumbnail */}
                <div className="position-relative" style={{ cursor: "pointer" }} onClick={() => setPlaying(playing === trailer.id ? null : trailer.id)}>
                  <img src={trailer.img} alt={trailer.title} className="w-100" style={{ height: "180px", objectFit: "cover", opacity: playing === trailer.id ? 0.4 : 0.85 }} />
                  <div className="position-absolute top-50 start-50 translate-middle">
                    <div style={{ width: "50px", height: "50px", borderRadius: "50%", backgroundColor: "rgba(234,199,3,0.9)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <i className={`bi bi-${playing === trailer.id ? "pause-fill" : "play-fill"}`} style={{ fontSize: "1.2rem", color: "black", marginLeft: playing === trailer.id ? 0 : "3px" }} />
                    </div>
                  </div>
                  <span className="position-absolute bottom-0 end-0 m-2 badge" style={{ backgroundColor: "rgba(0,0,0,0.8)" }}>
                    {trailer.duration}
                  </span>
                  {trailer.isNew && (
                    <span className="position-absolute top-0 start-0 m-2 badge" style={{ backgroundColor: "#e74c3c" }}>NEW</span>
                  )}
                </div>
                {/* Info */}
                <div className="p-3">
                  <span className="text-secondary small">{trailer.type}</span>
                  <h6 className="mb-1 mt-1">{trailer.title}</h6>
                  <small className="text-secondary">{trailer.date} &bull; {trailer.views} views</small>
                  <div className="d-flex gap-3 mt-2">
                    <button
                      className="btn btn-sm p-0"
                      style={{ color: liked.includes(trailer.id) ? "rgb(234, 199, 3)" : "#888" }}
                      onClick={() => toggleLike(trailer.id)}
                    >
                      <i className={`bi bi-hand-thumbs-up${liked.includes(trailer.id) ? "-fill" : ""}`} />{" "}
                      {(trailer.likes + (liked.includes(trailer.id) ? 1 : 0)).toLocaleString()}
                    </button>
                    <button className="btn btn-sm p-0 text-secondary">
                      <i className="bi bi-share" /> Share
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export { LatestTrailers };
