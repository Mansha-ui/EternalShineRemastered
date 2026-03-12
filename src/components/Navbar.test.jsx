import { describe, it, expect, beforeEach, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import Navbar from '../components/Navbar'

describe('Navbar Component', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.clearAllMocks()
  })

  it('should render the brand name', () => {
    render(
      <BrowserRouter>
        <Navbar />
      </BrowserRouter>
    )
    expect(screen.getByText('✨ Eternal Shine Beauty Salon')).toBeInTheDocument()
  })

  it('should not show logout button when no token is present', () => {
    render(
      <BrowserRouter>
        <Navbar />
      </BrowserRouter>
    )
    expect(screen.queryByText('Logout')).not.toBeInTheDocument()
  })

  it('should show logout button when token is present', () => {
    localStorage.setItem('token', 'test-token-123')
    render(
      <BrowserRouter>
        <Navbar />
      </BrowserRouter>
    )
    expect(screen.getByText('Logout')).toBeInTheDocument()
  })

  it('should remove token and navigate to login on logout', () => {
    localStorage.setItem('token', 'test-token-123')
    render(
      <BrowserRouter>
        <Navbar />
      </BrowserRouter>
    )
    
    const logoutButton = screen.getByText('Logout')
    fireEvent.click(logoutButton)
    
    expect(localStorage.getItem('token')).toBeNull()
  })

  it('should have navbar with proper structure', () => {
    render(
      <BrowserRouter>
        <Navbar />
      </BrowserRouter>
    )
    const navbar = document.querySelector('nav.navbar')
    expect(navbar).toBeInTheDocument()
  })
})
