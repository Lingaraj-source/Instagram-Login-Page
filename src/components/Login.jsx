import "./Login.css";

import phoneImg from "../assets/phone.png";
import instaLogo from "../assets/instagram-logo.svg";
import googlePlay from "../assets/google-play.svg";
import microsoft from "../assets/microsoft.svg";
import facebook from "../assets/facebook.svg";

const Login = () => {
  return (
    <>
      <div className="login-page">
        {/* LEFT SECTION */}
        <div className="login-left">
          <img src={instaLogo} alt="Instagram" className="insta-logo" />

          <h2 className="left-text">
            See everyday moments from your <span>close friends</span>.
          </h2>

          <img src={phoneImg} alt="Phone preview" className="phone-img" />
        </div>

        {/* RIGHT SECTION */}
        <div className="login-right">
          <div className="login-card">
            <h1 className="logo">Instagram</h1>

            <input
              type="text"
              placeholder="Mobile number, username or email"
              className="login-input"
            />

            <input
              type="password"
              placeholder="Password"
              className="login-input"
            />

            <button className="login-btn">Log in</button>

            {/* Facebook login */}
            <button className="fb-login">
              <img src={facebook} alt="Facebook" />
              <span>Log in with Facebook</span>
            </button>

            {/* Forgot password */}
            <button className="forgot-password">
              Forgot password?
            </button>

            <p className="signup-text">
              Don't have an account?{" "}
              <span className="signup-link">Sign up</span>
            </p>
          </div>

          {/* Get the app */}
          <div className="get-app">
            <p>Get the app.</p>

            <div className="store-buttons">
              <button className="store-btn">
                <img src={googlePlay} alt="Google Play" />
                <div>
                  <small>GET IT ON</small>
                  <span>Google Play</span>
                </div>
              </button>

              <button className="store-btn">
                <img src={microsoft} alt="Microsoft" />
                <div>
                  <small>GET IT FROM</small>
                  <span>Microsoft</span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-links">
          <span>Meta</span>
          <span>About</span>
          <span>Blog</span>
          <span>Jobs</span>
          <span>Help</span>
          <span>API</span>
          <span>Privacy</span>
          <span>Terms</span>
          <span>Locations</span>
          <span>Instagram Lite</span>
          <span>Threads</span>
          <span>Meta Verified</span>
        </div>

        <p className="footer-copy">© 2026 Instagram from Meta</p>
      </footer>
    </>
  );
};

export default Login;
