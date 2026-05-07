import React, { useEffect, useState } from 'react'

function Homepage() {
  const [data,setData] = useState({});
  const [celebs, setCelebs] = useState({});
  useEffect(()=>{
    fetch("https://api.imdbapi.dev/titles")
    .then(res=>res.json())
    .then(res=>setData(res));

     fetch("https://api.imdbapi.dev/chart/starmeter")
      .then(res => res.json())
      .then(res => setCelebs(res));
  },[])



  return (
    <div className="container text-light">
      <div className="row">
        {/* Carousel Section */}
        <div className="col mt-5">
          <div
            id="carouselExampleCaptions"
            className="carousel slide carousel-fade imdb-hero-carousel"
            data-bs-ride="carousel"
            data-bs-interval="3500"
            data-bs-pause="hover"
            data-bs-touch="true"
            data-bs-keyboard="true"
            data-bs-wrap="true"
          >
            {/* Indicators */}
            <div className="carousel-indicators">
              <button
                type="button"
                data-bs-target="#carouselExampleCaptions"
                data-bs-slide-to="0"
                className="active"
                aria-current="true"
                aria-label="Slide 1"
              ></button>
              <button
                type="button"
                data-bs-target="#carouselExampleCaptions"
                data-bs-slide-to="1"
                aria-label="Slide 2"
              ></button>
              <button
                type="button"
                data-bs-target="#carouselExampleCaptions"
                data-bs-slide-to="2"
                aria-label="Slide 3"
              ></button>
            </div>

            {/* Carousel Inner */}
            <div className="carousel-inner">
              <div className="carousel-item active">
                <img
                  src="https://www.tallengestore.com/cdn/shop/products/Midway_2019_-_Hollywood_War_WW2_Original_Movie_Poster_f261718e-611c-4143-9a6c-9db2fa9bdf4d.jpg?v=1582782916"
                  className="d-block w-100 imdb-hero-image"
                  alt="..."
                />
                <div className="imdb-hero-caption" aria-hidden="true">
                  <div className="imdb-hero-caption-inner">
                    <h3>
                      <i className="bi bi-play-circle"></i> "Is This Thing On?"
                    </h3>
                    <h5 className="mb-0"></h5>
                    <p className="text-secondary mb-0">Watch the Trailer</p>
                    <p>
                      <i className="bi bi-hand-thumbs-up"></i> 308 &nbsp;&nbsp;
                      <i className="bi bi-heart-fill"></i> 86
                    </p>
                  </div>
                </div>
              </div>

              <div className="carousel-item">
                <img
                  src="https://anniehaydesign.weebly.com/uploads/9/5/4/6/95469676/landscape-poster-3_orig.jpg"
                  className="d-block w-100 imdb-hero-image"
                  alt="..."
                />
                <div className="imdb-hero-caption" aria-hidden="true">
                  <div className="imdb-hero-caption-inner">
                    <h3>
                      <i className="bi bi-play-circle"></i> "Is This Thing On?"
                    </h3>
                    <p className="text-secondary mb-0">Watch the Trailer</p>
                    <p>
                      <i className="bi bi-hand-thumbs-up"></i> 308 &nbsp;&nbsp;
                      <i className="bi bi-heart-fill"></i> 86
                    </p>
                  </div>
                </div>
              </div>

              <div className="carousel-item">
                <img
                  src="https://www.coffeeandcigarettes.co.uk/wp-content/uploads/2017/08/LandOfMine_CCWebsite_1600x900-1.jpg"
                  className="d-block w-100 imdb-hero-image"
                  alt="..."
                />
                <div className="imdb-hero-caption" aria-hidden="true">
                  <div className="imdb-hero-caption-inner">
                    <h3>
                      <i className="bi bi-play-circle"></i> "Is This Thing On?"
                    </h3>
                    <p className="text-secondary mb-0">Watch the Trailer</p>
                    <p>
                      <i className="bi bi-hand-thumbs-up"></i> 308 &nbsp;&nbsp;
                      <i className="bi bi-heart-fill"></i> 86
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Controls */}
            <button
              className="carousel-control-prev"
              type="button"
              data-bs-target="#carouselExampleCaptions"
              data-bs-slide="prev"
            >
              <span className="carousel-control-prev-icon" aria-hidden="true"></span>
              <span className="visually-hidden">Previous</span>
            </button>
            <button
              className="carousel-control-next"
              type="button"
              data-bs-target="#carouselExampleCaptions"
              data-bs-slide="next"
            >
              <span className="carousel-control-next-icon" aria-hidden="true"></span>
              <span className="visually-hidden">Next</span>
            </button>
          </div>
        </div>

        {/* Up Next Section */}
        <div className="col-4">
          <h4 className="text-warning mt-3">Up Next</h4>

          {[
            {
              img: "https://m.media-amazon.com/images/M/MV5BYWZlZWM0MzMtNWE2MC00Mzc0LWFkMDMtYWE0Y2RjOTZiM2VkXkEyXkFqcGc@._V1_QL75_UX190_CR0,0,190,281_.jpg",
              time: "34:33",
              title: `Meet IMDb's "stars to watch"`,
              desc: "Hear from these rising stars in Hollywood",
              likes: 431,
              hearts: 142,
            },
            {
              img: "https://m.media-amazon.com/images/M/MV5BNmYxYWQ2ZDYtMzM4Zi00ODQ4LTkyMTMtNjcxOGNmZjIyNjY5XkEyXkFqcGc@._V1_.jpg",
              time: "2:14",
              title: `"Is This Thing On?"`,
              desc: "Watch the Trailer",
              likes: 308,
              hearts: 86,
            },
            {
              img: "https://m.media-amazon.com/images/M/MV5BMDgzZDFmYmMtMmViMi00NDA2LWE5NzAtYmM3Nzg0MDg2YzRlXkEyXkFqcGc@._V1_.jpg",
              time: "0:57",
              title: "5 Must-See Amateur Detective Shows",
              desc: "Watch Now",
              likes: 247,
              hearts: 87,
            },
          ].map((item, index) => (
            <div
              className="row pt-4"
              style={{ backgroundColor: "rgb(11, 11, 11)" }}
              key={index}
            >
              <div className="col-3">
                <img
                  src={item.img}
                  height="120px"
                  style={{ borderRadius: "7px" }}
                  alt={item.title}
                />
              </div>
              <div className="col">
                <h3>
                  <i className="bi bi-play-circle"></i>
                  <sub> {item.time}</sub>
                </h3>
                <h5 className="mb-0">{item.title}</h5>
                <p className="text-secondary mb-0">{item.desc}</p>
                <p>
                  <i className="bi bi-hand-thumbs-up"></i> {item.likes} &nbsp;&nbsp;
                  <i className="bi bi-heart-fill"></i> {item.hearts}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Top Picks */}
      
          <div className="row mt-5 mb-5 carousel-container d-flex">
            <h2>
                <div className="line">.</div> Top Picks
                <i className="bi bi-caret-right-fill"></i>
            </h2>
            <p>&nbsp;TV shows and movies just for you</p>
            {   
                data.titles?.map((d)=>(
                    
                <div className="col mt-3">
                <div className="card" style={{width: "18rem",backgroundColor:"rgba(37, 37, 37, 1)"}}>
                    <img src={d.primaryImage.url} className="card-img-top" height="350px" alt="Image"/>
                    <div className="card-body">
                        <p className="card-text"><i className="bi bi-star-fill"></i>{d.titles?.credits}  &nbsp; &nbsp; <i className="bi bi-star"></i></p>
                        <h5 className="card-title">{d.primaryTitle}</h5>
                        <a href="#" className="btn btn-secondary text-light mt-3">Watch Options</a><br/><br/>
                        <a href="#"><button className="btn text-light bg-dark"><i className="bi bi-caret-right-fill"></i> Trailer</button></a>
                        <a href="#"><button className="btn text-light bg-dark"><i className="bi bi-info-circle"></i></button></a>
                    </div>
                </div>
            </div>
            ))  
            }
          </div>
          

      {/* Most Popular Celebrities */}
      <div className="row mt-5 mb-5">
        <h2>
          <div className="line">.</div> Most Popular Celebrities
          <i className="bi bi-caret-right-fill"></i>
        </h2>
        <p>&nbsp;TV shows and movies just for you</p>
        <div className="col">
                <div className="text-center">
                    <img src="https://m.media-amazon.com/images/M/MV5BMTg4ODM0MjI5NV5BMl5BanBnXkFtZTYwNDQ5NjM1._V1_.jpg" className="rounded-circle" height="250px" alt="Julie Deply"/>
                    <h5>Julie Deply</h5>
                </div>
            </div>
            <div className="col">
                <div className="text-center">
                    <img src="https://m.media-amazon.com/images/M/MV5BMTc0ODc3ODQ4OF5BMl5BanBnXkFtZTcwNzIxNzAyMg@@._V1_.jpg" className="rounded-circle" height="250px" alt="Terence Stamp"/>
                    <h5>Terence Stamp</h5>
                </div>
            </div>
            <div className="col">
                <div className="text-center">
                    <img src="https://m.media-amazon.com/images/M/MV5BMTg1MGE5OGUtNzk3OC00YTdkLWFmZjUtNTEwNzQ1NjU5NGFmXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" className="rounded-circle" height="250px" alt="Sydney Chandler"/>
                    <h5>Sydney Chandler</h5>
                </div>
            </div>
            <div className="col">
                <div className="text-center">
                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRACMuL51PBmiGgrJcpsYrSC6XtuwUu3Nuttg&s" className="rounded-circle" height="250px" alt="Emma Myers"/>
                    <h5>Emma Myers</h5>
                </div>
            </div>
            <div className="col">
                <div className="text-center">
                    <img src="https://m.media-amazon.com/images/M/MV5BNDQ5YTRkZjEtMzMwZS00NmYyLWE5MzMtN2Q1NTg2ODdlZWEyXkEyXkFqcGc@._V1_.jpg" className="rounded-circle" height="250px" alt="Zach regger"/>
                    <h5>Zach regger</h5>
                </div>
            </div>
            <div className="col">
                <div className="text-center">
                    <img src="https://m.media-amazon.com/images/M/MV5BMmU1YWU1NmMtMjAyMi00MjFiLWFmZmUtOTc1ZjI5ODkxYmQyXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" className="rounded-circle" height="250px" alt="Tom Cruise"/>
                    <h5>Tom Cruise</h5>
                </div>
            </div>
      </div>
    </div>
  )
}

export {Homepage};