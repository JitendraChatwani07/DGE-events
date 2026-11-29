import React, { useState } from 'react'
import '../styles/GalleryPremium.css'

function GalleryPremium() {
  const [selectedImage, setSelectedImage] = useState(null)
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = ['all', 'weddings', 'corporate', 'galas']

  const galleryItems = [
    { id: 1, category: 'weddings', src: '/media/WhatsApp Image 2026-11-30 at 00.46.27 (1).jpeg', title: 'Grand Wedding Reception', type: '💍' },
    { id: 2, category: 'weddings', src: '/media/WhatsApp Image 2026-11-30 at 00.46.27.jpeg', title: 'Intimate Wedding Ceremony', type: '💍' },
    { id: 3, category: 'galas', src: '/media/WhatsApp Image 2026-11-30 at 00.46.28 (1).jpeg', title: 'Luxury Gala Evening', type: '✨' },
    { id: 4, category: 'corporate', src: '/media/WhatsApp Image 2026-11-30 at 00.46.28.jpeg', title: 'Corporate Gala Dinner', type: '🏢' },
    { id: 5, category: 'weddings', src: '/media/WhatsApp Image 2026-11-30 at 00.46.29 (1).jpeg', title: 'Elegant Wedding Setup', type: '💍' },
    { id: 6, category: 'galas', src: '/media/WhatsApp Image 2026-11-30 at 00.46.29 (2).jpeg', title: 'Premium Event Decor', type: '✨' },
    { id: 7, category: 'corporate', src: '/media/WhatsApp Image 2026-11-30 at 00.46.29.jpeg', title: 'Professional Event', type: '🏢' },
    { id: 8, category: 'weddings', src: '/media/WhatsApp Image 2026-11-30 at 00.46.30 (1).jpeg', title: 'Reception Celebration', type: '💍' },
    { id: 9, category: 'galas', src: '/media/WhatsApp Image 2026-11-30 at 00.46.30.jpeg', title: 'Gala Event Setup', type: '✨' },
    { id: 10, category: 'corporate', src: '/media/WhatsApp Image 2026-11-30 at 00.46.31.jpeg', title: 'Corporate Celebration', type: '🏢' }
  ]

  const filteredItems = selectedCategory === 'all'
    ? galleryItems
    : galleryItems.filter(item => item.category === selectedCategory)

  return (
    <section id="gallery" className="gallery-premium">
      <div className="gallery-container">
        <div className="section-header">
          <h2>Our Work Gallery</h2>
          <p className="section-subtitle">Explore our portfolio of beautifully executed events</p>
        </div>

        <div className="gallery-filters">
          {categories.map(category => (
            <button
              key={category}
              className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category === 'all' && 'All Events'}
              {category === 'weddings' && '💍 Weddings'}
              {category === 'corporate' && '🏢 Corporate'}
              {category === 'galas' && '✨ Galas'}
            </button>
          ))}
        </div>

        <div className="gallery-grid">
          {filteredItems.map(item => (
            <div
              key={item.id}
              className="gallery-item-premium"
              onClick={() => setSelectedImage(item)}
            >
              <img src={item.src} alt={item.title} />
              <div className="gallery-overlay-premium">
                <div className="overlay-content">
                  <span className="overlay-icon">{item.type}</span>
                  <h3>{item.title}</h3>
                  <span className="view-btn">View</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedImage && (
        <div className="modal-premium" onClick={() => setSelectedImage(null)}>
          <div className="modal-content-premium" onClick={e => e.stopPropagation()}>
            <button className="close-modal-premium" onClick={() => setSelectedImage(null)}>✕</button>
            <img src={selectedImage.src} alt={selectedImage.title} />
            <div className="image-info">
              <span className="image-type">{selectedImage.type}</span>
              <h3>{selectedImage.title}</h3>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default GalleryPremium
