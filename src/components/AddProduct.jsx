import { useState, useId, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../hooks/useStore'
import '../styles/AddProduct.css'

// AddProduct is the form page where the admin can add a new coffee product.
function AddProduct() {
  const navigate = useNavigate()
  const { addCoffee } = useStore()

  // useId generates unique IDs for form labels (accessibility)
  const nameId = useId()
  const descriptionId = useId()
  const originId = useId()
  const priceId = useId()
  const imageId = useId()

  // useRef to reference the form element (for resetting after submit)
  const formRef = useRef(null)

  // Local state for form field values
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    origin: '',
    price: '',
    image: '',
  })

  // State for showing a success or error message
  const [message, setMessage] = useState({ text: '', type: '' })

  // Update the form state when any input changes
  function handleChange(e) {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  // Handle form submission (POST request to add a new coffee)
  async function handleSubmit(e) {
    e.preventDefault()

    // Build the new coffee object, converting price to a number
    const newCoffee = {
      ...formData,
      price: parseFloat(formData.price),
      // Use a default image if none provided
      image: formData.image || 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400',
    }

    const result = await addCoffee(newCoffee)

    if (result) {
      setMessage({ text: 'Product added successfully!', type: 'success' })
      // Reset the form after successful submission
      setFormData({
        name: '',
        description: '',
        origin: '',
        price: '',
        image: '',
      })
      // Navigate to the products page after a short delay
      setTimeout(() => navigate('/products'), 1500)
    } else {
      setMessage({ text: 'Failed to add product. Please try again.', type: 'error' })
    }
  }

  return (
    <div className="add-product-page">
      <h1>Add New Product</h1>

      {/* Show success or error message */}
      {message.text && (
        <div className={`message ${message.type}`}>{message.text}</div>
      )}

      <form ref={formRef} className="add-product-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor={nameId}>Product Name</label>
          <input
            id={nameId}
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g. Vanilla Bean"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor={descriptionId}>Description</label>
          <textarea
            id={descriptionId}
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe the coffee flavor, roast level, etc."
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor={originId}>Origin</label>
          <input
            id={originId}
            type="text"
            name="origin"
            value={formData.origin}
            onChange={handleChange}
            placeholder="e.g. Colombia"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor={priceId}>Price ($)</label>
          <input
            id={priceId}
            type="number"
            name="price"
            step="0.01"
            min="0"
            value={formData.price}
            onChange={handleChange}
            placeholder="e.g. 10.00"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor={imageId}>Image URL (optional)</label>
          <input
            id={imageId}
            type="url"
            name="image"
            value={formData.image}
            onChange={handleChange}
            placeholder="https://example.com/image.jpg"
          />
        </div>

        <button type="submit" className="submit-btn">
          Add Product
        </button>
      </form>
    </div>
  )
}

export default AddProduct
