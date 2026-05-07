import {useState,useEffect} from 'react'

function Top250Movies() {
  const apiUrl = "https://api.imdbapi.dev/titles";
      const [data,setData] = useState({});
      useEffect(()=>{
        fetch(apiUrl).then(res=>res.json()).then(res=>setData(res));
      },[])
  return (
    <div>
      <div className="container border-2 pt-5 bg-light">
        <div className="row pb-5">
          {/* Left section */}
          <div className="col-7">
            <h3>IMDb Charts</h3>
            <h2>
              <div className="line">.</div> IMDb Top 250 movies
            </h2>
            <h5 className="text-secondary">As rated by regular IMDb voters.</h5>

            <div className="row mt-5">
              <div className="col" style={{ marginLeft: "10vw" }}>
                <h5>250 titles</h5>
              </div>
              <div className="col">
                <button className="btn">
                  <h2>
                    <i className="bi bi-list-ul"></i>
                  </h2>
                </button>
                <button className="btn">
                  <h2>
                    <i className="bi bi-list"></i>
                  </h2>
                </button>
                <button className="btn">
                  <h2>
                    <i className="bi bi-grid-3x3-gap-fill"></i>
                  </h2>
                </button>
                <br />
                <br />

                <label>Sort by : </label>
                <select className="text-primary">
                  <option value="">Ranking</option>
                  <option value="">IMDb Rating</option>
                  <option value="">Release Date</option>
                  <option value="">Popularity</option>
                  <option value="">Number of ratings</option>
                  <option value="">Alphabetical</option>
                  <option value="">Runtime</option>
                </select>
                <h2 style={{ display: "inline-block" }}>
                  <i className="bi bi-arrow-up"></i>
                </h2>
              </div>
            </div>

            {/* Movie List (example repeated entries) */}
            {
              data.titles?.map((d)=>(
                <div className="list-group-item border-0 border-bottom py-3">
              <div className="row align-items-center">
                <div className="col-auto">
                  <img
                    src={d.primaryImage.url}
                    alt="Image"
                    className="rounded"
                    style={{ width: "60px", height: "90px", objectFit: "cover" }}
                  />
                </div>
                <div className="col">
                  <h5 className="mb-1 text-dark">{d.primaryTitle}(2025)</h5>
                  <h4>
                  <i className="bi bi-star-fill starYellow"></i> 9.3 (3.1M)
                </h4>
                <button className="btn">
                  <i className="bi bi-star text-primary"></i> Rate
                </button>
                <button className="btn">
                  <i className="bi bi-eye text-primary"></i> Mark as watched
                </button>
                </div>
                <div className="col-auto">
                  <button className="btn btn-link text-muted p-0">
                    <h2>
                      <i className="bi bi-bookmark-plus"></i>
                    </h2>
                  </button>
                </div>
              </div>
            </div>
              ))
          }
          </div>

          {/* Right section */}
          <div className="col ms-5">
            <h4 style={{ marginLeft: "350px" }} className="text-secondary">
              Share <i className="bi bi-share-fill"></i>
            </h4>

            <h3>
              <div className="line">.</div> More to explore
            </h3>
            <h3>Charts</h3>

            <div className="specialA mt-5">
              <h3>
                <a href="#" style={{ color: "black" }}>
                  Top Box Office (US) <i className="bi bi-caret-right-fill"></i>
                </a>
              </h3>
              <p>From the past weekend</p>
              <h3>
                <a href="#" style={{ color: "black" }}>
                  Most Popular Movies <i className="bi bi-caret-right-fill"></i>
                </a>
              </h3>
              <p>As determined by IMDb users</p>
              <h3>
                <a href="#" style={{ color: "black" }}>
                  Top Rated English movies{" "}
                  <i className="bi bi-caret-right-fill"></i>
                </a>
              </h3>
              <p>English-language movies as rated by IMDb users</p>
              <h3>
                <a href="#" style={{ color: "black" }}>
                  Most Popular TV shows <i className="bi bi-caret-right-fill"></i>
                </a>
              </h3>
              <p>As determined by IMDb users</p>
              <h3>
                <a href="#" style={{ color: "black" }}>
                  Top 250 TV shows <i className="bi bi-caret-right-fill"></i>
                </a>
              </h3>
              <p>Top 250 as rated by IMDb Users</p>
              <h3>
                <a href="#" style={{ color: "black" }}>
                  Lowest rated movies <i className="bi bi-caret-right-fill"></i>
                </a>
              </h3>
              <p>Bottom 100 as voted by IMDb users</p>
              <h3>
                <a href="#" style={{ color: "black" }}>
                  Most popular celebs <i className="bi bi-caret-right-fill"></i>
                </a>
              </h3>
              <p>As determined by IMDb users</p>
              <h3>
                <a href="#" style={{ color: "black" }}>
                  Movie news <i className="bi bi-caret-right-fill"></i>
                </a>
              </h3>

              {/* Cards */}
              {[...Array(5)].map((_, i) => (
                <div key={i} className="card mb-3" style={{ maxWidth: "540px" }}>
                  <div className="row g-0">
                    <div className="col-md-8">
                      <div className="card-body">
                        <p className="card-text">
                          Lorem ipsum, dolor sit amet consectetur adipisicing
                          elit. Dolores voluptates ipsum...
                        </p>
                        <p className="card-text">
                          <small className="text-muted">
                            Last updated 3 mins ago
                          </small>
                        </p>
                      </div>
                    </div>
                    <div className="col-md-4 mt-2">
                      <img
                        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEuanSI_jysNcFK_kY6i5o-ztb6nXyrRNWiw&s"
                        className="img-fluid rounded-start"
                        alt="News"
                      />
                    </div>
                  </div>
                </div>
              ))}

              {/* Genres */}
              <h3>Top rated movies by genre</h3>
              {[
                "Action",
                "Adventure",
                "Animation",
                "Biography",
                "Comedy",
                "Crime",
                "Documentary",
                "Drama",
                "Family",
                "Fantasy",
                "Film-Noir",
                "History",
                "Horror",
                "Music",
                "Musical",
                "Mystery",
                "Romance",
                "Sci-Fi",
                "Short",
                "Sport",
                "Thriller",
                "War",
                "Western",
              ].map((genre) => (
                <button
                  key={genre}
                  type="button"
                  className="btn btn-outline-dark rounded-4 m-2"
                >
                  {genre}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export {Top250Movies}
