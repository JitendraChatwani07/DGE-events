import React from 'react'
import '../styles/Events.css'

function Events() {
  const eventTypes = [
    {
      id: 1,
      name: 'Gala Dinners',
      description: 'Elegant and sophisticated formal dinners with curated experiences',
      icon: '🍽️'
    },
    {
      id: 2,
      name: 'Wedding Celebrations',
      description: 'Personalized wedding events that reflect your unique love story',
      icon: '💍'
    },
    {
      id: 3,
      name: 'Corporate Events',
      description: 'Professional gatherings designed to impress and inspire',
      icon: '🏢'
    },
    {
      id: 4,
      name: 'Birthday Galas',
      description: 'Memorable milestone celebrations with custom themes and entertainment',
      icon: '🎂'
    },
    {
      id: 5,
      name: 'Anniversary Parties',
      description: 'Intimate celebrations honoring special milestones and relationships',
      icon: '💫'
    },
    {
      id: 6,
      name: 'Social Gatherings',
      description: 'Exclusive events for networking, socializing, and entertainment',
      icon: '🎪'
    }
  ]

  return (
    <section id="events" className="events">
      <div className="events-container">
        <h2>Our Events</h2>
        <p className="section-subtitle">Specialized in creating memorable occasions</p>

        <div className="events-grid">
          {eventTypes.map(event => (
            <div key={event.id} className="event-card">
              <div className="event-icon">{event.icon}</div>
              <h3>{event.name}</h3>
              <p>{event.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Events
