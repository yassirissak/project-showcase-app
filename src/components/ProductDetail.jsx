import { useState, useEffect, useId } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useStore } from '../hooks/useStore'
import '../styles/ProductDetail.css'

// ProductDetail shows a single product and lets the admin edit it.
function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { coffees, updateCoffee, loading } = useStore()

  // useId generates unique IDs for form fields (accessibility best practice)
  const priceId = useId()
  const descriptionId = useId()
  const nameId = useId()
  const originId = useId()

  // Local state for the product being viewed/edited
  const [product, setProduct] = useState(null)
  // Toggle between view mode and edit mode
  const [isEditing, setIsEditing] = useState(false)
  // Local state for the edit form values
  const [editForm, setEditForm] = useState({
    name: '',
    description: '',
    price: '',
    origin: '',
  })
  // Message to show after a successful update
  const [successMessage, setSuccessMessage] = useState('')

  // When coffees load or the URL id changes, find the matching product
  useEffect(() => {
    const found = coffees.find((c) => c.id === parseInt(id))
    if (found) {
      setProduct(found)
      setEditForm({
        name: found.name,
        description: found.description,
        price: found.price,
        origin: found.origin,
      })
    }
  }, [coffees, id])

  // Handle changes in the edit form inputs
  function handleEditChange(e) {
    const { name, value } = e.target
    setEditForm((prev) => ({ ...prev, [name]: value }))
  }

  // Submit the edited product (PATCH request)
  async function handleEditSubmit(e) {
    e.preventDefault()
    const updates = {
      ...editForm,
      price: parseFloat(editForm.price),
    }
    const updated = await updateCoffee(parseInt(id), updates)
    if (updated) {
      setProduct(updated)
      setIsEditing(false)
      setSuccessMessage('Product updated successfully!')
      // Clear the success message after 3 seconds
      setTimeout(() => setSuccessMessage(''), 3000)
    }
  }

  // Cancel editing and reset the form to original values
  function handleCancelEdit() {
    setIsEditing(false)
    setEditForm({
      name: product.name,
      description: product.description,
      price: product.price,
      origin: product.origin,
    })
  }

  if (loading) {
    return <div className="loading">Loading...</div>
  }

  if (!product) {
    return (
      <div className="not-found">
        <h2>Product Not Found</h2>
        <p>The product you're looking for doesn't exist.</p>
        <button onClick={() => navigate('/products')}>
          Back to Products
        </button>
      </div>
    )
  }

  return (
    <div className="product-detail">
      {successMessage && (
        <div className="success-message">{successMessage}</div>
      )}

      {isEditing ? (
        // ---- EDIT MODE ----
        <form className="edit-form" onSubmit={handleEditSubmit}>
          <h1>Edit Product</h1>

          <div className="form-group">
            <label htmlFor={nameId}>Name</label>
            <input
              id={nameId}
              type="text"
              name="name"
              value={editForm.name}
              onChange={handleEditChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor={descriptionId}>Description</label>
            <textarea
              id={descriptionId}
              name="description"
              value={editForm.description}
              onChange={handleEditChange}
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
              value={editForm.price}
              onChange={handleEditChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor={originId}>Origin</label>
            <input
              id={originId}
              type="text"
              name="origin"
              value={editForm.origin}
              onChange={handleEditChange}
              required
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="save-btn">
              Save Changes
            </button>
            <button
              type="button"
              className="cancel-btn"
              onClick={handleCancelEdit}
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        // ---- VIEW MODE ----
        <div className="product-view">
          <img src={product.image} alt={product.name} />
          <div className="product-details">
            <h1>{product.name}</h1>
            <p className="detail-origin">
              <strong>Origin:</strong> {product.origin}
            </p>
            <p className="detail-description">{product.description}</p>
            <p className="detail-price">${product.price.toFixed(2)}</p>
            <div className="detail-actions">
              <button
                className="edit-btn"
                onClick={() => setIsEditing(true)}
              >
                Edit Product
              </button>
              <button
                className="back-btn"
                onClick={() => navigate('/products')}
              >
                Back to Products
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ProductDetail
