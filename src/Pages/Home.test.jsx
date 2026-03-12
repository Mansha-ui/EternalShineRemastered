import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import Home from '../Pages/Home'

vi.mock('../components/Navbar', () => ({
  default: () => <div>Navbar</div>
}))

vi.mock('../components/Testimonials', () => ({
  default: () => <div>Testimonials</div>
}))

vi.mock('../components/Gallery', () => ({
  default: () => <div>Gallery</div>
}))

vi.mock('../components/Promotions', () => ({
  default: () => <div>Promotions</div>
}))

vi.mock('../components/Team', () => ({
  default: () => <div>Team</div>
}))

describe('Home Page', () => {
  it('should render main heading', () => {
    render(
      <BrowserRouter>
        <Home />
      </BrowserRouter>
    )
    expect(screen.getByText('✨ Eternal Shine Beauty Salon')).toBeInTheDocument()
  })

  it('should render the hero section subtitle', () => {
    render(
      <BrowserRouter>
        <Home />
      </BrowserRouter>
    )
    expect(screen.getByText('Discover Premium Beauty Services and Book Your Appointment')).toBeInTheDocument()
  })

  it('should render all navigation buttons', () => {
    render(
      <BrowserRouter>
        <Home />
      </BrowserRouter>
    )
    expect(screen.getByText('View Services')).toBeInTheDocument()
    expect(screen.getByText('Book Appointment')).toBeInTheDocument()
    expect(screen.getByText('Login')).toBeInTheDocument()
    expect(screen.getByText('Register')).toBeInTheDocument()
  })

  it('should have correct number of feature cards', () => {
    render(
      <BrowserRouter>
        <Home />
      </BrowserRouter>
    )
    const featureCards = document.querySelectorAll('.feature-card')
    expect(featureCards.length).toBeGreaterThan(0)
  })

  it('should render "Why Choose Us?" section', () => {
    render(
      <BrowserRouter>
        <Home />
      </BrowserRouter>
    )
    expect(screen.getByText('Why Choose Us?')).toBeInTheDocument()
  })

  it('should have feature cards with icons and descriptions', () => {
    render(
      <BrowserRouter>
        <Home />
      </BrowserRouter>
    )
    expect(screen.getByText('Premium Services')).toBeInTheDocument()
    expect(screen.getByText('Easy Booking')).toBeInTheDocument()
  })

  it('should render Navbar component', () => {
    render(
      <BrowserRouter>
        <Home />
      </BrowserRouter>
    )
    expect(screen.getByText('Navbar')).toBeInTheDocument()
  })
})
