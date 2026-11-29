import React from 'react'
import '../styles/About.css'

function About() {
  const values = [
    {
      icon: '🎯',
      title: 'Precision',
      description: 'Every detail matters. We ensure flawless execution of your vision.'
    },
    {
      icon: '💡',
      title: 'Innovation',
      description: 'Creative solutions tailored to make your event uniquely memorable.'
    },
    {
      icon: '🤝',
      title: 'Partnership',
      description: 'Your success is our success. We work as an extension of your team.'
    },
    {
      icon: '✨',
      title: 'Excellence',
      description: 'Premium quality and attention to detail in every aspect.'
    }
  ]

  return (
    <section id="about" className="about">
      <div className="about-container">
        <div className="section-header">
          <h2>About Delightful Gala Events</h2>
          <p className="section-subtitle">15 years of creating unforgettable moments</p>
        </div>

        <div className="about-content">
          <div className="about-text">
            <h3>Crafting Extraordinary Celebrations Since 2011</h3>
            <p>
              At Delightful Gala Events, we don't just plan events—we create immersive experiences that
              linger in the hearts of your guests long after the celebration ends. With over 15 years of
              expertise in luxury event management, we've orchestrated more than 500 memorable occasions.
            </p>
            <p>
              Our philosophy is simple: every celebration deserves elegance, creativity, and meticulous
              attention to detail. Whether you're planning an intimate gala, a grand wedding, or a corporate
              milestone, our dedicated team transforms your vision into reality.
            </p>
          </div>

          <div className="values-grid">
            {values.map((value, index) => (
              <div key={index} className="value-card">
                <div className="value-icon">{value.icon}</div>
                <h4>{value.title}</h4>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="about-highlight">
          <div className="highlight-item">
            <div className="highlight-number">500+</div>
            <div className="highlight-label">Events Successfully Executed</div>
          </div>
          <div className="highlight-item">
            <div className="highlight-number">98%</div>
            <div className="highlight-label">Client Satisfaction Rate</div>
          </div>
          <div className="highlight-item">
            <div className="highlight-number">15+</div>
            <div className="highlight-label">Years of Excellence</div>
          </div>
          <div className="highlight-item">
            <div className="highlight-number">50+</div>
            <div className="highlight-label">Expert Team Members</div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
