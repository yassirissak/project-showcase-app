import { Link } from 'react-router-dom'
import { useStore } from '../hooks/useStore'
import '../styles/Products.css'

// Products page shows all coffee products in a grid.
// It uses the filtered list so search works automatically.
function Products() {
  const { filteredCoffees, loading, searchTerm } = useStore()

  // Show a loading message while data is being fetched
  if (loading) {
    return <div className="loading">Loading products...</div>
  }

  return (
    <div className="products-page">
      <h1>Our Coffee Collection</h1>

      {/* Show a message if search returned no results */}
      {searchTerm && filteredCoffees.length === 0 && (
        <p className="no-results">
          No products found matching "{searchTerm}". Try a different search.
        </p>
      )}

      {/* Show how many results matched the search */}
      {searchTerm && filteredCoffees.length > 0 && (
        <p className="search-results-count">
          Showing {filteredCoffees.length} result(s) for "{searchTerm}"
        </p>
      )}

      <div className="products-grid">
        {filteredCoffees.map((coffee) => (
          <div key={coffee.id} className="product-card">
            <img src={coffee.image} alt={coffee.name} />
            <div className="product-info">
              <h2>{coffee.name}</h2>
              <p className="product-origin">Origin: {coffee.origin}</p>
              <p className="product-description">{coffee.description}</p>
              <p className="product-price">${coffee.price.toFixed(2)}</p>
              <Link to={`/products/${coffee.id}`} className="product-link">
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Products
