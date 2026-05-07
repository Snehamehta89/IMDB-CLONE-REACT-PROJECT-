import { useState } from "react";

const newsArticles = [
  {
    id: 1,
    category: "Drama",
    title: "Breaking Bad Creator Vince Gilligan Talks About a Possible Revival",
    excerpt: "Vince Gilligan sat down for an exclusive interview discussing the legacy of Breaking Bad and whether a revival could ever happen.",
    author: "Sarah Mitchell",
    date: "May 6, 2025",
    readTime: "4 min read",
    img: "https://m.media-amazon.com/images/M/MV5BYmQ4YWMxYjUtNjZmYi00MDdmLWJjOTUtYjc5MDQ2ZTY1OWQwXkEyXkFqcGdeQXVyMTMzNDExODE5._V1_FMjpg_UX1000_.jpg",
    hot: true,
  },
  {
    id: 2,
    category: "Streaming",
    title: "Netflix Announces 10 New Original Series for 2025 — Here's the Full List",
    excerpt: "Netflix has unveiled its upcoming slate of original TV series for the second half of 2025, with some big names attached.",
    author: "James Carter",
    date: "May 5, 2025",
    readTime: "6 min read",
    img: "https://m.media-amazon.com/images/M/MV5BMDZkYmVhNjMtNWU4MC00MDQxLWE3MjYtZGMzZWI1ZjhlOWJmXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    hot: true,
  },
  {
    id: 3,
    category: "Fantasy",
    title: "House of the Dragon Season 3 — Everything We Know So Far",
    excerpt: "Production on the third season of the Game of Thrones prequel has officially begun. Here's all the confirmed details.",
    author: "Emily Rose",
    date: "May 4, 2025",
    readTime: "5 min read",
    img: "https://m.media-amazon.com/images/M/MV5BZjZiNTBjMDUtMWYwYy00ZmFlLWFhNjUtMjEwNzg0YjQxYjQ4XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    hot: false,
  },
  {
    id: 4,
    category: "Emmy Awards",
    title: "Emmy Nominations 2025: The Biggest Surprises and Snubs",
    excerpt: "The Emmy nominations are in and as expected, they've sparked plenty of debate. We break down the biggest surprises.",
    author: "Michael Torres",
    date: "May 3, 2025",
    readTime: "7 min read",
    img: "https://m.media-amazon.com/images/M/MV5BNThjMzZkMjctZmM4ZS00M2ZmLTkzYjEtMjhlMjQ5ZWMwMGJiXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    hot: false,
  },
  {
    id: 5,
    category: "Comedy",
    title: "The Bear Season 4: Cast, Plot, and Release Date Revealed",
    excerpt: "FX has confirmed The Bear will return for a fourth season. Star Jeremy Allen White shared some exciting details.",
    author: "Lisa Park",
    date: "May 2, 2025",
    readTime: "3 min read",
    img: "https://m.media-amazon.com/images/M/MV5BODhjYjQ0NTMtNjI5ZC00ZTYxLWI1YjMtMzk3YTc5YWQxMzQ3XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    hot: false,
  },
];

const categories = ["All", "Drama", "Comedy", "Streaming", "Emmy Awards", "Fantasy", "Reality TV", "Sci-Fi"];

function TVNews() {
  const [activeCategory, setActiveCategory] = useState("All");
  const filtered = activeCategory === "All" ? newsArticles : newsArticles.filter((a) => a.category === activeCategory);
  const featured = newsArticles[0];

  return (
    <div style={{ backgroundColor: "rgb(29, 28, 28)", minHeight: "100vh", color: "white" }}>
      <div className="container py-5">
        {/* Header */}
        <div className="mb-5">
          <h6 className="text-secondary">IMDb News</h6>
          <div className="d-flex align-items-center gap-3 mb-2">
            <div className="line" />
            <h2 className="mb-0">TV News</h2>
          </div>
          <p className="text-secondary">The latest news, interviews, and reviews from the world of television.</p>
        </div>

        {/* Featured Article */}
        <div className="mb-5 rounded overflow-hidden position-relative" style={{ border: "1px solid #333" }}>
          <img src={featured.img} alt={featured.title} className="w-100" style={{ height: "350px", objectFit: "cover", opacity: 0.6 }} />
          <div className="position-absolute bottom-0 start-0 p-4" style={{ background: "linear-gradient(transparent, rgba(0,0,0,0.95))", width: "100%" }}>
            <span className="badge mb-2" style={{ backgroundColor: "rgb(234, 199, 3)", color: "black" }}>FEATURED</span>
            <h3 className="mb-1">{featured.title}</h3>
            <p className="text-secondary mb-0 small">{featured.excerpt}</p>
            <small className="text-secondary">{featured.author} &bull; {featured.date} &bull; {featured.readTime}</small>
          </div>
        </div>

        {/* Category Filter */}
        <div className="d-flex gap-2 mb-4 flex-wrap">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActiveCategory(c)}
              className="btn btn-sm rounded-pill"
              style={{
                backgroundColor: activeCategory === c ? "rgb(234, 199, 3)" : "transparent",
                color: activeCategory === c ? "black" : "white",
                border: "1px solid rgb(234, 199, 3)",
                fontWeight: activeCategory === c ? "bold" : "normal",
              }}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Articles Grid */}
        <div className="row g-4">
          {filtered.map((article) => (
            <div className="col-md-6 col-lg-4" key={article.id}>
              <div className="h-100 rounded overflow-hidden" style={{ backgroundColor: "#1a1a1a", border: "1px solid #333" }}>
                <div className="position-relative">
                  <img src={article.img} alt={article.title} className="w-100" style={{ height: "180px", objectFit: "cover" }} />
                  {article.hot && (
                    <span className="badge position-absolute top-0 end-0 m-2" style={{ backgroundColor: "#e74c3c" }}>HOT</span>
                  )}
                </div>
                <div className="p-3">
                  <span className="badge mb-2" style={{ backgroundColor: "#2a2a2a", border: "1px solid #444", color: "#ccc", fontSize: "0.7rem" }}>
                    {article.category}
                  </span>
                  <h6 className="mb-2" style={{ lineHeight: 1.4 }}>{article.title}</h6>
                  <p className="text-secondary small mb-3" style={{ lineHeight: 1.5 }}>{article.excerpt}</p>
                  <div className="d-flex justify-content-between align-items-center">
                    <small className="text-secondary">{article.author}</small>
                    <small className="text-secondary">{article.readTime}</small>
                  </div>
                  <small className="text-secondary d-block mt-1">{article.date}</small>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export { TVNews };
