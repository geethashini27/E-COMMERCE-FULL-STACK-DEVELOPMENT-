
import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [apiStatus, setApiStatus] = useState('Checking connection...')

  useEffect(() => {
    fetch('http://localhost:5000/api/health')
      .then((response) => {
        if (!response.ok) {
          throw new Error('API connection failed')
        }
        return response.json()
      })
      .then((data) => {
        setApiStatus(data.message)
      })
      .catch(() => {
        setApiStatus('Backend not connected')
      })
  }, [])

  return (
    <div className="website">

      {/* Announcement Bar */}
      <div className="announcement">
        ✦ Discover jewellery that tells your story ✦
      </div>

      {/* Navigation Bar */}
      <nav className="navbar">

        <div className="brand">
          VELVETRA <span>JEWELS</span>
          <small>TIMELESS HERITAGE. MODERN GRACE.</small>
        </div>

        <div className="nav-links">
          <a href="#home">HOME</a>
          <a href="#collections">COLLECTIONS</a>
          <a href="#about">ABOUT</a>
          <a href="#contact">CONTACT</a>
        </div>

        <div className="nav-icons">
          <span>♡</span>
          <span>🛍</span>
        </div>

      </nav>

      {/* Backend API Status */}
      <div className="api-status">
        <span className="status-dot"></span>
        API Status: {apiStatus}
      </div>

      {/* Hero Section */}
      <section className="hero" id="home">

        <div className="hero-content">

          <p className="eyebrow">THE ART OF ADORNMENT</p>

          <h1>
            Elegance is
            <br />
            <span>Timeless.</span>
          </h1>

          <p className="hero-description">
            Celebrate your individuality with jewellery
            inspired by heritage and designed for today.
          </p>

          <a href="#collections" className="shop-button">
            EXPLORE COLLECTIONS ↗
          </a>

        </div>

        <div className="hero-image">

          <img
            src="https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=1000"
            alt="Elegant gold jewellery"
          />

          <div className="image-caption">
            <span>THE SIGNATURE EDIT</span>
            <span>01 / 04</span>
          </div>

        </div>

      </section>

      {/* Collections Section */}
      <section className="collections" id="collections">

        <p className="eyebrow">CURATED FOR YOU</p>

        <h2>Explore Our Collections</h2>

        <div className="collection-grid">

          <div className="collection-card">
            <img
              src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600"
              alt="Traditional jewellery"
            />
            <h3>Traditional Treasures</h3>
            <p>Heritage in every detail</p>
          </div>

          <div className="collection-card">
            <img
              src="https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600"
              alt="Modern jewellery"
            />
            <h3>Modern Elegance</h3>
            <p>Beauty in simplicity</p>
          </div>

          <div className="collection-card">
            <img
              src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600"
              alt="Bridal jewellery"
            />
            <h3>Bridal Dreams</h3>
            <p>Made for unforgettable moments</p>
          </div>

        </div>

      </section>

      {/* About Section */}
      <section className="collections" id="about">

        <p className="eyebrow">OUR STORY</p>

        <h2>Beauty Beyond Trends</h2>

        <p className="hero-description" style={{ margin: '0 auto' }}>
          At VELVETRA JEWELS, we bring together traditional
          craftsmanship and contemporary elegance to celebrate
          every special moment in life.
        </p>

      </section>

      {/* Footer */}
      <footer id="contact">
        <h3>VELVETRA JEWELS</h3>
        <p>Timeless Heritage. Modern Grace.</p>
        <p>© 2026 VELVETRA JEWELS. All Rights Reserved.</p>
      </footer>

    </div>
  )
}

export default App
