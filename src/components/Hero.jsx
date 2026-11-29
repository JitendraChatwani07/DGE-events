import React from 'react'
import '../styles/Hero.css'

function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById('contact')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <h1 className="hero-title">Delightful Gala Events</h1>
        <p className="hero-subtitle">Crafting Unforgettable Moments, One Celebration at a Time</p>
        <p className="hero-description">
          Experience luxury event planning with personalized service and attention to detail
        </p>
        <button className="cta-button" onClick={scrollToContact}>
          Plan Your Event
        </button>
      </div>
      <div className="hero-overlay"></div>
    </section>
  )
}

export default Hero
