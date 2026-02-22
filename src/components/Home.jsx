import { Link } from 'react-router-dom'
import { useStore } from '../hooks/useStore'
import '../styles/Home.css'

// Home is the landing page. It describes what the site is about.
function Home() {
  const { storeInfo, coffees } = useStore()

  return (
    <div className="home">
      {/* Hero section with a welcome message */}
      <section className="hero">
        <h1>Welcome to {storeInfo ? storeInfo.name : 'Our Store'}</h1>
        <p className="hero-description">
          {storeInfo
            ? storeInfo.description
            : 'Your one-stop shop for premium coffee.'}
        </p>
        <p className="hero-phone">
          📞 Contact us: {storeInfo ? storeInfo.phone_number : ''}
        </p>
        <Link to="/products" className="hero-btn">
          Browse Our Products
        </Link>
      </section>

      {/* Feature highlights section */}
      <section className="features">
        <h2>Why Choose Us?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <span className="feature-icon">🌍</span>
            <h3>Global Origins</h3>
            <p>We source beans from the finest coffee-growing regions worldwide.</p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">🔥</span>
            <h3>Fresh Roasted</h3>
            <p>Every batch is roasted to order for maximum freshness and flavor.</p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">✨</span>
            <h3>Premium Quality</h3>
            <p>Only the top 1% of beans make it into our collection.</p>
          </div>
        </div>
      </section>

      {/* Quick preview of products */}
      <section className="preview">
        <h2>Featured Products</h2>
        <div className="preview-grid">
          {coffees.slice(0, 3).map((coffee) => (
            <div key={coffee.id} className="preview-card">
              <img src={coffee.image} alt={coffee.name} />
              <h3>{coffee.name}</h3>
              <p>${coffee.price.toFixed(2)}</p>
              <Link to={`/products/${coffee.id}`} className="preview-link">
                View Details
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Home
