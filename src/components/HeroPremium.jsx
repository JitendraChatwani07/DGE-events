import React, { useState, useEffect } from 'react'
import '../styles/HeroPremium.css'

function HeroPremium() {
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
    <section id="home" className="hero-premium">
      <div className="hero-background" style={{ transform: `translateY(${scrollY * 0.5}px)` }}>
        <div className="hero-gradient-overlay"></div>
      </div>

      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-label">LUXURY EVENT PLANNING</div>

          <h1 className="hero-title">
            Craft <span className="highlight">Unforgettable</span> Celebrations
          </h1>

          <p className="hero-subtitle">
            From intimate galas to grand celebrations, we transform your vision into an extraordinary experience.
            Trusted by 500+ satisfied clients across India.
          </p>

          <div className="hero-stats-bar">
            <div className="stat-item">
              <div className="stat-icon">🎉</div>
              <div className="stat-info">
                <div className="stat-number">500+</div>
                <div className="stat-label">Events Executed</div>
              </div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <div className="stat-icon">⭐</div>
              <div className="stat-info">
                <div className="stat-number">4.9/5</div>
                <div className="stat-label">Client Rating</div>
              </div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <div className="stat-icon">🏆</div>
              <div className="stat-info">
                <div className="stat-number">15+</div>
                <div className="stat-label">Years Experience</div>
              </div>
            </div>
          </div>

          <div className="hero-cta-group">
            <button className="cta-button primary-cta" onClick={scrollToContact}>
              View Packages & Pricing
              <span className="arrow">→</span>
            </button>
            <button className="cta-button secondary-cta" onClick={() => document.getElementById('about').scrollIntoView({ behavior: 'smooth' })}>
              Explore Our Work
            </button>
          </div>

          <div className="hero-trust">
            <span className="trust-icon">✓</span>
            <span>No Hidden Charges • Transparent Pricing • 100% Satisfaction Guaranteed</span>
          </div>
        </div>

        <div className="hero-image-section">
          <div className="hero-image-card featured">
            <span className="image-badge">Featured</span>
            <div className="image-placeholder">✨</div>
            <div className="image-label">Grand Wedding Reception</div>
          </div>
          <div className="hero-image-card">
            <div className="image-placeholder">🎭</div>
            <div className="image-label">Corporate Gala</div>
          </div>
          <div className="hero-image-card">
            <div className="image-placeholder">💍</div>
            <div className="image-label">Intimate Celebration</div>
          </div>
        </div>
      </div>

      <div className="hero-scroll-indicator">
        <div className="scroll-dot"></div>
        <span>Scroll to discover</span>
      </div>
    </section>
  )
}

export default HeroPremium
