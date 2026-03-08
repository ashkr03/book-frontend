import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import './Home.css';

function Home({ setUser }) {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));
  const [cartCount, setCartCount] = useState(0);

  // ~~~~~~~~~~~~~~image slide~~~~~~~~~~~~~~~~~~~~~~~~~``
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = ["/osho.jpg", "/b2.jpg", "/b3.jpg ", "/b2.png"];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [slides.length]);
  // ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~``


  useEffect(() => {
    // Load cart count on mount
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    setCartCount(cart.reduce((sum, item) => sum + item.quantity, 0));
  }, []);

  const products = [
    {
      id: 1,
      name: "Satyarth Prakash",
      price: 299,
      image: "/SP.jpg",
      rating: 4.5,
      category: "Arya Print"
    },
    {
      id: 2,
      name: "Bhagwad Geeta",
      price: 150,
      image: "/bhg.jpg",
      rating: 4.8,
      category: "Vedanta"
    },
    {
      id: 3,
      name: "Krishn smriti",
      price: 299,
      image: "/ks.jpg",
      rating: 4.3,
      category: "OSHO"
    },
    {
      id: 4,
      name: "Yog Darshan",
      price: 199,
      image: "/yg.png",
      rating: 4.6,
      category: "Patanjali"
    },
    {
      id: 5,
      name: "Gunaho ka Devta",
      price: 260,
      image: "/gkd.jpg",
      rating: 4.4,
      category: "Dharmveer Bharti"
    },
    {
      id: 6,
      name: "Yashodhara",
      price: 299,
      image: "/yd.png",
      rating: 4.7,
      category: "Maithli Sharan Gupt"
    },
    {
      id: 7,
      name: "Animal Farm",
      price: 199,
      image: "/af.jpg",
      rating: 4.2,
      category: "George Orwell"
    },
    {
      id: 8,
      name: "Sofies World",
      price: 299,
      image: "/ss.jpg",
      rating: 4.5,
      category: "Jostein Gaarder"
    },
    {
      id: 9,
      name: "Prem Manjusha",
      price: 249,
      image: "/mp.jpg",
      rating: 4.5,
      category: "munshi premchand"
    },
    {
      id: 10,
      name: "ikigai",
      price: 199,
      image: "/ik.jpg",
      rating: 4.5,
      category: "Hector Garcia"
    },
    {
      id: 11,
      name: "Atomic Habits",
      price: 399,
      image: "/ah.jpg",
      rating: 4.5,
      category: "James Clear"
    },

  ];

  const handleLogout = () => {
    if (window.confirm('Do you want to logout?')) {
      localStorage.removeItem('user');
      setUser(null);
      navigate('/signin');
    }
  };

  const addToCart = (product) => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existingIndex = cart.findIndex(item => item.id === product.id);

    if (existingIndex >= 0) {
      cart[existingIndex].quantity += 1;
      alert(`${product.name} quantity increased!`);
    } else {
      cart.push({ ...product, quantity: 1 });
      alert(`${product.name} added to cart!`);
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    setCartCount(cart.reduce((sum, item) => sum + item.quantity, 0));
  };

  const goToCart = () => {
    navigate('/cart');
  };

  return (
    <div className="home-container">
      <nav className="navbar">
        <div className="nav-brand">
          <span className="logo-icon"><img className="logo-icon" src="/logo.png" alt="" width="72"
            height="57"
            style={{ borderRadius: '7px' }} /></span>
          <div className="user-info">
            <h2>Welcome, {user?.name}!</h2>
            <p className="user-email">{user?.email}</p>
          </div>
        </div>

        <input className="search" placeholder="Search products..." type="text" />

        <div className="nav-actions">
          <button className="cart-btn" onClick={goToCart}>
            🛒
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </nav>



      <div className="welcome-section">

        {/* ~~~~~~~~~~~~~~~~~~image carousel~~~~~~~~~~~~~~~` */}

        <div className="hero-banner">
          <div className="home-carousel">
            <div className="carousel-home">
              {slides.map((src, index) => (
                <div
                  key={index}
                  className={`carousel-img ${index === currentSlide ? "active" : ""
                    }`}
                >
                  <img src={src} alt="Slide" />
                </div>
              ))}
            </div>
            <button
              className="carousel-p"
              onClick={() =>
                setCurrentSlide(
                  (currentSlide - 1 + slides.length) % slides.length
                )
              }
            >
              ❮
            </button>
            <button
              className="carousel-n"
              onClick={() =>
                setCurrentSlide((currentSlide + 1) % slides.length)
              }
            >
              ❯
            </button>
          </div>
        </div>

        {/* ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ */}

        <div className="products-grid">
          {products.map((product) => (
            <div key={product.id} className="product-card">
              <div className="product-image">
                <img src={product.image} alt={product.name} />
                <span className="category-badge">{product.category}</span>
              </div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <div className="rating">
                  ⭐ {product.rating} / 5
                </div>
                <div className="price">₹{product.price}</div>
                <button
                  className="add-to-cart-btn"
                  onClick={() => addToCart(product)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;