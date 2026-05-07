function WatchList() {
  return (
    <>
      {/* Sponsored Section */}
      {/* <div className="container border-light">
        <div className="row">
          <div className="col text-center mt-5">
            <img
              src="https://du-website.s3.ap-south-1.amazonaws.com/U01/Recruiter/Darshan%20University---20-07-2021-09-45-27.png"
              height="250"
              alt="Darshan University"
            />
            <div>
              <a href="https://www.darshan.ac.in/">
                <small>
                  sponsored <i className="bi bi-info-circle"></i>
                </small>
              </a>
            </div>
          </div>
        </div>
      </div> */}

      {/* Watchlist Header Section */}
      <div
        className="text-light mb-0"
        style={{ backgroundColor: "rgb(29, 28, 28)" }}
      >
        <div className="container">
          <div className="row">
            <div className="col">
              <h1 className="display-3 mt-3">
                <b>Your Watchlist</b>
              </h1>
            </div>

            <div className="col">
              <div className="d-flex justify-content-end align-items-center flex-wrap">
                <button
                  className="btn me-3"
                  style={{ backgroundColor: "rgb(29, 28, 28)", color: "white" }}
                >
                  <i className="bi bi-pen-fill"></i> Edit
                </button>

                <div className="form-check form-switch me-3">
                  <label htmlFor="flexSwitchCheckChecked">Public</label>
                  <input
                    className="form-check-input"
                    type="checkbox"
                    role="switch"
                    id="flexSwitchCheckChecked"
                    defaultChecked
                  />
                </div>

                <button
                  className="btn me-2"
                  style={{ backgroundColor: "rgb(29, 28, 28)", color: "white" }}
                >
                  <i className="bi bi-download"></i> Export
                </button>
                <button
                  className="btn"
                  style={{ backgroundColor: "rgb(29, 28, 28)", color: "white" }}
                >
                  <i className="bi bi-share-fill"></i>
                </button>
              </div>
              <div className="d-flex justify-content-end">
                <button
                  className="btn btn-warning w-100 w-md-50"
                  style={{
                    marginTop:"50px",
                    height: "40px",
                    borderRadius: "25px",
                    fontSize: "large",
                  }}
                >
                  + Create a new list
                </button>
              </div>
            </div>
          </div>

          <p className="mt-3 mb-3">
            Created by <b>Sneha</b> &nbsp;
            <small>
              <i className="bi bi-circle-fill"></i>
            </small>{" "}
            Created 1 day ago. &nbsp;
            <small>
              <i className="bi bi-circle-fill"></i>
            </small>{" "}
            Modified 1 day ago.
          </p>

          <p className="mt-4">
            Your Watchlist is the place to track the titles you want to watch.
            You can sort your Watchlist by the IMDb rating or popularity score
            and arrange your titles in the order you want to see them.
          </p>
        </div>
      </div>

      {/* Watchlist Body */}
      <div className="mt-0 bg-light">
        <div className="container-fluid p-5">
          <div className="row">
            {/* Left Column - List */}
            <div className="col-lg-8 col-md-12">
              <div className="row mb-3">
                <div className="col-6 col-md-4 mt-3">1 Title</div>
                <div className="col-6 col-md-8 d-flex justify-content-end">
                  <label className="me-2">Sort by :</label>
                  <select className="form-select d-inline-block w-auto text-primary">
                    <option value="">List order</option>
                    <option value="">Alphabetical</option>
                    <option value="">IMDb Rating</option>
                    <option value="">Popularity</option>
                    <option value="">Number of ratings</option>
                    <option value="">Release Date</option>
                    <option value="">Runtime</option>
                    <option value="">Date added</option>
                    <option value="">Your rating</option>
                  </select>

                  <button className="btn ms-2">
                    <i className="bi bi-arrow-up"></i>
                  </button>
                  <button className="btn">
                    <i className="bi bi-list"></i>
                  </button>
                  <button className="btn">
                    <i className="bi bi-grid-3x3-gap-fill"></i>
                  </button>
                </div>
              </div>

              {/* Watchlist Card */}
              <div className="row">
                <div className="col-md-4 col-sm-6 col-12">
                  <div className="card border-0 shadow-lg p-3 mb-5 bg-body rounded h-100">
                    <img
                      src="https://m.media-amazon.com/images/M/MV5BNzhkMjFhOTItMTczNi00YWM1LTlhZjItOTc4OTA0OWVhZTIzXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
                      className="card-img-top img-fluid"
                      alt="Stree -2"
                    />
                    <div className="card-body">
                      <p className="card-text">
                        <i className="bi bi-star-fill text-warning"></i>{" "}
                        9.1(34k) &nbsp; &nbsp;
                        <i className="bi bi-star"></i>
                      </p>
                      <h5 className="card-title">1. Mahavtar Narsimha</h5>
                      <p className="card-text">2024 · 2h 10m</p>
                      <a href="#" className="btn btn-secondary text-light mt-3">
                        Watch Options
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Explore */}
            <div className="col-lg-4 col-md-12">
              <h2>
                <div className="line">.</div> More to Explore
              </h2>

              {/* Explore Cards */}
              {[
                {
                  title: "Your check_ins",
                  desc: "Updated 1 day ago",
                  img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVL6npwFuqf1H3kK3asO4eWRwxCsUZMwfLqKbN2XHS6zNuTW3bt6voQmkL4GovXxoBW18&usqp=CAU",
                },
                {
                  title: "Your Ratings",
                  desc: "Titles you have rated",
                  img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVL6npwFuqf1H3kK3asO4eWRwxCsUZMwfLqKbN2XHS6zNuTW3bt6voQmkL4GovXxoBW18&usqp=CAU",
                },
                {
                  title: "Your Watchlist",
                  desc: "Updated 2 hours ago",
                  img: "https://m.media-amazon.com/images/M/MV5BNzhkMjFhOTItMTczNi00YWM1LTlhZjItOTc4OTA0OWVhZTIzXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
                },
                {
                  title: "Your Watch history",
                  desc: "Titles you have watched",
                  img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVL6npwFuqf1H3kK3asO4eWRwxCsUZMwfLqKbN2XHS6zNuTW3bt6voQmkL4GovXxoBW18&usqp=CAU",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="border border-2 rounded-3 mt-4 p-3 d-flex justify-content-between align-items-center"
                  style={{ borderColor: "grey" }}
                >
                  <div>
                    <a className="specialA text-dark" href="#">
                      {item.title}
                    </a>
                    <div className="text-secondary">{item.desc}</div>
                  </div>
                  <img
                    className="shadow-sm bg-body rounded"
                    src={item.img}
                    height="70"
                    alt="LOGO"
                  />
                </div>
              ))}

              {/* Feedback */}
              <div
                className="border border-2 rounded-3 mt-5 p-3"
                style={{ borderColor: "grey" }}
              >
                <h3>Feedback</h3>
                <a className="specialA" href="#">
                  Tell us what you think about this feature
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export { WatchList };
