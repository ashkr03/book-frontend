import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./signin.css";

function Signin({ setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = ["/s1.jpg", "/s2.jpg", "/s3.jpg", "/s4.jpg", "/s5.jpg", "/s6.jpeg", "/s7.jpg"];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const handleSignin = async (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      alert("❌ Please fill all fields");
      return;
    }

    try {
      const response = await fetch("https://book-php.onrender.com/signin.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (data.success) {
        alert("✅ " + data.message);
        // User data localStorage mein save karo
        const userData = {
          name: data.name,
          email: data.email
        };
        localStorage.setItem("user", JSON.stringify(userData));
        setUser(userData);
        // Home page pe navigate karo
        navigate("/home");
      } else {
        alert("❌ " + data.error);
      }
    } catch (error) {
      console.error("Error:", error);
      alert("❌ Network error. Please check your connection.");
    }
  };

  return (
    <div className="login-wrapper">
      <div className="combine">
        {/* Left Side */}
        <div className="login-left">
          <div className="login-logo">
            <span className="logo-icon"><img className="logo-icon" src="/logo.png" alt="" width="72"
              height="57"
              style={{ borderRadius: '7px' }} /></span>
          </div>

          <div className="login-form-container">
            <h1 className="login-title">Shaastra Sangrah 2.0</h1>
            <p className="login-subtitle">Please Enter your Account details</p>

            <form onSubmit={handleSignin}>
              <div className="input-group">
                <label>Email</label>
                <input
                  type="email"
                  placeholder="mail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="input-group">
                <label>Password</label>
                <div className="password-wrapper">
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="login-options">
                <label className="remember-me">
                  <input type="checkbox" />
                  <span>Keep me logged in</span>
                </label>
                <a href="#" className="forgot-password">
                  Forgot Password
                </a>
              </div>
              <hr />
              <br />
              <button type="submit" className="signin-btn">
                Sign in
              </button>
            </form>
          </div>
        </div>

        {/* Right Side */}
        <div className="login-right">
          <div className="custom-carousel">
            <div className="carousel-inner">
              {slides.map((src, index) => (
                <div
                  key={index}
                  className={`carousel-item ${index === currentSlide ? "active" : ""
                    }`}
                >
                  <img src={src} alt="Slide" />
                </div>
              ))}
            </div>
            <button
              className="carousel-prev"
              onClick={() =>
                setCurrentSlide(
                  (currentSlide - 1 + slides.length) % slides.length
                )
              }
            >
              ❮
            </button>
            <button
              className="carousel-next"
              onClick={() =>
                setCurrentSlide((currentSlide + 1) % slides.length)
              }
            >
              ❯
            </button>
          </div>
        </div>
      </div>

      {/* bottom section */}

      <div className="bottom-section">
        <h2>Dont have an Account?</h2>
        <Link to="/signup">
          <button type="button" className="cya">
            Create your Account
          </button>
        </Link>
        <hr />
        <div className="social-login">
          <br />
          <br />
          <h2>Login With</h2>
          <button className="social-btn">
            <img src="/fb.png" alt="" />
          </button>
          <button className="social-btn">
            <img src="/g.jpg" alt="" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default Signin;