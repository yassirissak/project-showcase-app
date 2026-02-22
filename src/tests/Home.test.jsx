import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { describe, it, expect } from 'vitest'
import Home from '../components/Home'
import { StoreContext } from '../context/StoreContext'

// Mock data for testing the Home component
const mockStoreInfo = {
  id: 1,
  name: 'Coffee Connect',
  description: 'The go-to store for coffee',
  phone_number: '555-5555',
}

const mockCoffees = [
  {
    id: 1,
    name: 'Vanilla Bean',
    description: 'Medium Roast',
    origin: 'Colombia',
    price: 10.0,
    image: 'https://example.com/img.jpg',
  },
  {
    id: 2,
    name: 'House Blend',
    description: 'Dark Roast',
    origin: 'Vietnam',
    price: 12.0,
    image: 'https://example.com/img2.jpg',
  },
]

// Helper to render Home with the required context and router
function renderHome(contextValues = {}) {
  const defaultValues = {
    storeInfo: mockStoreInfo,
    coffees: mockCoffees,
    searchTerm: '',
    setSearchTerm: () => {},
    ...contextValues,
  }

  return render(
    <StoreContext.Provider value={defaultValues}>
      <BrowserRouter>
        <Home />
      </BrowserRouter>
    </StoreContext.Provider>
  )
}

describe('Home', () => {
  it('renders the store name in the hero section', () => {
    renderHome()
    expect(screen.getByText(/Welcome to Coffee Connect/i)).toBeInTheDocument()
  })

  it('renders the store description', () => {
    renderHome()
    expect(screen.getByText(/The go-to store for coffee/i)).toBeInTheDocument()
  })

  it('renders the "Browse Our Products" link', () => {
    renderHome()
    expect(screen.getByText('Browse Our Products')).toBeInTheDocument()
  })

  it('renders the feature cards', () => {
    renderHome()
    expect(screen.getByText('Global Origins')).toBeInTheDocument()
    expect(screen.getByText('Fresh Roasted')).toBeInTheDocument()
    expect(screen.getByText('Premium Quality')).toBeInTheDocument()
  })

  it('renders featured product names', () => {
    renderHome()
    expect(screen.getByText('Vanilla Bean')).toBeInTheDocument()
    expect(screen.getByText('House Blend')).toBeInTheDocument()
  })

  it('shows default text when store info is null', () => {
    renderHome({ storeInfo: null })
    expect(screen.getByText(/Welcome to Our Store/i)).toBeInTheDocument()
  })
})
