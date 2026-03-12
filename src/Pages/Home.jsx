import React from "react"
import Navbar from "../components/Navbar"
import Testimonials from "../components/Testimonials"
import Gallery from "../components/Gallery"
import Promotions from "../components/Promotions"
import Team from "../components/Team"
import { useNavigate } from "react-router-dom"
import "./Home.css"

function Home(){
  const navigate = useNavigate()

  return(
    <>
      <Navbar/>
      <div className="home-container">
        <div className="home-content">
          <div className="hero-section">
            <h1>✨ Eternal Shine Beauty Salon</h1>
            <p>Discover Premium Beauty Services and Book Your Appointment</p>
            
            <div className="hero-buttons">
              <button onClick={() => navigate("/services")}>
                View Services
              </button>
              <button onClick={() => navigate("/appointment")} className="btn-secondary">
                Book Appointment
              </button>
              <button onClick={() => navigate("/login")} className="btn-outline">
                Login
              </button>
              <button onClick={() => navigate("/register")} className="btn-secondary">
                Register
              </button>
            </div>
          </div>

          <div className="features-section">
            <h2 style={{ textAlign: "center", marginBottom: "1rem" }}>Why Choose Us?</h2>
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon">💎</div>
                <h3>Premium Services</h3>
                <p>Experience the finest beauty treatments with our professional experts.</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">⏰</div>
                <h3>Easy Booking</h3>
                <p>Book your appointments instantly online, 24/7, at your convenience.</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">👥</div>
                <h3>Expert Team</h3>
                <p>Trained professionals dedicated to making you feel beautiful and confident.</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">🏆</div>
                <h3>Quality Assured</h3>
                <p>We use premium products and follow international beauty standards.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Promotions Section */}
      <Promotions/>

      {/* Team Section */}
      <Team/>

      {/* Gallery Section */}
      <Gallery/>

      {/* Testimonials Section */}
      <Testimonials/>

      {/* Call to Action Section */}
      <div className="cta-section">
        <div className="cta-container">
          <h2>Ready to Transform Your Look?</h2>
          <p>Book your appointment today and experience the Eternal Shine difference</p>
          <div className="cta-buttons">
            <button onClick={() => navigate("/appointment")} className="cta-button">
              Book Now
            </button>
            <button onClick={() => navigate("/contact")} className="cta-button-outline">
              Contact Us
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-section">
            <h3>✨ Eternal Shine</h3>
            <p>Your beauty, our passion. Delivering excellence in every service.</p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/services">Services</a></li>
              <li><a href="/faq">FAQ</a></li>
              <li><a href="/contact">Contact</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Services</h4>
            <ul>
              <li><a href="/services">Hair Styling</a></li>
              <li><a href="/services">Facial Treatment</a></li>
              <li><a href="/services">Makeup Artistry</a></li>
              <li><a href="/services">Nail Care</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Follow Us</h4>
            <div className="footer-social">
              <a href="#">Facebook</a>
              <a href="#">Instagram</a>
              <a href="#">Twitter</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 Eternal Shine Beauty Salon. All rights reserved.</p>
        </div>
      </footer>
    </>
  )
}

export default Home