import React, { useState } from "react"
import Navbar from "../components/Navbar"
import "./BookAppointment.css"

function BookAppointment(){
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    date: "",
    time: "",
    notes: ""
  })

  const [success, setSuccess] = useState(false)
  const [error, setError] = useState("")

  const services = [
    "Hair Styling",
    "Facial Treatment",
    "Makeup Artistry",
    "Manicure & Pedicure",
    "Waxing",
    "Hair Spa"
  ]

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")
    setSuccess(false)

    // Validate form
    if (!formData.name || !formData.email || !formData.phone || !formData.service || !formData.date || !formData.time) {
      setError("Please fill in all required fields.")
      return
    }

    try {
      const response = await fetch("http://localhost:5000/api/appointments/book", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData)
      })

      const data = await response.json()

      if (response.ok) {
        setSuccess(true)
        // Reset form
        setFormData({
          name: "",
          email: "",
          phone: "",
          service: "",
          date: "",
          time: "",
          notes: ""
        })
        setTimeout(() => setSuccess(false), 3000)
      } else {
        setError(data.message || "Failed to book appointment.")
      }
    } catch (err) {
      setError("Server error. Please try again later.")
      console.error(err)
    }
  }

  return (
    <>
      <Navbar/>
      <div className="book-appointment-container">
        <div className="book-appointment-wrapper">
          <div className="book-appointment-card">
            <div className="book-header">
              <h2>Book Your Appointment</h2>
              <p>Schedule your beauty service at Eternal Shine</p>
            </div>

            {success && <div className="success-message">✓ Appointment booked successfully! We'll contact you soon.</div>}
            {error && <div className="error-message">✗ {error}</div>}

            <form className="book-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone">Phone Number *</label>
                  <input
                    id="phone"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+1 (555) 123-4567"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="service">Service *</label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                  >
                    <option value="">Select a service</option>
                    {services.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="date">Select Date *</label>
                  <input
                    id="date"
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="time">Select Time *</label>
                  <input
                    id="time"
                    type="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="notes">Additional Notes</label>
                <textarea
                  id="notes"
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Any special requests or preferences?"
                  rows="3"
                ></textarea>
              </div>

              <button type="submit" className="submit-button">
                Book Appointment
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  )
}

export default BookAppointment