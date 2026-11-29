import React, { useState } from 'react'
import '../styles/ContactPremium.css'

function ContactPremium() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: '',
    eventDate: '',
    budget: '',
    message: ''
  })

  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      })

      if (response.ok) {
        setSubmitted(true)
        setFormData({
          name: '',
          email: '',
          phone: '',
          eventType: '',
          eventDate: '',
          budget: '',
          message: ''
        })
        setTimeout(() => setSubmitted(false), 5000)
      } else {
        setError('Failed to send inquiry. Please try again.')
      }
    } catch (err) {
      setError('Error sending inquiry. Please check your connection.')
      console.error('Form submission error:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" className="contact-premium">
      <div className="contact-background"></div>

      <div className="contact-container">
        <div className="contact-header">
          <h2>Let's Plan Your Event</h2>
          <p className="section-subtitle">
            Share your vision, and we'll create something extraordinary.
            Our team will reach out within 24 hours.
          </p>
        </div>

        <div className="contact-content">
          <div className="contact-benefits">
            <div className="benefit-card">
              <div className="benefit-icon">📞</div>
              <h3>Quick Response</h3>
              <p>We respond to all inquiries within 24 hours with a personalized consultation.</p>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">💰</div>
              <h3>Transparent Pricing</h3>
              <p>No hidden charges. Get a detailed quote customized to your budget and vision.</p>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">🎯</div>
              <h3>Expert Team</h3>
              <p>50+ professionals with 15+ years of experience ready to execute your event.</p>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">✅</div>
              <h3>Guaranteed Satisfaction</h3>
              <p>100% satisfaction guarantee. Your event, executed flawlessly.</p>
            </div>
          </div>

          <div className="contact-form-wrapper">
            <form className="contact-form-premium" onSubmit={handleSubmit}>
              {submitted && (
                <div className="success-message-premium">
                  <span className="success-icon">✓</span>
                  <div>
                    <h3>Thank You!</h3>
                    <p>Your inquiry has been received. Our team will contact you within 24 hours with personalized recommendations.</p>
                  </div>
                </div>
              )}

              {error && (
                <div className="error-message-premium">
                  <span className="error-icon">✕</span>
                  <span>{error}</span>
                </div>
              )}

              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Your full name"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="your.email@example.com"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone Number *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="eventType">Event Type *</label>
                  <select
                    id="eventType"
                    name="eventType"
                    value={formData.eventType}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select an event type</option>
                    <option value="Wedding">💍 Wedding Celebration</option>
                    <option value="Corporate">🏢 Corporate Event</option>
                    <option value="Gala">✨ Gala Dinner</option>
                    <option value="Birthday">🎂 Birthday Gala</option>
                    <option value="Anniversary">💫 Anniversary Party</option>
                    <option value="Other">🎪 Other Event</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="eventDate">Event Date</label>
                  <input
                    type="date"
                    id="eventDate"
                    name="eventDate"
                    value={formData.eventDate}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="budget">Budget Range</label>
                <select
                  id="budget"
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                >
                  <option value="">Select your budget</option>
                  <option value="Starter">Starter Package - ₹2,00,000+</option>
                  <option value="Premium">Premium Package - ₹5,00,000+</option>
                  <option value="Luxury">Luxury Package - ₹10,00,000+</option>
                  <option value="Custom">Custom Quote</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="message">Tell Us About Your Vision</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  placeholder="Share your event ideas, themes, special requirements, or any other details that would help us understand your vision..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="submit-button-premium"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="spinner"></span>
                    Sending Your Inquiry...
                  </>
                ) : (
                  <>
                    Get Your Personalized Quote
                    <span className="submit-arrow">→</span>
                  </>
                )}
              </button>

              <p className="form-footer">
                By submitting this form, you agree to be contacted by our team. We respect your privacy.
              </p>
            </form>
          </div>
        </div>

        <div className="contact-alternative">
          <h3>Prefer to Connect Directly?</h3>
          <div className="alternative-methods">
            <a href="mailto:adityajain0749@gmail.com" className="method-card">
              <span className="method-icon">✉️</span>
              <span className="method-name">Email Us</span>
              <span className="method-detail">adityajain0749@gmail.com</span>
            </a>
            <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer" className="method-card">
              <span className="method-icon">💚</span>
              <span className="method-name">WhatsApp</span>
              <span className="method-detail">Quick Chat</span>
            </a>
            <div className="method-card">
              <span className="method-icon">📞</span>
              <span className="method-name">Call Us</span>
              <span className="method-detail">+91 XXXXX XXXXX</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactPremium
