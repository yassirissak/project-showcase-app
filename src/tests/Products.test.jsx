import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { describe, it, expect } from 'vitest'
import Products from '../components/Products'
import { StoreContext } from '../context/StoreContext'

// Mock coffee data used for testing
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

// Helper to render Products with context
function renderProducts(contextValues = {}) {
  const defaultValues = {
    filteredCoffees: mockCoffees,
    loading: false,
    searchTerm: '',
    ...contextValues,
  }

  return render(
    <StoreContext.Provider value={defaultValues}>
      <BrowserRouter>
        <Products />
      </BrowserRouter>
    </StoreContext.Provider>
  )
}

describe('Products', () => {
  it('renders the page title', () => {
    renderProducts()
    expect(screen.getByText('Our Coffee Collection')).toBeInTheDocument()
  })

  it('renders all product cards', () => {
    renderProducts()
    expect(screen.getByText('Vanilla Bean')).toBeInTheDocument()
    expect(screen.getByText('House Blend')).toBeInTheDocument()
  })

  it('renders product prices', () => {
    renderProducts()
    expect(screen.getByText('$10.00')).toBeInTheDocument()
    expect(screen.getByText('$12.00')).toBeInTheDocument()
  })

  it('shows loading state', () => {
    renderProducts({ loading: true })
    expect(screen.getByText('Loading products...')).toBeInTheDocument()
  })

  it('shows "no results" message when search returns empty', () => {
    renderProducts({ filteredCoffees: [], searchTerm: 'xyz' })
    expect(screen.getByText(/No products found/i)).toBeInTheDocument()
  })

  it('shows result count when search has matches', () => {
    renderProducts({ searchTerm: 'Vanilla' })
    expect(screen.getByText(/Showing 2 result/i)).toBeInTheDocument()
  })

  it('renders "View Details" links for each product', () => {
    renderProducts()
    const links = screen.getAllByText('View Details')
    expect(links).toHaveLength(2)
  })
})
