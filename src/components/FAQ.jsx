import React, { useState } from 'react'
import '../styles/FAQ.css'

function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  const faqs = [
    {
      id: 1,
      question: 'How far in advance should I book?',
      answer: 'We recommend booking 6-12 months in advance for weddings and major events, but we also accommodate shorter timelines based on availability. For corporate events, 2-3 months is typically ideal.'
    },
    {
      id: 2,
      question: 'Do you offer services across different budgets?',
      answer: 'Absolutely! We work with clients across all budget ranges, from intimate gatherings to luxury celebrations. Our team will tailor solutions to match your specific budget and requirements.'
    },
    {
      id: 3,
      question: 'What if I want to customize an event package?',
      answer: 'Full customization is our specialty! We create bespoke solutions for each client. Our consultation process ensures we understand your vision and deliver exactly what you need.'
    },
    {
      id: 4,
      question: 'Are there any hidden charges?',
      answer: 'No hidden charges ever! We provide transparent, detailed quotes covering all services. What you see is what you pay, with no surprise fees added later.'
    },
    {
      id: 5,
      question: 'Do you provide services outside your city?',
      answer: 'Yes! We offer destination event planning services. Our network extends to multiple cities and regions, and we can coordinate events wherever you need us.'
    },
    {
      id: 6,
      question: 'What is your cancellation policy?',
      answer: 'Our flexible cancellation policy depends on the booking timeline and service type. We\'ll discuss this during your initial consultation to ensure complete transparency.'
    }
  ]

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? -1 : index)
  }

  return (
    <section className="faq">
      <div className="faq-container">
        <div className="section-header">
          <h2>Frequently Asked Questions</h2>
          <p className="section-subtitle">Find answers to common questions</p>
        </div>

        <div className="faq-grid">
          <div className="faq-list">
            {faqs.map((faq, index) => (
              <div
                key={faq.id}
                className={`faq-item ${openIndex === index ? 'open' : ''}`}
              >
                <button
                  className="faq-question"
                  onClick={() => toggleFAQ(index)}
                >
                  <span>{faq.question}</span>
                  <span className="faq-icon">+</span>
                </button>

                {openIndex === index && (
                  <div className="faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="faq-info">
            <div className="info-box">
              <div className="info-icon">💡</div>
              <h3>Still Have Questions?</h3>
              <p>Our event consultants are ready to answer any specific questions about your event.</p>
              <button className="contact-btn" onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}>
                Get In Touch
              </button>
            </div>

            <div className="info-box secondary">
              <div className="info-icon">📞</div>
              <h3>Call Us Directly</h3>
              <p>Prefer to chat? Our team is available to discuss your event planning needs.</p>
              <p className="phone">adityajain0749@gmail.com</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FAQ
