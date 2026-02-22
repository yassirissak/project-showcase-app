import { Link, useLocation } from 'react-router-dom'
import { useStore } from '../hooks/useStore'
import { useRef } from 'react'
import '../styles/Navbar.css'

// Navbar is shown on every page. It has navigation links and a search bar.
function Navbar() {
  const { searchTerm, setSearchTerm } = useStore()
  const location = useLocation()
  // useRef to keep a reference to the search input (so we can focus it)
  const searchInputRef = useRef(null)

  // Handle search input changes
  function handleSearchChange(e) {
    setSearchTerm(e.target.value)
  }

  // Clear the search and re-focus the input
  function handleClearSearch() {
    setSearchTerm('')
    searchInputRef.current.focus()
  }

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">☕ Coffee Connect</Link>
      </div>

      <div className="navbar-links">
        <Link
          to="/"
          className={location.pathname === '/' ? 'active' : ''}
        >
          Home
        </Link>
        <Link
          to="/products"
          className={location.pathname === '/products' ? 'active' : ''}
        >
          Products
        </Link>
        <Link
          to="/add-product"
          className={location.pathname === '/add-product' ? 'active' : ''}
        >
          Add Product
        </Link>
      </div>

      <div className="navbar-search">
        <input
          ref={searchInputRef}
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={handleSearchChange}
          aria-label="Search products"
        />
        {searchTerm && (
          <button
            className="clear-search-btn"
            onClick={handleClearSearch}
            aria-label="Clear search"
          >
            ✕
          </button>
        )}
      </div>
    </nav>
  )
}

export default Navbar
