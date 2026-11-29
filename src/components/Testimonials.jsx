import React, { useState } from 'react'
import '../styles/Testimonials.css'

function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const testimonials = [
    {
      id: 1,
      name: 'Priya & Rajesh',
      event: 'Wedding Celebration',
      text: 'DGE Events transformed our wedding into a magical experience. Every detail was perfectly executed, and our guests are still talking about it!',
      rating: 5,
      image: '👰'
    },
    {
      id: 2,
      name: 'Amit Kumar',
      event: 'Corporate Gala',
      text: 'Professional, creative, and extremely organized. They managed our corporate event flawlessly. Highly recommended!',
      rating: 5,
      image: '🎩'
    },
    {
      id: 3,
      name: 'Sneha Sharma',
      event: 'Birthday Gala',
      text: 'My 50th birthday was unforgettable thanks to their innovative ideas and impeccable execution. Truly exceptional service!',
      rating: 5,
      image: '🎉'
    },
    {
      id: 4,
      name: 'Vikram Patel',
      event: 'Wedding Reception',
      text: 'From concept to completion, they handled everything with grace and professionalism. Our celebration exceeded all expectations.',
      rating: 5,
      image: '💐'
    }
  ]

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="testimonials">
      <div className="testimonials-container">
        <div className="section-header">
          <h2>What Our Clients Say</h2>
          <p className="section-subtitle">Join hundreds of satisfied clients</p>
        </div>

        <div className="testimonials-carousel">
          <div className="carousel-wrapper">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className={`testimonial-card ${index === currentIndex ? 'active' : ''}`}
              >
                <div className="testimonial-rating">
                  {'⭐'.repeat(testimonial.rating)}
                </div>

                <p className="testimonial-text">"{testimonial.text}"</p>

                <div className="testimonial-author">
                  <div className="author-avatar">{testimonial.image}</div>
                  <div>
                    <div className="author-name">{testimonial.name}</div>
                    <div className="author-event">{testimonial.event}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button className="carousel-nav prev" onClick={prevTestimonial}>←</button>
          <button className="carousel-nav next" onClick={nextTestimonial}>→</button>

          <div className="carousel-dots">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`dot ${index === currentIndex ? 'active' : ''}`}
                onClick={() => setCurrentIndex(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
