 function SignIn() {
  return (
    <div className="bg-light">
      <div className="container border-2 pt-5">
        <div className="row pb-5">
          {/* Left Column */}
          <div className="col">
            <h2>
              <div className="line" style={{ marginLeft: "10vw" }}>
                .
              </div>{" "}
              Sign in
            </h2>

            {/* Create Account */}
            <div className="d-grid gap-2 col-6 mx-auto mt-4">
              <button
                className="btn btn-warning"
                type="button"
                style={{ borderRadius: "25px" }}
              >
                Create an account
              </button>
            </div>

            {/* Divider */}
            <div className="text-center mt-3">----------or----------</div>

            {/* IMDb Sign In */}
            <div className="d-grid gap-2 col-6 mx-auto mt-4">
              <button
                className="btn btn-light border border-dark"
                type="button"
                style={{ borderRadius: "25px" }}
              >
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/IMDB_Logo_2016.svg/575px-IMDB_Logo_2016.svg.png"
                  alt="IMDb LOGO"
                  height="20px"
                />
                <b className="ms-3">Sign in with IMDb</b>
              </button>
            </div>

            {/* Amazon Sign In */}
            <div className="d-grid gap-2 col-6 mx-auto mt-4">
              <button
                className="btn btn-light border border-dark"
                type="button"
                style={{ borderRadius: "25px" }}
              >
                <img
                  src="https://static.vecteezy.com/system/resources/thumbnails/014/018/561/small_2x/amazon-logo-on-transparent-background-free-vector.jpg"
                  alt="Amazon LOGO"
                  height="20px"
                />
                <b className="ms-3">Sign in with Amazon</b>
              </button>
            </div>

            {/* Google Sign In */}
            <div className="d-grid gap-2 col-6 mx-auto mt-4">
              <button
                className="btn btn-light border border-dark"
                type="button"
                style={{ borderRadius: "25px" }}
              >
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/1200px-Google_%22G%22_logo.svg.png"
                  alt="Google LOGO"
                  height="20px"
                />
                <b className="ms-3">Sign in with Google</b>
              </button>
            </div>

            {/* Apple Sign In */}
            <div className="d-grid gap-2 col-6 mx-auto mt-4">
              <button
                className="btn btn-light border border-dark"
                type="button"
                style={{ borderRadius: "25px" }}
              >
                <img
                  src="https://1000logos.net/wp-content/uploads/2017/02/Apple-Logosu.png"
                  alt="Apple LOGO"
                  height="20px"
                />
                <b className="ms-3">Sign in with Apple</b>
              </button>
            </div>

            {/* Disclaimer */}
            <div
              className="mt-4"
              style={{ width: "25vw", marginLeft: "10vw" }}
            >
              By signing in, you agree to IMDb's Conditions of Use and Privacy
              Policy.
            </div>
          </div>

          {/* Right Column */}
          <div className="col">
            <h2>It's so much better when you sign in</h2>

            <div className="mt-4">
              <b>Personalized recommendations</b>
            </div>
            <div>Titles tailored to your taste</div>

            <div className="mt-3">
              <b>Your Watchlist</b>
            </div>
            <div>Track your future views and get reminders.</div>

            <div className="mt-3">
              <b>Your ratings</b>
            </div>
            <div>Rate and remember what you watch.</div>

            <div className="mt-3">
              <b>Contribute to IMDb</b>
            </div>
            <div>Add data that helps millions of fans.</div>

            <div className="mt-3">
              <b>Preferred services</b>
            </div>
            <div>Edit your preferred streaming services.</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export {SignIn};
