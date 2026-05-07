import {useState,useEffect} from 'react'

function BrowseMoviesByGenre() {
  const apiUrl = "https://api.imdbapi.dev/titles";
  const [data,setData] = useState({});
  useEffect(()=>{
  fetch(apiUrl).then(res=>res.json()).then(res=>setData(res));
  },[])
  return (
    <div className="container">
      {/* Banner */}
      <div className="row p-3 rounded-4">
        <img
          src="https://m.media-amazon.com/images/G/01/IMDb/Interests/IMDb_BrowseAll_640x200.jpg"
          alt="Image"
          height="300px"
        />
      </div>

      {/* Popular Interests */}
      <div className="row mt-3 text-light">
        <h2>
          <div className="line">.</div> Popular interests
        </h2>

        <div className="col">
          <div className="card bg-dark text-light" style={{ width: "18rem" }}>
            <img
              src="https://m.media-amazon.com/images/M/MV5BMTM2MzY1ODc1Nl5BMl5BanBnXkFtZTcwNTg4OTY3Nw@@._V1_QL75_UX2048_.jpg"
              className="card-img-top"
              alt="Image"
              height="160px"
            />
            <div className="card-body">
              <h3 className="card-img-overlay" style={{ marginTop: "110px" }}>
                <i className="bi bi-plus-circle-fill"></i>
              </h3>
              <p className="card-text">Superhero</p>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="card bg-dark text-light" style={{ width: "18rem" }}>
            <img
              src="https://m.media-amazon.com/images/M/MV5BMjIzMjE3MTI1NF5BMl5BanBnXkFtZTgwNzE3MTgyNDM@._V1_QL75_UX2048_.jpg"
              className="card-img-top"
              alt="Image"
              height="160px"
            />
            <div className="card-body">
              <h3 className="card-img-overlay" style={{ marginTop: "110px" }}>
                <i className="bi bi-plus-circle-fill"></i>
              </h3>
              <p className="card-text">Coming-of-age</p>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="card bg-dark text-light" style={{ width: "18rem" }}>
            <img
              src="https://m.media-amazon.com/images/M/MV5BZTQ1MmFmYmUtNWI4YS00YjJhLTk0YzgtZGM4ODQ4N2ZkYTAzXkEyXkFqcGc@._V1_QL75_UX1777_.jpg"
              className="card-img-top"
              alt="Image"
              height="160px"
            />
            <div className="card-body">
              <h3 className="card-img-overlay" style={{ marginTop: "110px" }}>
                <i className="bi bi-plus-circle-fill"></i>
              </h3>
              <p className="card-text">Slasher horror</p>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="card bg-dark text-light" style={{ width: "18rem" }}>
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_bJZSntGkD7UVn7DIN-sBVj-4Q4oQ91InSw&s"
              className="card-img-top"
              alt="Image"
              height="160px"
            />
            <div className="card-body">
              <h3 className="card-img-overlay" style={{ marginTop: "110px" }}>
                <i className="bi bi-plus-circle-fill"></i>
              </h3>
              <p className="card-text">Raunchy comedy</p>
            </div>
          </div>
        </div>
      </div>

      {/* Action Section */}
      <div className="row mt-5 text-light">
        <h2>
          <div className="line">.</div> Action
        </h2>

        <div className="col">
          <div className="card bg-dark text-light" style={{ width: "18rem" }}>
            <img
              src="https://m.media-amazon.com/images/M/MV5BNjNlOGE0ZmMtNTk2MC00NTBhLTg2Y2QtZjdkZjIwNjQzYzY3XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
              className="card-img-top"
              alt="Image"
              height="160px"
            />
            <div className="card-body">
              <h3 className="card-img-overlay" style={{ marginTop: "110px" }}>
                <i className="bi bi-plus-circle-fill"></i>
              </h3>
              <p className="card-text">Action</p>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="card bg-dark text-light" style={{ width: "18rem" }}>
            <img
              src="https://m.media-amazon.com/images/M/MV5BM2RkNmFkZTItODFkMS00Yjk5LTg2YTQtMGQ0Zjc0Mzk3ZGQ5XkEyXkFqcGc@._V1_QL75_UX1366_.jpg"
              className="card-img-top"
              alt="Image"
              height="160px"
            />
            <div className="card-body">
              <h3 className="card-img-overlay" style={{ marginTop: "110px" }}>
                <i className="bi bi-plus-circle-fill"></i>
              </h3>
              <p className="card-text">Action Epic</p>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="card bg-dark text-light" style={{ width: "18rem" }}>
            <img
              src="https://m.media-amazon.com/images/M/MV5BNmQ5YzZiMGQtNzUyYS00OTNkLWExZjgtOTQxOWZiMTY1ZmUxXkEyXkFqcGc@._V1_QL75_UX1914_.jpg"
              className="card-img-top"
              alt="Image"
              height="160px"
            />
            <div className="card-body">
              <h3 className="card-img-overlay" style={{ marginTop: "110px" }}>
                <i className="bi bi-plus-circle-fill"></i>
              </h3>
              <p className="card-text">B-Action</p>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="card bg-dark text-light" style={{ width: "18rem" }}>
            <img
              src="https://m.media-amazon.com/images/M/MV5BMTQ2Nzg5ODU5NV5BMl5BanBnXkFtZTcwMDk2NTkxNA@@._V1_QL75_UX2048_.jpg"
              className="card-img-top"
              alt="Image"
              height="160px"
            />
            <div className="card-body">
              <h3 className="card-img-overlay" style={{ marginTop: "110px" }}>
                <i className="bi bi-plus-circle-fill"></i>
              </h3>
              <p className="card-text">Car Action</p>
            </div>
          </div>
        </div>
      </div>

            {/* Animation Section */}
      <div className="row mt-5 text-light">
        <h2>
          <div className="line">.</div> Animation
        </h2>

        <div className="col">
          <div className="card bg-dark text-light" style={{ width: "18rem" }}>
            <img
              src="https://m.media-amazon.com/images/M/MV5BMjQwMzc3ODM4OV5BMl5BanBnXkFtZTgwMTE0MTUxMDI@._V1_QL75_UX3000_.jpg"
              className="card-img-top"
              alt="Image"
              height="160px"
            />
            <div className="card-body">
              <h3 className="card-img-overlay" style={{ marginTop: "110px" }}>
                <i className="bi bi-plus-circle-fill"></i>
              </h3>
              <p className="card-text">Adult Animation</p>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="card bg-dark text-light" style={{ width: "18rem" }}>
            <img
              src="https://m.media-amazon.com/images/M/MV5BMzI1NDk0MzEzN15BMl5BanBnXkFtZTcwOTE0MjIyNw@@._V1_QL75_UX2048_.jpg"
              className="card-img-top"
              alt="Image"
              height="160px"
            />
            <div className="card-body">
              <h3 className="card-img-overlay" style={{ marginTop: "110px" }}>
                <i className="bi bi-plus-circle-fill"></i>
              </h3>
              <p className="card-text">Animation</p>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="card bg-dark text-light" style={{ width: "18rem" }}>
            <img
              src="https://m.media-amazon.com/images/M/MV5BYTBhNGUyNTktYTlhYy00MzNkLThkMmQtYTZiNTNhZTMzYjcyXkEyXkFqcGc@._V1_QL75_UX1920_.jpg"
              className="card-img-top"
              alt="Image"
              height="160px"
            />
            <div className="card-body">
              <h3 className="card-img-overlay" style={{ marginTop: "110px" }}>
                <i className="bi bi-plus-circle-fill"></i>
              </h3>
              <p className="card-text">Computer Animation</p>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="card bg-dark text-light" style={{ width: "18rem" }}>
            <img
              src="https://m.media-amazon.com/images/M/MV5BMTcxNDM3OTMzOV5BMl5BanBnXkFtZTcwODYxMDIyNw@@._V1_.jpg"
              className="card-img-top"
              alt="Image"
              height="160px"
            />
            <div className="card-body">
              <h3 className="card-img-overlay" style={{ marginTop: "110px" }}>
                <i className="bi bi-plus-circle-fill"></i>
              </h3>
              <p className="card-text">Hand-drawn Animation</p>
            </div>
          </div>
        </div>
      </div>

      {/* Lifestyle Section */}
      <div className="row mt-5 text-light">
        <h2>
          <div className="line">.</div> Lifestyle
        </h2>

        <div className="col">
          <div className="card bg-dark text-light" style={{ width: "18rem" }}>
            <img
              src="https://m.media-amazon.com/images/M/MV5BMTk4Njg5ODg3NF5BMl5BanBnXkFtZTgwNTY2Mzk2NTM@._V1_QL75_UX2048_.jpg"
              className="card-img-top"
              alt="Image"
              height="160px"
            />
            <div className="card-body">
              <h3 className="card-img-overlay" style={{ marginTop: "110px" }}>
                <i className="bi bi-plus-circle-fill"></i>
              </h3>
              <p className="card-text">Beauty Makeover</p>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="card bg-dark text-light" style={{ width: "18rem" }}>
            <img
              src="https://m.media-amazon.com/images/M/MV5BMTU4MTUxNjU3MV5BMl5BanBnXkFtZTgwMTU5MzQxNjM@._V1_.jpg"
              className="card-img-top"
              alt="Image"
              height="160px"
            />
            <div className="card-body">
              <h3 className="card-img-overlay" style={{ marginTop: "110px" }}>
                <i className="bi bi-plus-circle-fill"></i>
              </h3>
              <p className="card-text">Cooking & food</p>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="card bg-dark text-light" style={{ width: "18rem" }}>
            <img
              src="https://m.media-amazon.com/images/M/MV5BYjlmNTI1ZjQtODhiOC00YjMyLWJhZmEtNzEwNzY1NzI3ZmEyXkEyXkFqcGc@._V1_QL75_UX1280_.jpg"
              className="card-img-top"
              alt="Image"
              height="160px"
            />
            <div className="card-body">
              <h3 className="card-img-overlay" style={{ marginTop: "110px" }}>
                <i className="bi bi-plus-circle-fill"></i>
              </h3>
              <p className="card-text">Home Improvement</p>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="card bg-dark text-light" style={{ width: "18rem" }}>
            <img
              src="https://m.media-amazon.com/images/M/MV5BNTM0OGJiMTEtNmFlYy00N2I3LWFmOTYtNWYwNjEzYWRkYjJhXkEyXkFqcGc@._V1_.jpg"
              className="card-img-top"
              alt="Image"
              height="160px"
            />
            <div className="card-body">
              <h3 className="card-img-overlay" style={{ marginTop: "110px" }}>
                <i className="bi bi-plus-circle-fill"></i>
              </h3>
              <p className="card-text">Lifestyle</p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}

export {BrowseMoviesByGenre};