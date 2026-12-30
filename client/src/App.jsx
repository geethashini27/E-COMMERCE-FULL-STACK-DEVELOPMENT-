
import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [apiStatus, setApiStatus] = useState('Checking connection...')
  const [isConnected, setIsConnected] = useState(false)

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
        setIsConnected(true)
      })
      .catch(() => {
        setApiStatus('Backend not connected')
        setIsConnected(false)
      })
  }, [])

  const collections = [
    {
      name: 'Traditional Treasures',
      description: 'Heritage in every detail',
      image:
        'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=700',
      alt: 'Traditional gold jewellery',
    },
    {
      name: 'Modern Elegance',
      description: 'Beauty in simplicity',
      image:
        'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=700',
      alt: 'Modern jewellery collection',
    },
    {
      name: 'Bridal Dreams',
      description: 'Made for unforgettable moments',
      image:
        'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=700',
      alt: 'Bridal jewellery',
    },
  ]

  return (
    <div className="website">

      {/* Announcement Bar */}
      <div className="announcement">
        ✦ Discover jewellery that tells your story ✦
      </div>

      {/* Navigation */}
      <nav className="navbar">

        <a href="#home" className="brand">
          VELVETRA <span>JEWELS</span>
          <small>TIMELESS HERITAGE. MODERN GRACE.</small>
        </a>

        <div className="nav-links">
          <a href="#home">HOME</a>
          <a href="#collections">COLLECTIONS</a>
          <a href="#about">ABOUT</a>
          <a href="#contact">CONTACT</a>
        </div>

        <div className="nav-icons">
          <a href="#collections" aria-label="Explore favourites">♡</a>
          <a href="#collections" aria-label="Shopping bag">♧</a>
        </div>

      </nav>

      {/* Backend API Status */}
      <div className={`api-status ${isConnected ? 'connected' : 'disconnected'}`}>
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

        <p className="section-description">
          Discover jewellery that celebrates your style,
          traditions and beautiful moments.
        </p>

        <div className="collection-grid">

          {collections.map((item) => (
            <div className="collection-card" key={item.name}>

              <div className="collection-image">
                <img src={item.image} alt={item.alt} />
              </div>

              <h3>{item.name}</h3>

              <p>{item.description}</p>

            </div>
          ))}

        </div>

      </section>

      {/* About Section */}
      <section className="about-section" id="about">

        <div className="about-content">

          <p className="eyebrow">OUR STORY</p>

          <h2>Beauty Beyond Trends</h2>

          <p>
            At VELVETRA JEWELS, we bring together traditional
            craftsmanship and contemporary elegance to celebrate
            every special moment in life.
          </p>

          <a href="#collections" className="about-button">
            DISCOVER OUR COLLECTIONS ↗
          </a>

        </div>

      </section>

      {/* Footer */}
      <footer id="contact">

        <h2>VELVETRA <span>JEWELS</span></h2>

        <p>Timeless Heritage. Modern Grace.</p>

        <div className="footer-line"></div>

        <p className="copyright">
          © 2026 VELVETRA JEWELS. All Rights Reserved.
        </p>

      </footer>

    </div>
  )
}

export default App
