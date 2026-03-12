import React from "react"
import "../styles/Testimonials.css"

function Testimonials(){
  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      image: "👩",
      service: "Hair Styling",
      rating: 5,
      text: "Absolutely amazing experience! The stylists were professional and attentive. My hair looks incredible. Highly recommended!",
      date: "2 weeks ago"
    },
    {
      id: 2,
      name: "Emily Chen",
      image: "👩‍🦱",
      service: "Facial Treatment",
      rating: 5,
      text: "The facial treatment left my skin glowing! The staff was so friendly and made me feel so relaxed. Will definitely come back.",
      date: "1 week ago"
    },
    {
      id: 3,
      name: "Jessica Martinez",
      image: "👩‍🦳",
      service: "Makeup Artistry",
      rating: 5,
      text: "The makeup artist was incredibly talented. She understood my vision and delivered beyond expectations. Perfect for my wedding!",
      date: "3 days ago"
    },
    {
      id: 4,
      name: "Amanda Williams",
      image: "👩‍🦲",
      service: "Nail Care",
      rating: 5,
      text: "Best manicure and pedicure I've ever had! The attention to detail is amazing. Love this place!",
      date: "5 days ago"
    },
    {
      id: 5,
      name: "Lisa Anderson",
      image: "👩",
      service: "Hair Spa",
      rating: 5,
      text: "My hair has never felt better! The hair spa treatment was so relaxing and rejuvenating. Already booked my next appointment!",
      date: "1 week ago"
    },
    {
      id: 6,
      name: "Michelle Brown",
      image: "👩‍🦱",
      service: "Waxing",
      rating: 5,
      text: "Professional, hygienic, and pain-free! The staff knows their craft. Best waxing experience ever!",
      date: "10 days ago"
    }
  ]

  return(
    <div className="testimonials-section">
      <div className="testimonials-container">
        <div className="testimonials-header">
          <h2>What Our Clients Say</h2>
          <p>Real experiences from our happy customers</p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="testimonial-card">
              <div className="testimonial-header-card">
                <div className="testimonial-avatar">{testimonial.image}</div>
                <div className="testimonial-info">
                  <h4>{testimonial.name}</h4>
                  <p className="service-name">{testimonial.service}</p>
                </div>
              </div>

              <div className="testimonial-rating">
                {"⭐".repeat(testimonial.rating)}
              </div>

              <p className="testimonial-text">"{testimonial.text}"</p>

              <p className="testimonial-date">{testimonial.date}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Testimonials
