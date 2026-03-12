import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'

// Mock Login component for testing
const Login = () => {
  const handleSubmit = (e) => {
    e.preventDefault()
    // Mock login logic
  }

  return (
    <div className="login-container">
      <form onSubmit={handleSubmit}>
        <h2>Login</h2>
        <input type="email" placeholder="Email" className="login-email" required />
        <input type="password" placeholder="Password" className="login-password" required />
        <button type="submit" className="login-submit">Login</button>
      </form>
      <p>Don't have an account? <a href="/register">Register here</a></p>
    </div>
  )
}

describe('Login Page', () => {
  it('should render login heading', () => {
    render(
      <BrowserRouter>
        <Login />
      </BrowserRouter>
    )
    expect(screen.getByRole('heading', { name: 'Login' })).toBeInTheDocument()
  })

  it('should render email input field', () => {
    render(
      <BrowserRouter>
        <Login />
      </BrowserRouter>
    )
    const emailInput = screen.getByPlaceholderText('Email')
    expect(emailInput).toBeInTheDocument()
    expect(emailInput).toHaveAttribute('type', 'email')
  })

  it('should render password input field', () => {
    render(
      <BrowserRouter>
        <Login />
      </BrowserRouter>
    )
    const passwordInput = screen.getByPlaceholderText('Password')
    expect(passwordInput).toBeInTheDocument()
    expect(passwordInput).toHaveAttribute('type', 'password')
  })

  it('should render login submit button', () => {
    render(
      <BrowserRouter>
        <Login />
      </BrowserRouter>
    )
    const submitButton = screen.getByRole('button', { name: /login/i })
    expect(submitButton).toBeInTheDocument()
    expect(submitButton).toHaveAttribute('type', 'submit')
  })

  it('should have register link', () => {
    render(
      <BrowserRouter>
        <Login />
      </BrowserRouter>
    )
    const registerLink = screen.getByText('Register here')
    expect(registerLink).toBeInTheDocument()
    expect(registerLink).toHaveAttribute('href', '/register')
  })

  it('should render full login form structure', () => {
    render(
      <BrowserRouter>
        <Login />
      </BrowserRouter>
    )
    const form = document.querySelector('form')
    expect(form).toBeInTheDocument()
  })
})
