function TopBoxOffice() {
  return (
    <div>
      <div className="container border-2 pt-5 bg-light">
        <div className="row pb-5">
          {/* Left Section */}
          <div className="col-7">
            <h3>IMDb Charts</h3>
            <h2>
              <div className="line">.</div> Top Box Office
            </h2>
            <h5 className="text-secondary">As rated by regular IMDb voters.</h5>

            <div className="row mt-5">
              <div className="col" style={{ marginLeft: "10vw" }}>
                <h5>10 titles</h5>
              </div>
              <div className="col">
                <button className="btn">
                  <h2><i className="bi bi-list-ul"></i></h2>
                </button>
                <button className="btn">
                  <h2><i className="bi bi-list"></i></h2>
                </button>
                <button className="btn">
                  <h2><i className="bi bi-grid-3x3-gap-fill"></i></h2>
                </button>
                <br /><br />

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

            {/* Movies List */}
            <div className="border border-3">

              {/* Movie 1 */}
                <div class="row p-3">
                            <div class="col-2">
                                <img src="https://m.media-amazon.com/images/M/MV5BNTBhNWJjZWItYzY3NS00M2NkLThmOWYtYTlmNzBmN2UxZWFjXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" height="130px" alt=""/>
                            </div>
                            <div class="col">
                                <h5><b>1. The Shawshank redemption</b></h5>
                                <p>
                                    Weekend Gross : <b>$10 M</b><br/>
                                    Total Gross : <b>$139 M</b><br/>
                                    Weeks released : <b>4</b><br/>
                                </p>
                                
                                <h4><i class="bi bi-star-fill starYellow"></i>9.3 (3.1M)</h4>
                                <button class="btn"><i class="bi bi-star text-primary"></i> Rate</button>
                                <button class="btn"><i class="bi bi-eye text-primary"></i> Mark as watched</button>
                            </div>
                    <div class="col-1 pt-5">
                        <h3 class="text-primary"><i class="bi bi-info-circle"></i></h3>          
                    </div>
                </div>

              {/* Movie 2 */}
              <div class="row p-3">
                            <div class="col-2">
                                <img src="https://m.media-amazon.com/images/M/MV5BNTBhNWJjZWItYzY3NS00M2NkLThmOWYtYTlmNzBmN2UxZWFjXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" height="130px" alt=""/>
                            </div>
                            <div class="col">
                                <h5><b>1. The Shawshank redemption</b></h5>
                                <p>
                                    Weekend Gross : <b>$10 M</b><br/>
                                    Total Gross : <b>$139 M</b><br/>
                                    Weeks released : <b>4</b><br/>
                                </p>
                                
                                <h4><i class="bi bi-star-fill starYellow"></i>9.3 (3.1M)</h4>
                                <button class="btn"><i class="bi bi-star text-primary"></i> Rate</button>
                                <button class="btn"><i class="bi bi-eye text-primary"></i> Mark as watched</button>
                            </div>
                    <div class="col-1 pt-5">
                        <h3 class="text-primary"><i class="bi bi-info-circle"></i></h3>          
                    </div>
                </div>

              {/* Movie 3 */}
              <div class="row p-3">
                            <div class="col-2">
                                <img src="https://m.media-amazon.com/images/M/MV5BNTBhNWJjZWItYzY3NS00M2NkLThmOWYtYTlmNzBmN2UxZWFjXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" height="130px" alt=""/>
                            </div>
                            <div class="col">
                                <h5><b>1. The Shawshank redemption</b></h5>
                                <p>
                                    Weekend Gross : <b>$10 M</b><br/>
                                    Total Gross : <b>$139 M</b><br/>
                                    Weeks released : <b>4</b><br/>
                                </p>
                                
                                <h4><i class="bi bi-star-fill starYellow"></i>9.3 (3.1M)</h4>
                                <button class="btn"><i class="bi bi-star text-primary"></i> Rate</button>
                                <button class="btn"><i class="bi bi-eye text-primary"></i> Mark as watched</button>
                            </div>
                    <div class="col-1 pt-5">
                        <h3 class="text-primary"><i class="bi bi-info-circle"></i></h3>          
                    </div>
                </div>

              {/* Movie 4 */}
              <div class="row p-3">
                            <div class="col-2">
                                <img src="https://m.media-amazon.com/images/M/MV5BNTBhNWJjZWItYzY3NS00M2NkLThmOWYtYTlmNzBmN2UxZWFjXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" height="130px" alt=""/>
                            </div>
                            <div class="col">
                                <h5><b>1. The Shawshank redemption</b></h5>
                                <p>
                                    Weekend Gross : <b>$10 M</b><br/>
                                    Total Gross : <b>$139 M</b><br/>
                                    Weeks released : <b>4</b><br/>
                                </p>
                                
                                <h4><i class="bi bi-star-fill starYellow"></i>9.3 (3.1M)</h4>
                                <button class="btn"><i class="bi bi-star text-primary"></i> Rate</button>
                                <button class="btn"><i class="bi bi-eye text-primary"></i> Mark as watched</button>
                            </div>
                    <div class="col-1 pt-5">
                        <h3 class="text-primary"><i class="bi bi-info-circle"></i></h3>          
                    </div>
                </div>

                <div class="row p-3">
                            <div class="col-2">
                                <img src="https://m.media-amazon.com/images/M/MV5BNTBhNWJjZWItYzY3NS00M2NkLThmOWYtYTlmNzBmN2UxZWFjXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" height="130px" alt=""/>
                            </div>
                            <div class="col">
                                <h5><b>1. The Shawshank redemption</b></h5>
                                <p>
                                    Weekend Gross : <b>$10 M</b><br/>
                                    Total Gross : <b>$139 M</b><br/>
                                    Weeks released : <b>4</b><br/>
                                </p>
                                
                                <h4><i class="bi bi-star-fill starYellow"></i>9.3 (3.1M)</h4>
                                <button class="btn"><i class="bi bi-star text-primary"></i> Rate</button>
                                <button class="btn"><i class="bi bi-eye text-primary"></i> Mark as watched</button>
                            </div>
                    <div class="col-1 pt-5">
                        <h3 class="text-primary"><i class="bi bi-info-circle"></i></h3>          
                    </div>
                </div>

                <div class="row p-3">
                            <div class="col-2">
                                <img src="https://m.media-amazon.com/images/M/MV5BNTBhNWJjZWItYzY3NS00M2NkLThmOWYtYTlmNzBmN2UxZWFjXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" height="130px" alt=""/>
                            </div>
                            <div class="col">
                                <h5><b>1. The Shawshank redemption</b></h5>
                                <p>
                                    Weekend Gross : <b>$10 M</b><br/>
                                    Total Gross : <b>$139 M</b><br/>
                                    Weeks released : <b>4</b><br/>
                                </p>
                                
                                <h4><i class="bi bi-star-fill starYellow"></i>9.3 (3.1M)</h4>
                                <button class="btn"><i class="bi bi-star text-primary"></i> Rate</button>
                                <button class="btn"><i class="bi bi-eye text-primary"></i> Mark as watched</button>
                            </div>
                    <div class="col-1 pt-5">
                        <h3 class="text-primary"><i class="bi bi-info-circle"></i></h3>          
                    </div>
                </div>

                <div class="row p-3">
                            <div class="col-2">
                                <img src="https://m.media-amazon.com/images/M/MV5BNTBhNWJjZWItYzY3NS00M2NkLThmOWYtYTlmNzBmN2UxZWFjXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" height="130px" alt=""/>
                            </div>
                            <div class="col">
                                <h5><b>1. The Shawshank redemption</b></h5>
                                <p>
                                    Weekend Gross : <b>$10 M</b><br/>
                                    Total Gross : <b>$139 M</b><br/>
                                    Weeks released : <b>4</b><br/>
                                </p>
                                
                                <h4><i class="bi bi-star-fill starYellow"></i>9.3 (3.1M)</h4>
                                <button class="btn"><i class="bi bi-star text-primary"></i> Rate</button>
                                <button class="btn"><i class="bi bi-eye text-primary"></i> Mark as watched</button>
                            </div>
                    <div class="col-1 pt-5">
                        <h3 class="text-primary"><i class="bi bi-info-circle"></i></h3>          
                    </div>
                </div>

                <div class="row p-3">
                            <div class="col-2">
                                <img src="https://m.media-amazon.com/images/M/MV5BNTBhNWJjZWItYzY3NS00M2NkLThmOWYtYTlmNzBmN2UxZWFjXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" height="130px" alt=""/>
                            </div>
                            <div class="col">
                                <h5><b>1. The Shawshank redemption</b></h5>
                                <p>
                                    Weekend Gross : <b>$10 M</b><br/>
                                    Total Gross : <b>$139 M</b><br/>
                                    Weeks released : <b>4</b><br/>
                                </p>
                                
                                <h4><i class="bi bi-star-fill starYellow"></i>9.3 (3.1M)</h4>
                                <button class="btn"><i class="bi bi-star text-primary"></i> Rate</button>
                                <button class="btn"><i class="bi bi-eye text-primary"></i> Mark as watched</button>
                            </div>
                    <div class="col-1 pt-5">
                        <h3 class="text-primary"><i class="bi bi-info-circle"></i></h3>          
                    </div>
                </div>

                <div class="row p-3">
                            <div class="col-2">
                                <img src="https://m.media-amazon.com/images/M/MV5BNTBhNWJjZWItYzY3NS00M2NkLThmOWYtYTlmNzBmN2UxZWFjXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" height="130px" alt=""/>
                            </div>
                            <div class="col">
                                <h5><b>1. The Shawshank redemption</b></h5>
                                <p>
                                    Weekend Gross : <b>$10 M</b><br/>
                                    Total Gross : <b>$139 M</b><br/>
                                    Weeks released : <b>4</b><br/>
                                </p>
                                
                                <h4><i class="bi bi-star-fill starYellow"></i>9.3 (3.1M)</h4>
                                <button class="btn"><i class="bi bi-star text-primary"></i> Rate</button>
                                <button class="btn"><i class="bi bi-eye text-primary"></i> Mark as watched</button>
                            </div>
                    <div class="col-1 pt-5">
                        <h3 class="text-primary"><i class="bi bi-info-circle"></i></h3>          
                    </div>
                </div>

                <div class="row p-3">
                            <div class="col-2">
                                <img src="https://m.media-amazon.com/images/M/MV5BNTBhNWJjZWItYzY3NS00M2NkLThmOWYtYTlmNzBmN2UxZWFjXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" height="130px" alt=""/>
                            </div>
                            <div class="col">
                                <h5><b>1. The Shawshank redemption</b></h5>
                                <p>
                                    Weekend Gross : <b>$10 M</b><br/>
                                    Total Gross : <b>$139 M</b><br/>
                                    Weeks released : <b>4</b><br/>
                                </p>
                                
                                <h4><i class="bi bi-star-fill starYellow"></i>9.3 (3.1M)</h4>
                                <button class="btn"><i class="bi bi-star text-primary"></i> Rate</button>
                                <button class="btn"><i class="bi bi-eye text-primary"></i> Mark as watched</button>
                            </div>
                    <div class="col-1 pt-5">
                        <h3 class="text-primary"><i class="bi bi-info-circle"></i></h3>          
                    </div>
                </div>

                <div class="row p-3">
                            <div class="col-2">
                                <img src="https://m.media-amazon.com/images/M/MV5BNTBhNWJjZWItYzY3NS00M2NkLThmOWYtYTlmNzBmN2UxZWFjXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" height="130px" alt=""/>
                            </div>
                            <div class="col">
                                <h5><b>1. The Shawshank redemption</b></h5>
                                <p>
                                    Weekend Gross : <b>$10 M</b><br/>
                                    Total Gross : <b>$139 M</b><br/>
                                    Weeks released : <b>4</b><br/>
                                </p>
                                
                                <h4><i class="bi bi-star-fill starYellow"></i>9.3 (3.1M)</h4>
                                <button class="btn"><i class="bi bi-star text-primary"></i> Rate</button>
                                <button class="btn"><i class="bi bi-eye text-primary"></i> Mark as watched</button>
                            </div>
                    <div class="col-1 pt-5">
                        <h3 class="text-primary"><i class="bi bi-info-circle"></i></h3>          
                    </div>
                </div>

                <div class="row p-3">
                            <div class="col-2">
                                <img src="https://m.media-amazon.com/images/M/MV5BNTBhNWJjZWItYzY3NS00M2NkLThmOWYtYTlmNzBmN2UxZWFjXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" height="130px" alt=""/>
                            </div>
                            <div class="col">
                                <h5><b>1. The Shawshank redemption</b></h5>
                                <p>
                                    Weekend Gross : <b>$10 M</b><br/>
                                    Total Gross : <b>$139 M</b><br/>
                                    Weeks released : <b>4</b><br/>
                                </p>
                                
                                <h4><i class="bi bi-star-fill starYellow"></i>9.3 (3.1M)</h4>
                                <button class="btn"><i class="bi bi-star text-primary"></i> Rate</button>
                                <button class="btn"><i class="bi bi-eye text-primary"></i> Mark as watched</button>
                            </div>
                    <div class="col-1 pt-5">
                        <h3 class="text-primary"><i class="bi bi-info-circle"></i></h3>          
                    </div>
                </div>

                <div class="row p-3">
                            <div class="col-2">
                                <img src="https://m.media-amazon.com/images/M/MV5BNTBhNWJjZWItYzY3NS00M2NkLThmOWYtYTlmNzBmN2UxZWFjXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" height="130px" alt=""/>
                            </div>
                            <div class="col">
                                <h5><b>1. The Shawshank redemption</b></h5>
                                <p>
                                    Weekend Gross : <b>$10 M</b><br/>
                                    Total Gross : <b>$139 M</b><br/>
                                    Weeks released : <b>4</b><br/>
                                </p>
                                
                                <h4><i class="bi bi-star-fill starYellow"></i>9.3 (3.1M)</h4>
                                <button class="btn"><i class="bi bi-star text-primary"></i> Rate</button>
                                <button class="btn"><i class="bi bi-eye text-primary"></i> Mark as watched</button>
                            </div>
                    <div class="col-1 pt-5">
                        <h3 class="text-primary"><i class="bi bi-info-circle"></i></h3>          
                    </div>
                </div>

                <div class="row p-3">
                            <div class="col-2">
                                <img src="https://m.media-amazon.com/images/M/MV5BNTBhNWJjZWItYzY3NS00M2NkLThmOWYtYTlmNzBmN2UxZWFjXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" height="130px" alt=""/>
                            </div>
                            <div class="col">
                                <h5><b>1. The Shawshank redemption</b></h5>
                                <p>
                                    Weekend Gross : <b>$10 M</b><br/>
                                    Total Gross : <b>$139 M</b><br/>
                                    Weeks released : <b>4</b><br/>
                                </p>
                                
                                <h4><i class="bi bi-star-fill starYellow"></i>9.3 (3.1M)</h4>
                                <button class="btn"><i class="bi bi-star text-primary"></i> Rate</button>
                                <button class="btn"><i class="bi bi-eye text-primary"></i> Mark as watched</button>
                            </div>
                    <div class="col-1 pt-5">
                        <h3 class="text-primary"><i class="bi bi-info-circle"></i></h3>          
                    </div>
                </div>

              

            </div>
          </div>

          {/* Right Section */}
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
                  Top Rated English movies <i className="bi bi-caret-right-fill"></i>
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

              {/* News Cards (repeat each manually if needed) */}
              <div className="card mb-3" style={{ maxWidth: "540px" }}>
                <div className="row g-0">
                  <div className="col-md-8">
                    <div className="card-body">
                      <p className="card-text">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Dolores voluptates ipsum...</p>
                      <p className="card-text"><small className="text-muted">Last updated 3 mins ago</small></p>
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

              {/* Genre Buttons */}
              <h3>Top rated movies by genre</h3>
              <button type="button" className="btn btn-outline-dark rounded-4 m-2">Action</button>
              <button type="button" className="btn btn-outline-dark rounded-4 m-2">Adventure</button>
              <button type="button" className="btn btn-outline-dark rounded-4 m-2">Animation</button>
              <button type="button" className="btn btn-outline-dark rounded-4 m-2">Biography</button>
              <button type="button" className="btn btn-outline-dark rounded-4 m-2">Comedy</button>
              <button type="button" className="btn btn-outline-dark rounded-4 m-2">Crime</button>
              <button type="button" className="btn btn-outline-dark rounded-4 m-2">Documentary</button>
              <button type="button" className="btn btn-outline-dark rounded-4 m-2">Drama</button>
              <button type="button" className="btn btn-outline-dark rounded-4 m-2">Family</button>
              <button type="button" className="btn btn-outline-dark rounded-4 m-2">Fantasy</button>
              <button type="button" className="btn btn-outline-dark rounded-4 m-2">Film-Noir</button>
              <button type="button" className="btn btn-outline-dark rounded-4 m-2">History</button>
              <button type="button" className="btn btn-outline-dark rounded-4 m-2">Horror</button>
              <button type="button" className="btn btn-outline-dark rounded-4 m-2">Music</button>
              <button type="button" className="btn btn-outline-dark rounded-4 m-2">Musical</button>
              <button type="button" className="btn btn-outline-dark rounded-4 m-2">Mystery</button>
              <button type="button" className="btn btn-outline-dark rounded-4 m-2">Romance</button>
              <button type="button" className="btn btn-outline-dark rounded-4 m-2">Sci-Fi</button>
              <button type="button" className="btn btn-outline-dark rounded-4 m-2">Short</button>
              <button type="button" className="btn btn-outline-dark rounded-4 m-2">Sport</button>
              <button type="button" className="btn btn-outline-dark rounded-4 m-2">Thriller</button>
              <button type="button" className="btn btn-outline-dark rounded-4 m-2">War</button>
              <button type="button" className="btn btn-outline-dark rounded-4 m-2">Western</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export {TopBoxOffice};