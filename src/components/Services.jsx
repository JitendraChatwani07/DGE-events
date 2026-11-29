import React, { useState } from 'react'
import '../styles/Services.css'

function Services() {
  const [activeService, setActiveService] = useState(0)

  const services = [
    {
      id: 1,
      title: 'Gala Dinners',
      description: 'Elegant and sophisticated formal dinners with curated experiences, premium catering, and refined entertainment.',
      icon: '🍽️',
      features: ['Venue Selection', 'Catering', 'Entertainment', 'Decor Design'],
      color: 'gradient-purple'
    },
    {
      id: 2,
      title: 'Wedding Celebrations',
      description: 'Personalized wedding events that reflect your unique love story with every detail perfectly orchestrated.',
      icon: '💍',
      features: ['Venue Management', 'Guest Coordination', 'Photography', 'Decoration'],
      color: 'gradient-pink'
    },
    {
      id: 3,
      title: 'Corporate Events',
      description: 'Professional gatherings designed to impress, inspire, and strengthen business relationships.',
      icon: '🏢',
      features: ['Event Planning', 'AV & Tech Setup', 'Catering', 'Logistics'],
      color: 'gradient-blue'
    },
    {
      id: 4,
      title: 'Birthday Galas',
      description: 'Memorable milestone celebrations with custom themes, entertainment, and unforgettable moments.',
      icon: '🎂',
      features: ['Theme Design', 'Entertainment', 'Cake & Catering', 'Photography'],
      color: 'gradient-gold'
    },
    {
      id: 5,
      title: 'Anniversary Parties',
      description: 'Intimate celebrations honoring special milestones and relationships with heartfelt personalization.',
      icon: '💫',
      features: ['Intimate Setup', 'Special Requests', 'Decor', 'Entertainment'],
      color: 'gradient-rose'
    },
    {
      id: 6,
      title: 'Social Gatherings',
      description: 'Exclusive events for networking, socializing, and entertainment with professional coordination.',
      icon: '🎪',
      features: ['Venue Setup', 'Entertainment', 'Catering', 'Guest Management'],
      color: 'gradient-teal'
    }
  ]

  return (
    <section id="services" className="services">
      <div className="services-container">
        <div className="section-header">
          <h2>Our Services</h2>
          <p className="section-subtitle">
            Comprehensive event planning solutions tailored to your needs
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div
              key={service.id}
              className={`service-card ${service.color} ${activeService === index ? 'active' : ''}`}
              onMouseEnter={() => setActiveService(index)}
              onMouseLeave={() => setActiveService(0)}
            >
              <div className="service-header">
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
              </div>

              <p className="service-description">{service.description}</p>

              <div className="service-features">
                {service.features.map((feature, idx) => (
                  <div key={idx} className="feature-tag">{feature}</div>
                ))}
              </div>

              <div className="service-arrow">→</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
