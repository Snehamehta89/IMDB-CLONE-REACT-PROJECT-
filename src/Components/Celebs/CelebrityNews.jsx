import { useState } from "react";

const newsItems = [
  {
    id: 1,
    celeb: "Pedro Pascal",
    img: "https://m.media-amazon.com/images/M/MV5BMjI2ODYxNjMxMl5BMl5BanBnXkFtZTgwNDYxNzcxMTE@._V1_FMjpg_UX1000_.jpg",
    title: "Pedro Pascal Joins Hands with Marvel for New Franchise",
    excerpt: "Pedro Pascal has signed on to star in a brand new Marvel project set in the MCU's Phase 5. The star of 'The Last of Us' spoke about his excitement in joining the universe.",
    date: "May 6, 2025",
    category: "Hollywood",
    hot: true,
  },
  {
    id: 2,
    celeb: "Zendaya",
    img: "https://m.media-amazon.com/images/M/MV5BNDkzZmFmYzctZWY4MC00NzU5LThmZWQtNzY0MmI3ZGI3NDliXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    title: "Zendaya Reveals Behind-the-Scenes of Dune: Part Three",
    excerpt: "In an exclusive interview, Zendaya lifts the veil on the production of the epic sci-fi trilogy's final chapter. Fans are in for an emotional experience.",
    date: "May 5, 2025",
    category: "Sci-Fi",
    hot: true,
  },
  {
    id: 3,
    celeb: "Tom Holland",
    img: "https://m.media-amazon.com/images/M/MV5BMTkzNjY3MDQtZDJiOC00MjgwLTg1YzEtMGE5NmM5NmVlMmRlXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    title: "Tom Holland Teases Spider-Man 4 Script is 'Incredible'",
    excerpt: "Tom Holland sat down for a chat and couldn't hide his excitement about the upcoming Spider-Man 4, calling the script the best one yet in the trilogy.",
    date: "May 4, 2025",
    category: "Marvel",
    hot: false,
  },
  {
    id: 4,
    celeb: "Florence Pugh",
    img: "https://m.media-amazon.com/images/M/MV5BMjQ3NjkwMzgxOF5BMl5BanBnXkFtZTgwNzMxMzkxNzM@._V1_FMjpg_UX1000_.jpg",
    title: "Florence Pugh Opens Up About Her Transformation for New Role",
    excerpt: "Florence Pugh underwent rigorous training for her new action thriller. She talks about the physical and emotional demands of the role.",
    date: "May 3, 2025",
    category: "Interviews",
    hot: false,
  },
  {
    id: 5,
    celeb: "Cillian Murphy",
    img: "https://m.media-amazon.com/images/M/MV5BNWYwMzkyMTUtMzA1ZC00OTgwLWEyMWMtZmNiNTYxNGIwNDIxXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    title: "Cillian Murphy Confirms Return as Tommy Shelby in Peaky Blinders Film",
    excerpt: "It's official. Cillian Murphy has confirmed production begins later this year on the highly anticipated Peaky Blinders movie. Fans rejoice!",
    date: "May 2, 2025",
    category: "TV",
    hot: true,
  },
  {
    id: 6,
    celeb: "Sydney Sweeney",
    img: "https://m.media-amazon.com/images/M/MV5BZDQ5ZGYxMGMtMDlhZC00MjQxLWI5ZGUtZWUxNmIxOGYzZTk4XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    title: "Sydney Sweeney Named Brand Ambassador for Luxury Fashion House",
    excerpt: "Rising Hollywood star Sydney Sweeney has been tapped as the global face for a renowned fashion brand, adding yet another feather to her already impressive cap.",
    date: "May 1, 2025",
    category: "Fashion",
    hot: false,
  },
];

const categories = ["All", "Hollywood", "Sci-Fi", "Marvel", "Interviews", "TV", "Fashion", "Awards"];

function CelebrityNews() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = newsItems.filter((n) => {
    const matchCat = activeCategory === "All" || n.category === activeCategory;
    const matchSearch = n.title.toLowerCase().includes(search.toLowerCase()) || n.celeb.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const featured = newsItems.find((n) => n.hot) || newsItems[0];

  return (
    <div style={{ backgroundColor: "rgb(29, 28, 28)", minHeight: "100vh", color: "white" }}>
      <div className="container py-5">
        {/* Header */}
        <div className="mb-5">
          <h6 className="text-secondary">IMDb News</h6>
          <div className="d-flex align-items-center gap-3 mb-2">
            <div className="line" />
            <h2 className="mb-0">Celebrity News</h2>
          </div>
          <p className="text-secondary">The latest celebrity interviews, news, and profiles.</p>
        </div>

        {/* Featured Article */}
        <div className="row mb-5 rounded overflow-hidden" style={{ border: "1px solid #333" }}>
          <div className="col-md-5 p-0">
            <img src={featured.img} alt={featured.celeb} className="w-100 h-100" style={{ objectFit: "cover", objectPosition: "top", minHeight: "300px" }} />
          </div>
          <div className="col-md-7 p-4" style={{ backgroundColor: "#1a1a1a" }}>
            <div className="d-flex gap-2 mb-3">
              <span className="badge" style={{ backgroundColor: "rgb(234,199,3)", color: "black" }}>FEATURED</span>
              <span className="badge" style={{ backgroundColor: "#e74c3c" }}>HOT</span>
            </div>
            <span className="text-secondary small">{featured.category}</span>
            <h3 className="my-2" style={{ lineHeight: 1.4 }}>{featured.title}</h3>
            <p className="text-secondary">{featured.excerpt}</p>
            <div className="d-flex align-items-center gap-3 mt-3">
              <img src={featured.img} alt={featured.celeb} style={{ width: "36px", height: "36px", borderRadius: "50%", objectFit: "cover" }} />
              <div>
                <div className="small fw-bold">{featured.celeb}</div>
                <div className="small text-secondary">{featured.date}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Search + Filter */}
        <div className="d-flex gap-3 mb-4 flex-wrap align-items-center">
          <div className="input-group" style={{ maxWidth: "300px" }}>
            <span className="input-group-text" style={{ backgroundColor: "#2a2a2a", border: "1px solid #444", color: "#888" }}>
              <i className="bi bi-search" />
            </span>
            <input
              type="text"
              className="form-control"
              placeholder="Search celebrities..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ backgroundColor: "#2a2a2a", border: "1px solid #444", color: "white" }}
            />
          </div>
          <div className="d-flex gap-2 flex-wrap">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setActiveCategory(c)}
                className="btn btn-sm rounded-pill"
                style={{
                  backgroundColor: activeCategory === c ? "rgb(234,199,3)" : "transparent",
                  color: activeCategory === c ? "black" : "white",
                  border: "1px solid " + (activeCategory === c ? "rgb(234,199,3)" : "#555"),
                  fontWeight: activeCategory === c ? "bold" : "normal",
                }}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* News Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-5 text-secondary">
            <i className="bi bi-search" style={{ fontSize: "2rem" }} />
            <p className="mt-3">No articles found.</p>
          </div>
        ) : (
          <div className="row g-4">
            {filtered.map((item) => (
              <div className="col-md-6 col-lg-4" key={item.id}>
                <div className="rounded overflow-hidden h-100" style={{ backgroundColor: "#1a1a1a", border: "1px solid #333", cursor: "pointer", transition: "border-color 0.2s" }}
                  onMouseEnter={(e) => (e.currentTarget.style.borderColor = "rgb(234,199,3)")}
                  onMouseLeave={(e) => (e.currentTarget.style.borderColor = "#333")}
                >
                  <div className="position-relative">
                    <img src={item.img} alt={item.celeb} className="w-100" style={{ height: "200px", objectFit: "cover", objectPosition: "top" }} />
                    {item.hot && <span className="badge position-absolute top-0 end-0 m-2" style={{ backgroundColor: "#e74c3c" }}>HOT</span>}
                  </div>
                  <div className="p-3">
                    <span className="badge mb-2" style={{ backgroundColor: "#2a2a2a", border: "1px solid #444", color: "#ccc", fontSize: "0.7rem" }}>{item.category}</span>
                    <h6 style={{ lineHeight: 1.4 }}>{item.title}</h6>
                    <p className="text-secondary small">{item.excerpt.substring(0, 100)}...</p>
                    <div className="d-flex align-items-center justify-content-between mt-2">
                      <div className="d-flex align-items-center gap-2">
                        <img src={item.img} alt={item.celeb} style={{ width: "28px", height: "28px", borderRadius: "50%", objectFit: "cover" }} />
                        <small className="text-secondary">{item.celeb}</small>
                      </div>
                      <small className="text-secondary">{item.date}</small>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export { CelebrityNews };
