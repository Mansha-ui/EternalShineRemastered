import React from "react"
import Navbar from "../components/Navbar"
import "./services.css"

function Services(){
  const services = [
    {
      id: 1,
      name: "Hair Styling",
      icon: "💇",
      description: "Professional hair styling, cutting, and coloring services to enhance your look.",
      price: "$35+"
    },
    {
      id: 2,
      name: "Facial Treatment",
      icon: "💆",
      description: "Rejuvenate your skin with our premium facial treatments and skincare solutions.",
      price: "$45+"
    },
    {
      id: 3,
      name: "Makeup Artistry",
      icon: "💄",
      description: "Expert makeup application for any occasion - parties, weddings, or everyday look.",
      price: "$40+"
    },
    {
      id: 4,
      name: "Manicure & Pedicure",
      icon: "💅",
      description: "Pamper your nails with our luxurious manicure and pedicure services.",
      price: "$25+"
    },
    {
      id: 5,
      name: "Waxing",
      icon: "✨",
      description: "Smooth and flawless skin with our professional waxing services.",
      price: "$20+"
    },
    {
      id: 6,
      name: "Hair Spa",
      icon: "🧴",
      description: "Deep conditioning and relaxing hair spa treatments for healthy, shiny hair.",
      price: "$30+"
    }
  ]

  return(
    <>
      <Navbar/>
      <div className="services-container">
        <div className="services-content">
          <div className="services-header">
            <h2>Our Services</h2>
            <p>Choose from our wide range of premium beauty and salon services</p>
          </div>

          <div className="services-grid">
            {services.map((service) => (
              <div key={service.id} className="service-card">
                <div className="service-icon">{service.icon}</div>
                <div className="service-content">
                  <h3>{service.name}</h3>
                  <p>{service.description}</p>
                  <div className="service-price">{service.price}</div>
                  <button className="btn-secondary">Book Now</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

export default Services