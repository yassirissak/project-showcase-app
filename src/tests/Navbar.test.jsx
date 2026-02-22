import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { BrowserRouter } from 'react-router-dom'
import { describe, it, expect, vi } from 'vitest'
import Navbar from '../components/Navbar'
import { StoreContext } from '../context/StoreContext'

// Helper function to render Navbar with all required providers
function renderNavbar(contextValues = {}) {
  const defaultValues = {
    searchTerm: '',
    setSearchTerm: vi.fn(),
    ...contextValues,
  }

  return render(
    <StoreContext.Provider value={defaultValues}>
      <BrowserRouter>
        <Navbar />
      </BrowserRouter>
    </StoreContext.Provider>
  )
}

describe('Navbar', () => {
  it('renders the brand name', () => {
    renderNavbar()
    expect(screen.getByText(/Coffee Connect/i)).toBeInTheDocument()
  })

  it('renders navigation links', () => {
    renderNavbar()
    expect(screen.getByText('Home')).toBeInTheDocument()
    expect(screen.getByText('Products')).toBeInTheDocument()
    expect(screen.getByText('Add Product')).toBeInTheDocument()
  })

  it('renders a search input', () => {
    renderNavbar()
    expect(screen.getByPlaceholderText('Search products...')).toBeInTheDocument()
  })

  it('calls setSearchTerm when typing in the search input', async () => {
    const mockSetSearchTerm = vi.fn()
    renderNavbar({ setSearchTerm: mockSetSearchTerm })

    const input = screen.getByPlaceholderText('Search products...')
    await userEvent.type(input, 'V')

    expect(mockSetSearchTerm).toHaveBeenCalled()
  })

  it('shows clear button when search term is not empty', () => {
    renderNavbar({ searchTerm: 'Vanilla' })
    expect(screen.getByLabelText('Clear search')).toBeInTheDocument()
  })

  it('does not show clear button when search term is empty', () => {
    renderNavbar({ searchTerm: '' })
    expect(screen.queryByLabelText('Clear search')).not.toBeInTheDocument()
  })
})
