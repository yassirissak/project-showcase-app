import { useContext } from 'react'
import { StoreContext } from '../context/StoreContext'

// Custom hook to easily access the store context from any component.
// Instead of importing useContext and StoreContext everywhere,
// components can just call useStore().
export function useStore() {
  const context = useContext(StoreContext)

  // Safety check: make sure this hook is used inside a StoreProvider
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider')
  }

  return context
}
