import { Outlet, Link } from "react-router-dom";
import { useState } from "react";

function Layout() {
  const languages = [
    { code: "en", label: "English", abbr: "EN" },
    { code: "hi", label: "Hindi", abbr: "HI" },
    { code: "fr", label: "French", abbr: "FR" },
    { code: "gu", label: "Gujarati", abbr: "GU" },
    { code: "es", label: "Spanish", abbr: "ES" },
    { code: "de", label: "German", abbr: "DE" },
    { code: "ja", label: "Japanese", abbr: "JA" },
  ];

  const [selectedLang, setSelectedLang] = useState(languages[0]);

  return (
    <>
      <div
        className="imdb-topbar"
        style={{ backgroundColor: "rgb(29, 28, 28)" }}
      >
        {/* Navbar Start */}
        <div className="container imdb-topbar-bar">
          <div className="imdb-topbar-inner">
            {/* Left: Logo + Menu */}
            <div className="imdb-topbar-left">
              <Link
                to="/Homepage"
                className="imdb-topbar-link imdb-logo-link"
              >
                <img src="./logo.jpg"
                  className="imdb-logo"
                 
                />
              </Link>

              <Link to="/Menu" className="imdb-topbar-link">
                <button className="imdb-nav-btn" type="button">
                  <i className="bi bi-list"></i>
                  <span className="imdb-nav-btn-text">Menu</span>
                </button>
              </Link>
            </div>

            {/* Center: Search */}
            <nav
              className="imdb-topbar-search"
              aria-label="Search IMDb"
            >
              <form className="imdb-search-form">
                <div className="input-group">
                  <span className="imdb-search-cat input-group-text">
                    ALL <i className="bi bi-caret-down-fill"></i>
                  </span>
                  <input
                    type="text"
                    className="form-control imdb-search-input"
                    placeholder="Search IMDb"
                  />
                  <button
                    className="imdb-search-btn"
                    type="submit"
                    aria-label="Search"
                  >
                    <i className="bi bi-search"></i>
                  </button>
                </div>
              </form>
            </nav>

            {/* Right: Pro, Watchlist, Sign in, Language */}
            <div className="imdb-topbar-right">
              <Link
                to="https://pro.imdb.com"
                target="_blank"
                rel="noreferrer"
                className="imdb-topbar-link"
              >
                <img
                  className="imdb-pro-logo"
                  src="https://m.media-amazon.com/images/M/MV5BNTUwOTA0YjgtNzBiMi00YzE1LTkyZjEtYzQ3YjAzNDAzMGY2XkEyXkFqcGdeQWplZmZscA@@._V1_.jpg"
                  alt="IMDb Pro"
                />
              </Link>

              <Link to="/WatchList" className="imdb-topbar-link">
                <button className="imdb-nav-btn" type="button">
                  <i className="bi bi-bookmark-plus-fill"></i>
                  <span className="imdb-nav-btn-text">Watchlist</span>
                </button>
              </Link>

              <Link to="/SignIn" className="imdb-topbar-link">
                <button className="imdb-nav-btn" type="button">
                  Sign in
                </button>
              </Link>

              <div className="dropdown imdb-lang-dropdown">
                <button
                  className="btn imdb-lang-btn dropdown-toggle"
                  type="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                  aria-label="Language select"
                >
                  {selectedLang.abbr}
                </button>

                <ul className="dropdown-menu imdb-lang-menu">
                  {languages.map((l) => (
                    <li key={l.code}>
                      <button
                        className={
                          "dropdown-item" +
                          (l.code === selectedLang.code ? " active" : "")
                        }
                        type="button"
                        data-bs-dismiss="dropdown"
                        onClick={() => setSelectedLang(l)}
                      >
                        {l.label} ({l.abbr})
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
        {/* Navbar Complete */}
      </div>

       <Outlet/>


        <div className="container text-light pt-3 pb-5"> {/* footer start */}
      <h3>Recently Viewed</h3>
      <p className="mt-5">You have no recently viewed pages</p>
      <div className="text-center">
        <button
          className="btn btn-warning"
          type="button"
          style={{ height: "40px", width: "20vw", borderRadius: "25px" }}
        >
          Sign in for more access
        </button>
      </div>

      <div className="row mt-5">
        {/* Social Media Section */}
        <div className="col">
          <div
            className="border border-secondary border-2 rounded-3 pt-3 text-center"
            style={{ width: "25vw", marginLeft: "15vw" }}
          >
            <h5>Follow IMDb on social</h5>
            <div className="row mt-4 mb-4">
              <div className="col">
                <button className="rounded-circle">
                  <i className="bi bi-tiktok"></i>
                </button>
              </div>
              <div className="col">
                <button className="rounded-circle">
                  <i className="bi bi-instagram"></i>
                </button>
              </div>
              <div className="col">
                <button className="rounded-circle">
                  <i className="bi bi-twitter-x"></i>
                </button>
              </div>
              <div className="col">
                <button className="rounded-circle">
                  <i className="bi bi-youtube"></i>
                </button>
              </div>
              <div className="col">
                <button className="rounded-circle">
                  <i className="bi bi-facebook"></i>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* IMDb App Section */}
        <div className="col">
          <div
            className="border border-secondary border-2 rounded-3 p-3"
            style={{ width: "25vw" }}
          >
            <div className="row">
              <div className="col">
                <h5>Get the IMDB app</h5>
                <p>For Android and iOS</p>
              </div>
              <div className="col-4">
                <img src="https://blog.tcea.org/wp-content/uploads/2022/05/qrcode_tcea.org-1.png" height="100px" alt="IMDb App" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Links Row 1 */}
      <div className="mt-4" style={{ marginLeft: "20vw" }}>
        <div className="linkEle">
          <Link to="">Help</Link>
        </div>
        <div className="linkEle">
          <Link to="">Site index</Link>
        </div>
        <div className="linkEle">
          <Link to="">IMDb Pro</Link>
        </div>
        <div className="linkEle">
          <Link to="">Box Office Mojo</Link>
        </div>
        <div className="linkEle">
          <Link to="">License IMDb Data</Link>
        </div>
      </div>

      {/* Links Row 2 */}
      <div className="mt-4" style={{ marginLeft: "10vw" }}>
        <div className="linkEle">
          <Link to="">Press room</Link>
        </div>
        <div className="linkEle">
          <Link to="">Advertising</Link>
        </div>
        <div className="linkEle">
          <Link to="">Jobs</Link>
        </div>
        <div className="linkEle">
          <Link to="">Conditions of Use</Link>
        </div>
        <div className="linkEle">
          <Link to="">Privacy Policy</Link>
        </div>
        <div className="linkEle">
          <Link to="">Your Ads Privacy Choices</Link>
        </div>
      </div>

      {/* Amazon Section */}
      <div className="text-center mt-5">
        an{" "}
        <img
          src="https://cdn.freebiesupply.com/logos/large/2x/amazon-dark-logo-black-and-white.png"
          alt="Amazon"
          height="60px"
        />{" "}
        company
      </div>

      <div className="text-secondary text-center mt-4">
        &copy; 1990-2025 by IMDb.com, Inc.
      </div>
    </div> 

    </>
  );
}

export {Layout};