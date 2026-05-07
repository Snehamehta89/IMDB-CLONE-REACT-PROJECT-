import { useState } from "react";
import { Link } from "react-router-dom";

const awards = [
  {
    id: 1,
    name: "Academy Awards (Oscars)",
    shortName: "Oscars",
    year: "2025 (97th)",
    date: "March 2, 2025",
    bestFilm: "Anora",
    img: "https://m.media-amazon.com/images/M/MV5BZjBjNTBlNjctMGEzMS00ZDY5LTk0MDgtMTU2NDJlZGM0Y2M5XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    icon: "🏆",
    color: "#FFD700",
    nominations: 532,
  },
  {
    id: 2,
    name: "Emmy Awards",
    shortName: "Emmys",
    year: "2024 (76th)",
    date: "January 15, 2024",
    bestFilm: "Succession",
    img: "https://m.media-amazon.com/images/M/MV5BMTkyODQzMDUtMWYwYy00ZmFlLWFhNjUtMjEwNzg0YjQxYjQ4XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    icon: "📺",
    color: "#C0C0C0",
    nominations: 284,
  },
  {
    id: 3,
    name: "Golden Globe Awards",
    shortName: "Golden Globes",
    year: "2025 (82nd)",
    date: "January 5, 2025",
    bestFilm: "The Brutalist",
    img: "https://m.media-amazon.com/images/M/MV5BOTczMTMxMjktMTE4YS00ZGY3LTk0MjAtMGY4NDcwZDRhMTc5XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    icon: "🌎",
    color: "#DAA520",
    nominations: 210,
  },
  {
    id: 4,
    name: "BAFTA Film Awards",
    shortName: "BAFTA",
    year: "2025 (78th)",
    date: "February 16, 2025",
    bestFilm: "Conclave",
    img: "https://m.media-amazon.com/images/M/MV5BYTdiMmY4YzUtZTc5MC00ZTg4LThjODktYmFiZWYzMDBlNWZjXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    icon: "🎭",
    color: "#9B59B6",
    nominations: 176,
  },
  {
    id: 5,
    name: "Screen Actors Guild Awards",
    shortName: "SAG Awards",
    year: "2025 (31st)",
    date: "February 23, 2025",
    bestFilm: "Oppenheimer Cast",
    img: "https://m.media-amazon.com/images/M/MV5BMDBmYTZjNjUtN2M1MS00MTQ2LTk2ODgtNzc2M2QyZGE5NTVjXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    icon: "🎬",
    color: "#E74C3C",
    nominations: 145,
  },
  {
    id: 6,
    name: "Directors Guild of America",
    shortName: "DGA Awards",
    year: "2025 (77th)",
    date: "February 8, 2025",
    bestFilm: "Sean Baker – Anora",
    img: "https://m.media-amazon.com/images/M/MV5BZjBjNTBlNjctMGEzMS00ZDY5LTk0MDgtMTU2NDJlZGM0Y2M5XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    icon: "🎥",
    color: "#3498DB",
    nominations: 80,
  },
];

const upcomingEvents = [
  { name: "MTV Movie & TV Awards 2025", date: "June 8, 2025", location: "Los Angeles, CA" },
  { name: "People's Choice Awards 2025", date: "July 12, 2025", location: "Santa Monica, CA" },
  { name: "Emmy Awards 2025 (77th)", date: "September 21, 2025", location: "Los Angeles, CA" },
  { name: "Saturn Awards 2025", date: "October 4, 2025", location: "Burbank, CA" },
  { name: "BAFTA 2026 (79th)", date: "February 2026", location: "London, UK" },
];

function AwardsCentral() {
  const [activeTab, setActiveTab] = useState("awards");

  return (
    <div style={{ backgroundColor: "rgb(29, 28, 28)", minHeight: "100vh", color: "white" }}>
      {/* Hero */}
      <div style={{ background: "linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #0a0a0a 100%)", borderBottom: "2px solid #333", padding: "50px 0" }}>
        <div className="container text-center">
          <h1 style={{ fontWeight: "900", fontSize: "2.5rem" }}>
            <span style={{ color: "rgb(234, 199, 3)" }}>🏆</span> Awards Central
          </h1>
          <p className="text-secondary mt-2">Your complete guide to film and television awards.</p>
        </div>
      </div>

      <div className="container py-5">
        {/* Tabs */}
        <div className="d-flex gap-3 mb-5">
          {["awards", "upcoming"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="btn"
              style={{
                backgroundColor: activeTab === tab ? "rgb(234, 199, 3)" : "#1a1a1a",
                color: activeTab === tab ? "black" : "white",
                border: "1px solid " + (activeTab === tab ? "rgb(234,199,3)" : "#333"),
                fontWeight: activeTab === tab ? "bold" : "normal",
                borderRadius: "4px",
              }}
            >
              {tab === "awards" ? "🏆 Major Awards" : "📅 Upcoming Events"}
            </button>
          ))}
        </div>

        {activeTab === "awards" && (
          <>
            <div className="d-flex align-items-center gap-3 mb-4">
              <div className="line" />
              <h3 className="mb-0">Major Awards 2024–2025</h3>
            </div>
            <div className="row g-4">
              {awards.map((award) => (
                <div className="col-md-6 col-lg-4" key={award.id}>
                  <div className="rounded overflow-hidden h-100" style={{ backgroundColor: "#1a1a1a", border: `1px solid ${award.color}33` }}>
                    <div className="position-relative">
                      <img src={award.img} alt={award.bestFilm} className="w-100" style={{ height: "160px", objectFit: "cover", opacity: 0.6 }} />
                      <div className="position-absolute top-0 start-0 w-100 h-100" style={{ background: `linear-gradient(transparent, rgba(0,0,0,0.9))` }} />
                      <div className="position-absolute top-0 end-0 m-3" style={{ fontSize: "2rem" }}>{award.icon}</div>
                      <div className="position-absolute bottom-0 start-0 p-3">
                        <h5 className="mb-0" style={{ color: award.color }}>{award.shortName}</h5>
                        <small className="text-secondary">{award.year}</small>
                      </div>
                    </div>
                    <div className="p-3">
                      <h6 className="text-secondary small mb-1">{award.date}</h6>
                      <div className="d-flex justify-content-between align-items-center">
                        <div>
                          <div className="small text-secondary">Best Film / Show</div>
                          <div className="fw-bold" style={{ color: award.color }}>{award.bestFilm}</div>
                        </div>
                        <div className="text-end">
                          <div className="small text-secondary">Nominations</div>
                          <div className="fw-bold">{award.nominations}</div>
                        </div>
                      </div>
                      {award.shortName === "Oscars" && (
                        <Link to="/awards/Oscars" className="btn btn-sm w-100 mt-3" style={{ backgroundColor: award.color, color: "black", fontWeight: "bold" }}>
                          View Full Results →
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {activeTab === "upcoming" && (
          <>
            <div className="d-flex align-items-center gap-3 mb-4">
              <div className="line" />
              <h3 className="mb-0">Upcoming Awards Events</h3>
            </div>
            <div className="row g-3">
              {upcomingEvents.map((ev, i) => (
                <div className="col-12" key={i}>
                  <div className="d-flex align-items-center gap-4 p-4 rounded" style={{ backgroundColor: "#1a1a1a", border: "1px solid #333" }}>
                    <div className="text-center" style={{ minWidth: "60px" }}>
                      <i className="bi bi-calendar-event" style={{ fontSize: "1.8rem", color: "rgb(234,199,3)" }} />
                    </div>
                    <div className="flex-grow-1">
                      <h5 className="mb-1">{ev.name}</h5>
                      <small className="text-secondary">
                        <i className="bi bi-calendar me-1" />{ev.date} &bull; <i className="bi bi-geo-alt me-1" />{ev.location}
                      </small>
                    </div>
                    <span className="badge rounded-pill" style={{ backgroundColor: "rgb(234,199,3)", color: "black" }}>Upcoming</span>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export { AwardsCentral };
