import React from "react"
import "../styles/Promotions.css"

function Promotions(){
  const offers = [
    {
      id: 1,
      title: "Summer Special",
      discount: "30% OFF",
      description: "All hair services",
      icon: "☀️",
      color: "gradient-orange"
    },
    {
      id: 2,
      title: "Couple Deal",
      discount: "25% OFF",
      description: "Book 2 services together",
      icon: "💑",
      color: "gradient-pink"
    },
    {
      id: 3,
      title: "New Client",
      discount: "20% OFF",
      description: "First appointment",
      icon: "🎉",
      color: "gradient-blue"
    },
    {
      id: 4,
      title: "Loyalty Rewards",
      discount: "BUY 5 GET 1",
      description: "After every 5 bookings",
      icon: "🎁",
      color: "gradient-green"
    }
  ]

  return(
    <div className="promotions-section">
      <div className="promotions-container">
        <div className="promotions-header">
          <h2>🎁 Special Offers & Promotions</h2>
          <p>Enjoy amazing discounts on our premium services</p>
        </div>

        <div className="offers-grid">
          {offers.map((offer) => (
            <div key={offer.id} className={`offer-card ${offer.color}`}>
              <div className="offer-icon">{offer.icon}</div>
              <h3>{offer.title}</h3>
              <div className="discount-badge">{offer.discount}</div>
              <p>{offer.description}</p>
              <button className="offer-btn">Claim Now</button>
            </div>
          ))}
        </div>

        <div className="promo-banner">
          <div className="banner-content">
            <h3>⏰ Limited Time Offer!</h3>
            <p>Subscribe to our newsletter and get additional 5% discount on your first appointment</p>
            <div className="email-input">
              <input type="email" placeholder="Enter your email" />
              <button>Subscribe</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Promotions
