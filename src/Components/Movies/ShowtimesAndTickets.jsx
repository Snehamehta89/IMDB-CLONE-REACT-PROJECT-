import React from "react";

function  ShowtimesAndTickets()  {
  return (
    <div style={{backgroundColor : "White" , color : "black"}}>
      {/* Theaters Section */}
      <section>
        <h2>
          <span style={{ color: "#ffc107" }}>|</span> Theaters <small>19</small> &gt;
        </h2>
        <div style={{ display: "flex", gap: "1rem", marginBottom: "1rem" }}>
          <div
            style={{
              border: "1px solid #ccc",
              borderRadius: "6px",
              padding: "0.75rem",
              width: "300px",
            }}
          >
            <div>
              <span>♡</span>{" "}
              <strong>INOX Rajkot R World Rajkot</strong> &gt;
            </div>
            <p style={{ fontSize: "0.85rem", color: "#555" }}>
              Old Dharam Cinema Building Kasturba Road, Rajkot GJ...
            </p>
            <small>
              <span>📍</span> 1 mile 093761 93709
            </small>
          </div>
          <div
            style={{
              border: "1px solid #ccc",
              borderRadius: "6px",
              padding: "0.75rem",
              width: "300px",
            }}
          >
            <div>
              <span>♡</span>{" "}
              <strong>INOX Reliance Mega Mall Rajkot</strong> &gt;
            </div>
            <p style={{ fontSize: "0.85rem", color: "#555" }}>
              2nd Floor Reliance Mall 150 Feet Ring Road, Rajkot GJ...
            </p>
            <small>
              <span>📍</span> 1 mile 080802 11111
            </small>
          </div>
          <button style={{ width: "40px" }}>&gt;</button>
        </div>
      </section>

      {/* Movies Near You Section */}
      <section>
        <h2>
          <span style={{ color: "#ffc107" }}>|</span> Movies near you
        </h2>
        <p>10 titles</p>
        <div style={{ marginBottom: "1rem" }}>
          <button style={{ backgroundColor: "#0366d6", color: "white", borderRadius: "12px", padding: "0.5rem 1rem", border: "none", cursor: "pointer" }}>
            &#x2601;
          </button>
          <span style={{ marginLeft: "0.5rem" }}>Sort by </span>
          <button style={{ background: "none", border: "none", color: "#0366d6", cursor: "pointer" }}>
            Popularity ▼
          </button>
          <button style={{ background: "none", border: "none", cursor: "pointer" }}>
            ↑
          </button>
        </div>
        {/* Movie List */}
        <ul style={{ listStyleType: "none", paddingLeft: 0 }}>
          {/* Movie Item 1 */}
          <li style={{ display: "flex", alignItems: "center", marginBottom: "1rem", borderBottom: "1px solid #ccc", paddingBottom: "1rem" }}>
            <img
              src="https://m.media-amazon.com/images/M/MV5BMTEzMGEzNzktZjNjOS00MGYxLTkzYmMtYTgxZWQ3MzBjNDhhXkEyXkFqcGdeQXVyODY0NTEzOTY@._V1_.jpg"
              alt="Param Sundari"
              style={{ width: "80px", height: "115px", borderRadius: "8px", marginRight: "1rem" }}
            />
            <div style={{ flex: 1 }}>
              <h3><strong>Param Sundari</strong></h3>
              <div>2025  2h 32m  Not Rated</div>
              <div>
                <span style={{ color: "#f0c14b" }}>★</span> 6.1 (37K){" "}
                <button style={{ cursor: "pointer", color: "#0066c0", background: "none", border: "none" }}>Rate</button>{" "}
                <button style={{ cursor: "pointer", color: "#0066c0", background: "none", border: "none" }}>Mark as watched</button>
              </div>
            </div>
            <button style={{ background: "none", border: "none", color: "#0066c0", fontSize: "20px" }}>ℹ</button>
          </li>

          {/* Movie Item 2 */}
          <li style={{ display: "flex", alignItems: "center", marginBottom: "1rem", borderBottom: "1px solid #ccc", paddingBottom: "1rem" }}>
            <img
              src="https://m.media-amazon.com/images/M/MV5BY2E1M2ZmYWItM2NhZi00ZjFmLTk2ZDUtNDI5YTMyYmJhYWJkXkEyXkFqcGdeQXVyODY0NTEzOTY@._V1_.jpg"
              alt="The Conjuring: Last Rites"
              style={{ width: "80px", height: "115px", borderRadius: "8px", marginRight: "1rem" }}
            />
            <div style={{ flex: 1 }}>
              <h3><strong>The Conjuring: Last Rites</strong></h3>
              <div>2025  2h 15m  R <span style={{backgroundColor: '#f7b500', color:'white', borderRadius:'2px', padding:'0 4px', fontWeight:'bold', marginLeft:'0.3rem'}}>54</span> Metascore</div>
              <div>
                <span style={{ color: "#f0c14b" }}>★</span> 6.5 (11K){" "}
                <button style={{ cursor: "pointer", color: "#0066c0", background: "none", border: "none" }}>Rate</button>{" "}
                <button style={{ cursor: "pointer", color: "#0066c0", background: "none", border: "none" }}>Mark as watched</button>
              </div>
            </div>
            <button style={{ background: "none", border: "none", color: "#0066c0", fontSize: "20px" }}>ℹ</button>
          </li>

          {/* Movie Item 3 */}
          <li style={{ display: "flex", alignItems: "center", marginBottom: "1rem", borderBottom: "1px solid #ccc", paddingBottom: "1rem" }}>
            <img
              src="https://m.media-amazon.com/images/M/MV5BOWQ5YjZlYjItMzUxMi00YmI1LTgzZTMtNWFlMzJiNDU0YWJjXkEyXkFqcGdeQXVyNjkwNzQ3NzE@._V1_.jpg"
              alt="Mahavatar Narsimha"
              style={{ width: "80px", height: "115px", borderRadius: "8px", marginRight: "1rem" }}
            />
            <div style={{ flex: 1 }}>
              <h3><strong>Mahavatar Narsimha</strong></h3>
              <div>2024  2h 10m  Not Rated</div>
              <div>
                <span style={{ color: "#f0c14b" }}>★</span> 9.1 (35K){" "}
                <button style={{ cursor: "pointer", color: "#0066c0", background: "none", border: "none" }}>Rate</button>{" "}
                <button style={{ cursor: "pointer", color: "#0066c0", background: "none", border: "none" }}>Mark as watched</button>
              </div>
            </div>
            <button style={{ background: "none", border: "none", color: "#0066c0", fontSize: "20px" }}>ℹ</button>
          </li>
        </ul>
      </section>

      {/* Advertisement */}
      <aside style={{ marginTop: "2rem" }}>
        <img
          src="https://m.media-amazon.com/images/M/MV5BYmIyODU1ZDItYzA3YS00NzU1LThjMDAtZjViN2E5ZTgxODQwXkEyXkFqcGdeQXVyNjc5NjQzMjk@._V1_.jpg"
          alt="Downton Abbey The Grand Finale"
          style={{ maxWidth: "300px", width: "100%", borderRadius: "8px" }}
        />
        <p style={{ fontSize: "0.75rem", color: "#666" }}>Sponsored ℹ</p>
      </aside>

      {/* More to Explore */}
      <section>
        <h2>
          <span style={{ color: "#ffc107" }}>|</span> More to explore
        </h2>
        <div>
          <strong>Coming soon &gt;</strong>
          <p style={{ color: "#888" }}>Calendar of upcoming releases</p>
        </div>
      </section>
    </div>
  );
};

export {ShowtimesAndTickets};