import React, { useEffect, useState } from 'react'

function ReleaseCalendar() {
   const apiUrl = "https://api.imdbapi.dev/titles";
    const [data,setData] = useState({});
    useEffect(()=>{
      fetch(apiUrl).then(res=>res.json()).then(res=>setData(res));
    },[])
    return (
    <div className="bg-light">
      {/* main content start */}
      <div className="container border-2 pt-3">
        {/* Header */}
        <div className="mb-4">
          <h2 className="text-dark d-inline">Upcoming releases </h2>
          <div className="dropdown d-inline">
            <button
              className="btn btn-link text-primary dropdown-toggle p-0 fs-2 text-decoration-none"
              type="button"
              data-bs-toggle="dropdown"
            >
              United States
            </button>
            <ul className="dropdown-menu">
              <li>
                <a className="dropdown-item" href="#">
                  United States
                </a>
              </li>
              <li>
                <a className="dropdown-item" href="#">
                  United Kingdom
                </a>
              </li>
              <li>
                <a className="dropdown-item" href="#">
                  Canada
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Navigation Tabs */}
        <ul className="nav nav-tabs border-0 mb-4">
          <li className="nav-item">
            <a className="nav-link active text-primary border-0 border-bottom border-primary border-3 pb-2" href="#">
              MOVIE
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link text-muted border-0" href="#">
              TV
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link text-muted border-0" href="#">
              TV EPISODE
            </a>
          </li>
        </ul>

        {/* Date */}
        <h4 className="text-dark mb-4">Sep 05, 2025</h4>

        {/* Movie List */}
        <div className="list-group list-group-flush">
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
                <p className="mb-1 text-muted small">
                  <ul>
                  {
                    d.genres?.map((g)=>(
                      <li>{ g }</li>
                    ))
                  }
                  </ul>
                </p>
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
      </div>
      {/* main content end */}
    </div>
  );
}

export {ReleaseCalendar};