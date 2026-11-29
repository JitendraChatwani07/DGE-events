import React from 'react'
import '../styles/Packages.css'

function Packages() {
  const packages = [
    {
      name: 'Starter',
      description: 'Perfect for intimate gatherings',
      price: '₹2,00,000',
      features: [
        'Guest Count: Up to 50',
        'Basic Venue Setup',
        'Standard Catering',
        'Basic Decor',
        '1 Event Coordinator',
        'Digital Invitation'
      ],
      highlighted: false
    },
    {
      name: 'Premium',
      description: 'Ideal for memorable celebrations',
      price: '₹5,00,000',
      features: [
        'Guest Count: Up to 150',
        'Premium Venue Selection',
        'Premium Catering Menu',
        'Professional Decor Design',
        '2 Event Coordinators',
        'Professional Photography',
        'Digital + Physical Invitations',
        'Guest Coordination'
      ],
      highlighted: true
    },
    {
      name: 'Luxury',
      description: 'For extraordinary celebrations',
      price: '₹10,00,000+',
      features: [
        'Guest Count: 150+',
        'Luxury Venue Management',
        'Gourmet Catering',
        'Bespoke Decor & Design',
        'Dedicated Team (3+)',
        'Professional Photography & Videography',
        'Premium Entertainment',
        'Full Event Coordination',
        'Customized Solutions'
      ],
      highlighted: false
    }
  ]

  return (
    <section className="packages">
      <div className="packages-container">
        <div className="section-header">
          <h2>Event Packages</h2>
          <p className="section-subtitle">Choose the perfect package for your celebration</p>
        </div>

        <div className="packages-grid">
          {packages.map((pkg, index) => (
            <div key={index} className={`package-card ${pkg.highlighted ? 'highlighted' : ''}`}>
              {pkg.highlighted && <div className="badge">Most Popular</div>}

              <div className="package-header">
                <h3>{pkg.name}</h3>
                <p className="package-description">{pkg.description}</p>
                <div className="price">{pkg.price}</div>
              </div>

              <ul className="features-list">
                {pkg.features.map((feature, idx) => (
                  <li key={idx}>✓ {feature}</li>
                ))}
              </ul>

              <button className={`package-cta ${pkg.highlighted ? 'primary' : 'secondary'}`}>
                Choose Package
              </button>
            </div>
          ))}
        </div>

        <div className="packages-note">
          <p>💡 All packages are customizable. Contact us for tailored solutions that fit your specific needs and budget.</p>
        </div>
      </div>
    </section>
  )
}

export default Packages
