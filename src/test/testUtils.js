import { render } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'

/**
 * Custom render function that wraps components with necessary providers
 * @param {React.ReactElement} component - Component to render
 * @param {Object} options - Additional render options
 * @returns {Object} - Render result
 */
export const renderWithRouter = (component, options = {}) => {
  return render(<BrowserRouter>{component}</BrowserRouter>, options)
}

/**
 * Mock localStorage with clear and setItem methods
 */
export const mockLocalStorage = () => {
  const store = {}
  return {
    getItem: (key) => store[key] || null,
    setItem: (key, value) => {
      store[key] = value.toString()
    },
    removeItem: (key) => {
      delete store[key]
    },
    clear: () => {
      Object.keys(store).forEach(key => delete store[key])
    }
  }
}

/**
 * Wait for async operations in tests
 */
export const waitForAsync = () => new Promise(resolve => setTimeout(resolve, 0))
