import React, { useState, useEffect } from 'react'
import '../styles/HeroDynamic.css'

function HeroDynamic() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToContact = () => {
    const element = document.getElementById('contact')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="home" className="hero-dynamic">
      <div className="hero-background">
        <div className="hero-gradient-1" style={{ transform: `translateY(${scrollY * 0.5}px)` }}></div>
        <div className="hero-gradient-2" style={{ transform: `translateY(${scrollY * 0.3}px)` }}></div>
      </div>

      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-label">Welcome to Luxury Events</div>
          <h1 className="hero-title">We Don't Just Plan, We Craft Memorable Celebrations</h1>
          <p className="hero-description">
            From intimate galas to grand celebrations, we transform your vision into an unforgettable experience with elegance, creativity, and meticulous attention to detail.
          </p>

          <div className="hero-cta-group">
            <button className="cta-button primary" onClick={scrollToContact}>
              Plan Your Event
            </button>
            <button className="cta-button secondary" onClick={() => document.getElementById('about').scrollIntoView({ behavior: 'smooth' })}>
              Learn More
            </button>
          </div>

          <div className="hero-stats">
            <div className="stat">
              <div className="stat-number">500+</div>
              <div className="stat-label">Events Planned</div>
            </div>
            <div className="stat">
              <div className="stat-number">98%</div>
              <div className="stat-label">Client Satisfaction</div>
            </div>
            <div className="stat">
              <div className="stat-number">15+</div>
              <div className="stat-label">Years Experience</div>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="floating-card card-1">
            <div className="card-icon">✨</div>
            <div className="card-text">Luxury Design</div>
          </div>
          <div className="floating-card card-2">
            <div className="card-icon">🎭</div>
            <div className="card-text">Perfect Execution</div>
          </div>
          <div className="floating-card card-3">
            <div className="card-icon">💎</div>
            <div className="card-text">Premium Services</div>
          </div>
        </div>
      </div>

      <div className="hero-scroll-indicator">
        <span>Scroll to explore</span>
        <div className="scroll-arrow">↓</div>
      </div>
    </section>
  )
}

export default HeroDynamic
