import { useState } from "react";

const today = new Date();
const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];

const celebrities = [
  { id: 1, name: "Robert Downey Jr.", dob: `May 6, 1965`, age: 60, img: "https://m.media-amazon.com/images/M/MV5BMTcwNTQ3NDY1Nl5BMl5BanBnXkFtZTcwMzY0MTMyMw@@._V1_FMjpg_UX1000_.jpg", known: "Iron Man", nationality: "American" },
  { id: 2, name: "Orson Welles", dob: "May 6, 1915", age: 70, img: "https://m.media-amazon.com/images/M/MV5BMTY5NTY2MDc4MV5BMl5BanBnXkFtZTcwMjc0NzI1MQ@@._V1_FMjpg_UX1000_.jpg", known: "Citizen Kane", nationality: "American" },
  { id: 3, name: "Tom Hanks", dob: "July 9, 1956", age: 68, img: "https://m.media-amazon.com/images/M/MV5BMTQ2MjMwNDA3Nl5BMl5BanBnXkFtZTcwMTA2NDY3NQ@@._V1_FMjpg_UX1000_.jpg", known: "Forrest Gump", nationality: "American" },
  { id: 4, name: "Cate Blanchett", dob: "May 14, 1969", age: 56, img: "https://m.media-amazon.com/images/M/MV5BMjE3MTI5MzQ0NF5BMl5BanBnXkFtZTYwNzM2NTA1._V1_FMjpg_UX1000_.jpg", known: "Tar", nationality: "Australian" },
  { id: 5, name: "Meryl Streep", dob: "June 22, 1949", age: 75, img: "https://m.media-amazon.com/images/M/MV5BMTU4Mjc4NzI0MF5BMl5BanBnXkFtZTcwNDk2MDcyMQ@@._V1_FMjpg_UX1000_.jpg", known: "The Iron Lady", nationality: "American" },
  { id: 6, name: "Morgan Freeman", dob: "June 1, 1937", age: 87, img: "https://m.media-amazon.com/images/M/MV5BMTc0MDMyMzI2OF5BMl5BanBnXkFtZTcwMzM2OTk1MQ@@._V1_FMjpg_UX1000_.jpg", known: "Seven", nationality: "American" },
  { id: 7, name: "Joaquin Phoenix", dob: "October 28, 1974", age: 50, img: "https://m.media-amazon.com/images/M/MV5BYjk1NmViNjItNGMwMS00MWQxLThkOGMtNTAyZjc5MDAxMzFhXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg", known: "Joker", nationality: "American" },
  { id: 8, name: "Viola Davis", dob: "August 11, 1965", age: 59, img: "https://m.media-amazon.com/images/M/MV5BMjMwOTMxOTUyMV5BMl5BanBnXkFtZTcwMjU3NzMzNw@@._V1_FMjpg_UX1000_.jpg", known: "How to Get Away with Murder", nationality: "American" },
];

function BornToday() {
  const [selectedMonth, setSelectedMonth] = useState(today.getMonth());
  const [selectedDay, setSelectedDay] = useState(today.getDate());

  const displayDate = `${months[selectedMonth]} ${selectedDay}`;

  return (
    <div style={{ backgroundColor: "rgb(29, 28, 28)", minHeight: "100vh", color: "white" }}>
      <div className="container py-5">
        {/* Header */}
        <div className="mb-5">
          <h6 className="text-secondary">IMDb Celebs</h6>
          <div className="d-flex align-items-center gap-3 mb-2">
            <div className="line" />
            <h2 className="mb-0">Born Today</h2>
          </div>
          <p className="text-secondary">Celebrities celebrating their birthday on {displayDate}.</p>
        </div>

        {/* Date Picker */}
        <div className="p-4 rounded mb-5" style={{ backgroundColor: "#1a1a1a", border: "1px solid #333" }}>
          <h5 className="mb-3">Select a Date</h5>
          <div className="d-flex gap-3 flex-wrap align-items-center">
            <div>
              <label className="text-secondary small me-2">Month</label>
              <select
                className="form-select form-select-sm d-inline-block"
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(Number(e.target.value))}
                style={{ backgroundColor: "#2a2a2a", color: "white", border: "1px solid #444", width: "auto" }}
              >
                {months.map((m, i) => <option key={m} value={i}>{m}</option>)}
              </select>
            </div>
            <div>
              <label className="text-secondary small me-2">Day</label>
              <select
                className="form-select form-select-sm d-inline-block"
                value={selectedDay}
                onChange={(e) => setSelectedDay(Number(e.target.value))}
                style={{ backgroundColor: "#2a2a2a", color: "white", border: "1px solid #444", width: "auto" }}
              >
                {[...Array(31)].map((_, i) => <option key={i + 1} value={i + 1}>{i + 1}</option>)}
              </select>
            </div>
            <button className="btn btn-sm" style={{ backgroundColor: "rgb(234,199,3)", color: "black", fontWeight: "bold" }}>
              <i className="bi bi-search me-1" /> Find Birthdays
            </button>
          </div>
        </div>

        {/* Celebrities Grid */}
        <div className="d-flex align-items-center gap-3 mb-4">
          <div className="line" />
          <h3 className="mb-0">Born on {displayDate}</h3>
        </div>

        <div className="row g-4">
          {celebrities.map((celeb) => (
            <div className="col-md-6 col-lg-3" key={celeb.id}>
              <div
                className="rounded overflow-hidden text-center h-100"
                style={{ backgroundColor: "#1a1a1a", border: "1px solid #333", transition: "border-color 0.2s", cursor: "pointer" }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = "rgb(234,199,3)")}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = "#333")}
              >
                <img
                  src={celeb.img}
                  alt={celeb.name}
                  className="w-100"
                  style={{ height: "220px", objectFit: "cover", objectPosition: "top" }}
                />
                <div className="p-3">
                  <h6 className="mb-1">{celeb.name}</h6>
                  <small className="text-secondary d-block">{celeb.dob}</small>
                  <span
                    className="badge mt-2"
                    style={{ backgroundColor: "rgb(234,199,3)", color: "black", fontSize: "0.75rem" }}
                  >
                    🎂 Turns {celeb.age}
                  </span>
                  <p className="text-secondary small mt-2 mb-0">Known for: <em>{celeb.known}</em></p>
                  <p className="text-secondary small mb-0">{celeb.nationality}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export { BornToday };
