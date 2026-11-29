import React, { useState } from 'react'
import '../styles/Gallery.css'

function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null)

  const images = [
    { id: 1, src: '/media/WhatsApp Image 2026-11-30 at 00.46.27 (1).jpeg', alt: 'Event Gallery 1' },
    { id: 2, src: '/media/WhatsApp Image 2026-11-30 at 00.46.27.jpeg', alt: 'Event Gallery 2' },
    { id: 3, src: '/media/WhatsApp Image 2026-11-30 at 00.46.28 (1).jpeg', alt: 'Event Gallery 3' },
    { id: 4, src: '/media/WhatsApp Image 2026-11-30 at 00.46.28.jpeg', alt: 'Event Gallery 4' },
    { id: 5, src: '/media/WhatsApp Image 2026-11-30 at 00.46.29 (1).jpeg', alt: 'Event Gallery 5' },
    { id: 6, src: '/media/WhatsApp Image 2026-11-30 at 00.46.29 (2).jpeg', alt: 'Event Gallery 6' },
    { id: 7, src: '/media/WhatsApp Image 2026-11-30 at 00.46.29.jpeg', alt: 'Event Gallery 7' },
    { id: 8, src: '/media/WhatsApp Image 2026-11-30 at 00.46.30 (1).jpeg', alt: 'Event Gallery 8' },
    { id: 9, src: '/media/WhatsApp Image 2026-11-30 at 00.46.30.jpeg', alt: 'Event Gallery 9' },
    { id: 10, src: '/media/WhatsApp Image 2026-11-30 at 00.46.31.jpeg', alt: 'Event Gallery 10' }
  ]

  return (
    <section id="gallery" className="gallery">
      <div className="gallery-container">
        <h2>Gallery</h2>
        <p className="section-subtitle">Moments from our memorable events</p>

        <div className="gallery-grid">
          {images.map(image => (
            <div
              key={image.id}
              className="gallery-item"
              onClick={() => setSelectedImage(image)}
            >
              <img src={image.src} alt={image.alt} />
              <div className="gallery-overlay">
                <span className="view-icon">🔍</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedImage && (
        <div className="modal" onClick={() => setSelectedImage(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <button className="close-modal" onClick={() => setSelectedImage(null)}>✕</button>
            <img src={selectedImage.src} alt={selectedImage.alt} />
          </div>
        </div>
      )}
    </section>
  )
}

export default Gallery
