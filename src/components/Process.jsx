import React from 'react'
import '../styles/Process.css'

function Process() {
  const steps = [
    {
      number: '01',
      title: 'Consultation',
      description: 'Meet with our team to discuss your vision, requirements, and budget for the perfect event.'
    },
    {
      number: '02',
      title: 'Planning',
      description: 'We create a detailed plan with timelines, vendors, and logistics all organized seamlessly.'
    },
    {
      number: '03',
      title: 'Design & Setup',
      description: 'Our creative team brings your vision to life with stunning decor and professional setup.'
    },
    {
      number: '04',
      title: 'Coordination',
      description: 'On the day of your event, we manage all details to ensure flawless execution.'
    },
    {
      number: '05',
      title: 'Celebration',
      description: 'Sit back and enjoy your perfectly executed event while we handle everything else.'
    },
    {
      number: '06',
      title: 'Follow-up',
      description: 'Post-event support and memories to ensure lasting satisfaction and future opportunities.'
    }
  ]

  return (
    <section className="process">
      <div className="process-container">
        <div className="section-header">
          <h2>Our Planning Process</h2>
          <p className="section-subtitle">From vision to execution in six seamless steps</p>
        </div>

        <div className="process-timeline">
          {steps.map((step, index) => (
            <div key={index} className="process-step">
              <div className="step-number">{step.number}</div>
              <div className="step-content">
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
              {index < steps.length - 1 && <div className="step-connector"></div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Process
