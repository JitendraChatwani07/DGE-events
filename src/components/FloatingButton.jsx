import React, { useState, useEffect } from 'react'
import '../styles/FloatingButton.css'

function FloatingButton() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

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
    <div className={`floating-button ${isVisible ? 'visible' : ''}`}>
      <button className="float-btn-primary" onClick={scrollToContact}>
        <span className="btn-icon">💬</span>
        <span className="btn-text">Get In Touch</span>
      </button>
      <div className="float-btn-secondary">
        <a href="mailto:adityajain0749@gmail.com" title="Email">✉️</a>
        <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer" title="WhatsApp">💚</a>
      </div>
    </div>
  )
}

export default FloatingButton
