import { createContext, useState, useEffect } from 'react'

// Create a context so any component in the app can access store data
export const StoreContext = createContext()

// The provider wraps the entire app and shares state with all children
export function StoreProvider({ children }) {
  // State for the list of coffee products
  const [coffees, setCoffees] = useState([])
  // State for the store information (name, description, etc.)
  const [storeInfo, setStoreInfo] = useState(null)
  // State for the search term used to filter products
  const [searchTerm, setSearchTerm] = useState('')
  // Loading state so we can show a spinner while fetching
  const [loading, setLoading] = useState(true)

  // Base URL for our JSON Server backend
  const API_URL = 'http://localhost:3001'

  // Fetch all data when the app first loads
  useEffect(() => {
    fetchStoreInfo()
    fetchCoffees()
  }, [])

  // GET request to fetch store information
  async function fetchStoreInfo() {
    try {
      const response = await fetch(`${API_URL}/store_info`)
      const data = await response.json()
      // store_info is an array, so we grab the first item
      setStoreInfo(data[0])
    } catch (error) {
      console.error('Error fetching store info:', error)
    }
  }

  // GET request to fetch all coffee products
  async function fetchCoffees() {
    try {
      const response = await fetch(`${API_URL}/coffee`)
      const data = await response.json()
      setCoffees(data)
    } catch (error) {
      console.error('Error fetching coffees:', error)
    } finally {
      // Whether success or fail, we're done loading
      setLoading(false)
    }
  }

  // POST request to add a new coffee product
  async function addCoffee(newCoffee) {
    try {
      const response = await fetch(`${API_URL}/coffee`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newCoffee),
      })
      const data = await response.json()
      // Add the newly created coffee to our local state
      setCoffees((prev) => [...prev, data])
      return data
    } catch (error) {
      console.error('Error adding coffee:', error)
      return null
    }
  }

  // PATCH request to update an existing coffee product
  async function updateCoffee(id, updates) {
    try {
      const response = await fetch(`${API_URL}/coffee/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
      })
      const data = await response.json()
      // Replace the old coffee with the updated one in our local state
      setCoffees((prev) =>
        prev.map((coffee) => (coffee.id === id ? data : coffee))
      )
      return data
    } catch (error) {
      console.error('Error updating coffee:', error)
      return null
    }
  }

  // Filter coffees based on the search term (used for search functionality)
  const filteredCoffees = coffees.filter(
    (coffee) =>
      coffee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      coffee.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      coffee.origin.toLowerCase().includes(searchTerm.toLowerCase())
  )

  // All the values we want to share with the rest of the app
  const value = {
    coffees,
    filteredCoffees,
    storeInfo,
    loading,
    searchTerm,
    setSearchTerm,
    addCoffee,
    updateCoffee,
    fetchCoffees,
  }

  return (
    <StoreContext.Provider value={value}>
      {children}
    </StoreContext.Provider>
  )
}
