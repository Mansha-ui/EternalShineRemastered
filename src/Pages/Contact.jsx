import React, { useState } from "react"
import Navbar from "../components/Navbar"
import "../styles/Contact.css"

function Contact(){
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Here you would send data to your backend
    console.log(formData)
    setSubmitted(true)
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: ""
    })
    setTimeout(() => setSubmitted(false), 3000)
  }

  return(
    <>
      <Navbar/>
      <div className="contact-container">
        <div className="contact-wrapper">
          <div className="contact-header">
            <h1>Get In Touch</h1>
            <p>We'd love to hear from you. Send us a message!</p>
          </div>

          <div className="contact-content">
            <div className="contact-form-section">
              {submitted && <div className="success-alert">✓ Message sent successfully! We'll get back to you soon.</div>}
              
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your Name"
                    required
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="phone">Phone Number</label>
                    <input
                      id="phone"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <input
                    id="subject"
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="How can we help?"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Your message here..."
                    rows="6"
                    required
                  ></textarea>
                </div>

                <button type="submit" className="submit-btn">Send Message</button>
              </form>
            </div>

            <div className="contact-info-section">
              <div className="info-card">
                <div className="info-icon">📞</div>
                <h3>Phone</h3>
                <p>+1 (555) 123-4567</p>
                <p className="info-help">9 AM - 8 PM, 7 days a week</p>
              </div>

              <div className="info-card">
                <div className="info-icon">📧</div>
                <h3>Email</h3>
                <p>support@eternalshine.com</p>
                <p className="info-help">We reply within 24 hours</p>
              </div>

              <div className="info-card">
                <div className="info-icon">📍</div>
                <h3>Address</h3>
                <p>123 Beauty Lane</p>
                <p className="info-help">New York, NY 10001</p>
              </div>

              <div className="info-card">
                <div className="info-icon">🕐</div>
                <h3>Hours</h3>
                <p>Mon - Sat: 10 AM - 8 PM</p>
                <p className="info-help">Sun: 12 PM - 6 PM</p>
              </div>

              <div className="social-section">
                <h3>Follow Us</h3>
                <div className="social-links">
                  <a href="#" className="social-icon">f</a>
                  <a href="#" className="social-icon">👍</a>
                  <a href="#" className="social-icon">📷</a>
                  <a href="#" className="social-icon">𝕏</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Contact
