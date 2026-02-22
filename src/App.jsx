import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { StoreProvider } from './context/StoreContext'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Products from './components/Products'
import ProductDetail from './components/ProductDetail'
import AddProduct from './components/AddProduct'
import './App.css'

// App is the root component. It wraps everything in the StoreProvider (context)
// and sets up React Router for client-side navigation.
function App() {
  return (
    <StoreProvider>
      <Router>
        <div className="app">
          <Navbar />
          <main className="main-content">
            <Routes>
              {/* Home / Landing page */}
              <Route path="/" element={<Home />} />
              {/* Products listing page */}
              <Route path="/products" element={<Products />} />
              {/* Single product detail page (dynamic route) */}
              <Route path="/products/:id" element={<ProductDetail />} />
              {/* Add new product form page */}
              <Route path="/add-product" element={<AddProduct />} />
            </Routes>
          </main>
        </div>
      </Router>
    </StoreProvider>
  )
}

export default App
