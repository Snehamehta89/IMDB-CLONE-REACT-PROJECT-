import { Link } from "react-router-dom";
function Menu() {
  return (
    <div className="container text-light" style={{ width: "65vw" }}>
      {/* Header Row */}
      <div className="row pt-3">
        <div className="col">
          <img
            src="./logo.jpg"
            height="50px"
          />
        </div>
        <div className="col-1">
          <Link to="/Homepage">
            <button
              style={{
                borderRadius: "100%",
                backgroundColor: "rgb(234, 199, 3)",
                height: "50px",
                width: "50px",
                border: "0px",
              }}
            >
              <i className="bi bi-x-lg" id="specialI"></i>
            </button>
          </Link>
        </div>
      </div>

      {/* First Row */}
      <div className="row mt-5">
        {/* Movies */}
        <div className="col">
          <h3 className="text-warning">
            <i className="bi bi-film text-warning"></i> Movies
          </h3>
          <div className="ms-4 mt-3">
            <div>
              <Link to="/movie/ReleaseCalendar">Release Calendar</Link>
            </div>
            <div>
              <Link to="/movie/Top250movies">Top 250 Movies</Link>
            </div>
            <div>
              <Link to="/movie/MostPopularMovies">Most popular movies</Link>
            </div>
            <div>
              <Link to="/movie/BrowseMoviesByGenre">
                Browse movies by genre
              </Link>
            </div>
            <div>
              <Link to="/TopBoxOffice">Top box office</Link>
            </div>
            <div>
              <Link to="/ShowtimesAndTickets">Showtimes & tickets</Link>
            </div>
            <div>
              <Link to="/celebs/CelebrityNews">Movie news</Link>
            </div>
            <div>
              <Link to="/movie/MostPopularMovies">India movie spotlight</Link>
            </div>
          </div>
        </div>

        {/* TV + Watch */}
        <div className="col">
          <div className="row">
            <div className="col">
              <h3 className="text-warning">
                <i className="bi bi-tv text-warning"></i> TV
              </h3>
              <div className="ms-4 mt-3">
                <div>
                  <Link to="/tv/WhatsOnTV">What's on TV & streaming</Link>
                </div>
                <div>
                  <Link to="/tv/Top250TVShows">Top 250 TV Shows</Link>
                </div>
                <div>
                  <Link to="/tv/MostPopularTVShows">Most popular TV shows</Link>
                </div>
                <div>
                  <Link to="/tv/BrowseTVShowsByGenre">Browse TV shows by genre</Link>
                </div>
                <div>
                  <Link to="/tv/TVNews">TV news</Link>
                </div>
              </div>
            </div>
          </div>

          <div className="row mt-5">
            <div className="col">
              <h3 className="text-warning">
                <i className="bi bi-collection-play-fill text-warning"></i> Watch
              </h3>
              <div className="ms-4 mt-3">
                <div>
                  <Link to="/watch/WhatToWatch">What to watch</Link>
                </div>
                <div>
                  <Link to="/watch/LatestTrailers">Latest Trailers</Link>
                </div>
                <div>
                  <Link to="/tv/WhatsOnTV">IMDb Originals</Link>
                </div>
                <div>
                  <Link to="/watch/WhatToWatch">IMDb Picks</Link>
                </div>
                <div>
                  <Link to="/watch/LatestTrailers">IMDb Spotlight</Link>
                </div>
                <div>
                  <Link to="/tv/BrowseTVShowsByGenre">Family entertainment guide</Link>
                </div>
                <div>
                  <Link to="/celebs/CelebrityNews">IMDbPodcasts</Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Awards & Events */}
        <div className="col">
          <h3 className="text-warning">
            <i className="bi bi-star-fill text-warning"></i> Awards & events
          </h3>
          <div className="ms-4 mt-3">
            <div>
              <Link to="/awards/Oscars">Oscars</Link>
            </div>
            <div>
              <Link to="/awards/AwardsCentral">Emmys</Link>
            </div>
            <div>
              <Link to="/awards/AwardsCentral">San Diego Comic-Con</Link>
            </div>
            <div>
              <Link to="/watch/WhatToWatch">Summer Watch Guide</Link>
            </div>
            <div>
              <Link to="/awards/AwardsCentral">Toronto Int&apos;l Film Festival</Link>
            </div>
            <div>
              <Link to="/celebs/MostPopularCelebs">IMDb Stars to Watch</Link>
            </div>
            <div>
              <Link to="/celebs/MostPopularCelebs">STARmeter Awards</Link>
            </div>
            <div>
              <Link to="/awards/AwardsCentral">Awards Central</Link>
            </div>
            <div>
              <Link to="/awards/AwardsCentral">Festival Central</Link>
            </div>
            <div>
              <Link to="/awards/AwardsCentral">All Events</Link>
            </div>
          </div>
        </div>
      </div>

      {/* Second Row */}
      <div className="row">
        {/* Celebs */}
        <div className="col">
          <h3 className="text-warning">
            <i className="bi bi-person-fill text-warning"></i> Celebs
          </h3>
          <div className="ms-4 mt-3">
            <div>
              <Link to="/celebs/BornToday">Born Today</Link>
            </div>
            <div>
              <Link to="/celebs/MostPopularCelebs">Most popular Celebs</Link>
            </div>
            <div>
              <Link to="/celebs/CelebrityNews">Celebrity News</Link>
            </div>
          </div>
        </div>

        {/* Community */}
        <div className="col-4 mb-5">
          <h3 className="text-warning">
            <i className="bi bi-globe-americas text-warning"></i> Community
          </h3>
          <div className="ms-4 mt-3">
            <div>
              <Link to="/Homepage">Help Center</Link>
            </div>
            <div>
              <Link to="/Homepage">Contributor Zone</Link>
            </div>
            <div>
              <Link to="/Homepage">Polls</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export {Menu};
