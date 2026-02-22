import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { BrowserRouter } from 'react-router-dom'
import { describe, it, expect, vi } from 'vitest'
import AddProduct from '../components/AddProduct'
import { StoreContext } from '../context/StoreContext'

// Helper to render AddProduct with context and router
function renderAddProduct(contextValues = {}) {
  const defaultValues = {
    addCoffee: vi.fn().mockResolvedValue({ id: 99, name: 'Test' }),
    searchTerm: '',
    setSearchTerm: () => {},
    ...contextValues,
  }

  return {
    ...render(
      <StoreContext.Provider value={defaultValues}>
        <BrowserRouter>
          <AddProduct />
        </BrowserRouter>
      </StoreContext.Provider>
    ),
    mockAddCoffee: defaultValues.addCoffee,
  }
}

describe('AddProduct', () => {
  it('renders the form title', () => {
    renderAddProduct()
    expect(screen.getByText('Add New Product')).toBeInTheDocument()
  })

  it('renders all form fields', () => {
    renderAddProduct()
    expect(screen.getByLabelText('Product Name')).toBeInTheDocument()
    expect(screen.getByLabelText('Description')).toBeInTheDocument()
    expect(screen.getByLabelText('Origin')).toBeInTheDocument()
    expect(screen.getByLabelText(/Price/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/Image URL/i)).toBeInTheDocument()
  })

  it('renders the submit button', () => {
    renderAddProduct()
    expect(screen.getByText('Add Product')).toBeInTheDocument()
  })

  it('allows user to type in form fields', async () => {
    renderAddProduct()
    const nameInput = screen.getByLabelText('Product Name')
    await userEvent.type(nameInput, 'Test Coffee')
    expect(nameInput.value).toBe('Test Coffee')
  })

  it('calls addCoffee on form submission', async () => {
    const { mockAddCoffee } = renderAddProduct()

    await userEvent.type(screen.getByLabelText('Product Name'), 'Test')
    await userEvent.type(screen.getByLabelText('Description'), 'A test coffee')
    await userEvent.type(screen.getByLabelText('Origin'), 'Kenya')
    await userEvent.type(screen.getByLabelText(/Price/i), '15')

    await userEvent.click(screen.getByText('Add Product'))

    expect(mockAddCoffee).toHaveBeenCalledTimes(1)
  })
})
