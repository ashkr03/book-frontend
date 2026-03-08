import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./signin.css";

function Signup() {
  const [name, setName] = useState("");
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

  const handleSignup = async (e) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !password.trim()) {
      alert("❌ Please fill all fields");
      return;
    }

    if (password.length < 6) {
      alert("❌ Password must be at least 6 characters");
      return;
    }

    try {
      const response = await fetch("https://book-php.onrender.com/signup.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await response.json();

      if (data.success) {
        alert("✅ " + data.message);
        // Signup successful - signin page pe navigate karo
        navigate("/signin");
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
            <h1 className="login-title">Create Your Account</h1>
            <p className="login-subtitle">Please SignUp</p>

            <form onSubmit={handleSignup}>
              <div className="input-group">
                <input
                  type="text"
                  placeholder="Enter your Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="input-group">
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="input-group">
                <div className="password-wrapper">
                  <input
                    type="password"
                    placeholder="Enter your password (min 6 chars)"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>
              <hr />
              <br />
              <button type="submit" className="signin-btn">
                Sign Up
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
                  className={`carousel-item ${
                    index === currentSlide ? "active" : ""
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
        <h2>Already have an Account?</h2>
        <Link to="/signin">
          <button type="button" className="cya">
            Sign In
          </button>
        </Link>
        <hr />
        <div className="social-login">
          <br />
          <br />
          <h2>Follow Us On</h2>
          <button className="social-btn">
            <img src="/i.png" alt="" />
          </button>
          <button className="social-btn">
            <img src="/w.png" alt="" />
          </button>
          <button className="social-btn">
            <img src="/y.png" alt="" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default Signup;