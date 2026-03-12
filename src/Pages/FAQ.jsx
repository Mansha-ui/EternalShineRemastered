import React, { useState } from "react"
import Navbar from "../components/Navbar"
import "../styles/FAQ.css"

function FAQ(){
  const [openIndex, setOpenIndex] = useState(null)

  const faqs = [
    {
      id: 1,
      question: "How do I book an appointment?",
      answer: "You can easily book an appointment through our website using the 'Book Appointment' page. Simply select your preferred service, date, and time, then fill in your details. Alternatively, you can call us directly or visit our salon."
    },
    {
      id: 2,
      question: "What are your working hours?",
      answer: "We are open Monday to Saturday from 10:00 AM to 8:00 PM, and Sunday from 12:00 PM to 6:00 PM. We're closed on national holidays. For special appointments, please contact us in advance."
    },
    {
      id: 3,
      question: "What is your cancellation policy?",
      answer: "We allow free cancellations up to 24 hours before your appointment. Cancellations made within 24 hours may incur a 50% charge. No-shows will be charged in full. Rescheduling is free anytime."
    },
    {
      id: 4,
      question: "Do you offer customized beauty packages?",
      answer: "Yes! We offer customized packages tailored to your specific needs. Please discuss your requirements with our beauty consultants, and we'll create a personalized plan for you."
    },
    {
      id: 5,
      question: "Are the products used hypoallergenic?",
      answer: "We use premium, dermatologically tested products suitable for all skin types. If you have specific allergies, please inform us during booking so we can arrange appropriate alternatives."
    },
    {
      id: 6,
      question: "Do you offer at-home services?",
      answer: "Yes, we offer selected services at home including bridal makeup, hair styling, and basic facials. Please call us to discuss availability and additional service charges."
    },
    {
      id: 7,
      question: "What payment methods do you accept?",
      answer: "We accept cash, credit cards, debit cards, and digital payments (Google Pay, Apple Pay, etc.). You can also pay during the service or online through our website."
    },
    {
      id: 8,
      question: "Do you provide gift vouchers?",
      answer: "Yes! We offer gift vouchers in various denominations. They're perfect for any occasion and can be purchased online or at our salon. They're valid for 12 months from the date of purchase."
    },
    {
      id: 9,
      question: "How long does each service take?",
      answer: "Service durations vary: Hair Styling (45-90 min), Facial (60 min), Makeup (45-120 min), Manicure/Pedicure (60 min), Waxing (30-60 min). Check our services page for specific timings."
    },
    {
      id: 10,
      question: "Can I book multiple services in one visit?",
      answer: "Absolutely! You can combine services on the same day. We'll schedule them efficiently to use your time best. Let our consultants know your preferences when booking."
    }
  ]

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return(
    <>
      <Navbar/>
      <div className="faq-container">
        <div className="faq-wrapper">
          <div className="faq-header">
            <h1>Frequently Asked Questions</h1>
            <p>Find answers to common questions about our services</p>
          </div>

          <div className="faq-content">
            <div className="faq-grid">
              <div className="faq-accordion">
                {faqs.map((faq, index) => (
                  <div key={faq.id} className="faq-item">
                    <button
                      className={`faq-question ${openIndex === index ? "active" : ""}`}
                      onClick={() => toggleAccordion(index)}
                    >
                      <span>{faq.question}</span>
                      <span className="faq-icon">{openIndex === index ? "−" : "+"}</span>
                    </button>
                    {openIndex === index && (
                      <div className="faq-answer">
                        <p>{faq.answer}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="faq-sidebar">
                <div className="faq-card">
                  <h3>Need More Help?</h3>
                  <p>Can't find what you're looking for? Our team is here to help!</p>
                  <a href="/contact" className="action-button">Contact Us</a>
                </div>

                <div className="faq-card">
                  <h3>📞 Call Us</h3>
                  <p>+1 (555) 123-4567</p>
                  <p>Available 10 AM - 8 PM</p>
                </div>

                <div className="faq-card">
                  <h3>📧 Email</h3>
                  <p>support@eternalshine.com</p>
                  <p>Response in 24 hours</p>
                </div>

                <div className="faq-card">
                  <h3>📍 Visit Us</h3>
                  <p>123 Beauty Lane</p>
                  <p>New York, NY 10001</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default FAQ
