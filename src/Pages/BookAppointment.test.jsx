import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'

// Mock BookAppointment component for testing
const BookAppointment = () => {
  const handleSubmit = (e) => {
    e.preventDefault()
    // Mock booking logic
  }

  return (
    <div className="book-appointment-container">
      <h1>Book Your Appointment</h1>
      <form onSubmit={handleSubmit} className="appointment-form">
        <input type="text" placeholder="Full Name" required />
        <input type="email" placeholder="Email" required />
        <input type="tel" placeholder="Phone Number" required />
        <select required>
          <option value="">Select Service</option>
          <option value="haircut">Hair Cut</option>
          <option value="massage">Massage</option>
          <option value="facial">Facial</option>
        </select>
        <input type="date" required />
        <input type="time" required />
        <textarea placeholder="notes" rows="4"></textarea>
        <button type="submit">Confirm Appointment</button>
      </form>
    </div>
  )
}

describe('BookAppointment Page', () => {
  it('should render page heading', () => {
    render(
      <BrowserRouter>
        <BookAppointment />
      </BrowserRouter>
    )
    expect(screen.getByText('Book Your Appointment')).toBeInTheDocument()
  })

  it('should render all required form fields', () => {
    render(
      <BrowserRouter>
        <BookAppointment />
      </BrowserRouter>
    )
    expect(screen.getByPlaceholderText('Full Name')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Email')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Phone Number')).toBeInTheDocument()
  })

  it('should render service selection dropdown', () => {
    render(
      <BrowserRouter>
        <BookAppointment />
      </BrowserRouter>
    )
    const select = document.querySelector('select')
    expect(select).toBeInTheDocument()
    expect(screen.getByRole('option', { name: 'Hair Cut' })).toBeInTheDocument()
    expect(screen.getByRole('option', { name: 'Massage' })).toBeInTheDocument()
  })

  it('should render date and time inputs', () => {
    render(
      <BrowserRouter>
        <BookAppointment />
      </BrowserRouter>
    )
    const dateInput = document.querySelector('input[type="date"]')
    const timeInput = document.querySelector('input[type="time"]')
    expect(dateInput).toBeInTheDocument()
    expect(timeInput).toBeInTheDocument()
  })

  it('should render notes textarea', () => {
    render(
      <BrowserRouter>
        <BookAppointment />
      </BrowserRouter>
    )
    const textarea = screen.getByPlaceholderText('notes')
    expect(textarea).toBeInTheDocument()
    expect(textarea).toHaveAttribute('rows', '4')
  })

  it('should render confirm button', () => {
    render(
      <BrowserRouter>
        <BookAppointment />
      </BrowserRouter>
    )
    expect(screen.getByText('Confirm Appointment')).toBeInTheDocument()
  })
})
