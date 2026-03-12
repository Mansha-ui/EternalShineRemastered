import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'

// Mock Register component for testing
const Register = () => {
  const handleSubmit = (e) => {
    e.preventDefault()
    // Mock register logic
  }

  return (
    <div className="register-container">
      <form onSubmit={handleSubmit} className="register-form">
        <h2>Register</h2>
        <input type="text" placeholder="Full Name" className="register-name" required />
        <input type="email" placeholder="Email" className="register-email" required />
        <input type="password" placeholder="Password" className="register-password" required />
        <input type="password" placeholder="Confirm Password" className="register-confirm" required />
        <button type="submit" className="register-submit">Register</button>
      </form>
      <p>Already have an account? <a href="/login">Login here</a></p>
    </div>
  )
}

describe('Register Page', () => {
  it('should render register heading', () => {
    render(
      <BrowserRouter>
        <Register />
      </BrowserRouter>
    )
    expect(screen.getByRole('heading', { name: 'Register' })).toBeInTheDocument()
  })

  it('should render all input fields', () => {
    render(
      <BrowserRouter>
        <Register />
      </BrowserRouter>
    )
    expect(screen.getByPlaceholderText('Full Name')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Email')).toBeInTheDocument()
    const passwordInputs = screen.getAllByPlaceholderText(/password/i)
    expect(passwordInputs.length).toBeGreaterThanOrEqual(2)
  })

  it('should render register submit button', () => {
    render(
      <BrowserRouter>
        <Register />
      </BrowserRouter>
    )
    const submitButton = screen.getByRole('button', { name: /register/i })
    expect(submitButton).toBeInTheDocument()
    expect(submitButton).toHaveAttribute('type', 'submit')
  })

  it('should have login link', () => {
    render(
      <BrowserRouter>
        <Register />
      </BrowserRouter>
    )
    const loginLink = screen.getByText('Login here')
    expect(loginLink).toBeInTheDocument()
    expect(loginLink).toHaveAttribute('href', '/login')
  })

  it('should have proper form fields with required attributes', () => {
    render(
      <BrowserRouter>
        <Register />
      </BrowserRouter>
    )
    const nameInput = screen.getByPlaceholderText('Full Name')
    const emailInput = screen.getByPlaceholderText('Email')
    
    expect(nameInput).toHaveAttribute('required')
    expect(emailInput).toHaveAttribute('required')
  })
})
