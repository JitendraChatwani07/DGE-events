import React from 'react'
import '../styles/PackagesPremium.css'

function PackagesPremium() {
  const packages = [
    {
      name: 'Starter',
      description: 'Perfect for intimate celebrations',
      price: '₹2,00,000',
      priceNote: 'Starting from',
      features: [
        'Professional Event Coordination',
        'Venue Selection & Management',
        'Basic Catering Arrangement',
        'Standard Decor Design',
        '1 Dedicated Coordinator',
        'Day-of Coordination'
      ],
      highlighted: false,
      cta: 'Explore Details'
    },
    {
      name: 'Premium',
      description: 'Ideal for memorable celebrations',
      price: '₹5,00,000',
      priceNote: 'Starting from',
      features: [
        'Premium Venue Selection',
        'Full Event Planning & Coordination',
        'Premium Catering Menu',
        'Professional Decor & Design',
        '2 Dedicated Coordinators',
        'Professional Photography',
        'Guest Coordination & Management',
        'Entertainment Arrangements'
      ],
      highlighted: true,
      cta: 'Get Premium Package',
      badge: 'Most Popular'
    },
    {
      name: 'Luxury',
      description: 'For extraordinary celebrations',
      price: '₹10,00,000+',
      priceNote: 'Starting from',
      features: [
        'Luxury Venue Management',
        'Complete Event Customization',
        'Gourmet Catering Curation',
        'Bespoke Decor & Design',
        'Dedicated Team (3+ Members)',
        'Premium Photography & Videography',
        'Professional Entertainment',
        'Complete Logistics Management',
        'Premium Guest Amenities'
      ],
      highlighted: false,
      cta: 'Contact for Custom Quote'
    }
  ]

  const handlePackageClick = (packageName) => {
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })
    const form = document.querySelector('select[name="eventType"]')
    if (form) {
      form.value = packageName
    }
  }

  return (
    <section className="packages-premium">
      <div className="packages-container">
        <div className="section-header">
          <h2>Transparent Pricing</h2>
          <p className="section-subtitle">
            Clear, honest pricing with no hidden charges. All packages are fully customizable.
          </p>
        </div>

        <div className="packages-grid">
          {packages.map((pkg, index) => (
            <div key={index} className={`package-card-premium ${pkg.highlighted ? 'highlighted' : ''}`}>
              {pkg.badge && <div className="package-badge">{pkg.badge}</div>}

              <div className="package-header-premium">
                <h3>{pkg.name}</h3>
                <p className="package-description">{pkg.description}</p>
              </div>

              <div className="price-section">
                <div className="price-note">{pkg.priceNote}</div>
                <div className="price">{pkg.price}</div>
              </div>

              <ul className="features-list-premium">
                {pkg.features.map((feature, idx) => (
                  <li key={idx}>
                    <span className="feature-check">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`package-cta-premium ${pkg.highlighted ? 'primary' : 'secondary'}`}
                onClick={() => handlePackageClick(pkg.name)}
              >
                {pkg.cta}
                <span className="cta-arrow">→</span>
              </button>
            </div>
          ))}
        </div>

        <div className="pricing-info">
          <div className="info-box-premium">
            <div className="info-icon">💡</div>
            <div>
              <h4>Need a Custom Package?</h4>
              <p>Every event is unique. Contact us for a personalized quote tailored to your vision and budget.</p>
            </div>
          </div>

          <div className="info-box-premium">
            <div className="info-icon">🎯</div>
            <div>
              <h4>What's Included?</h4>
              <p>All packages include complete planning, coordination, vendor management, and day-of execution.</p>
            </div>
          </div>

          <div className="info-box-premium">
            <div className="info-icon">✓</div>
            <div>
              <h4>100% Transparent</h4>
              <p>No hidden charges. All costs are clearly outlined before you commit to anything.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default PackagesPremium
