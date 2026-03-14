import React, { useState } from 'react';

// 4 platform icons from assets — names from screenshot 2
import iconLink       from '../../assets/images/Link.png';         // globe / web
import iconContainer2 from '../../assets/images/Container (2).png'; // Windows
import iconContainer1 from '../../assets/images/Container (1).png'; // Play Store
import iconContainer  from '../../assets/images/Container.png';     // Apple

import './CtaSection.css';

const faqs = [
  {
    id: 1,
    question: 'How does blockchain ensure transaction security?',
    answer: '',
  },
  {
    id: 2,
    question: 'How do you store cryptocurrencies securely?',
    answer:
      'Once a transaction is recorded in a block and added to the blockchain, it cannot be altered without consensus from the network, ensuring data integrity. Ensure that all participants agree on the validity of transactions before they are added to the blockchain.',
  },
  {
    id: 3,
    question: 'How does blockchain ensure transaction security?',
    answer: '',
  },
  {
    id: 4,
    question: 'How does blockchain ensure transaction security?',
    answer: '',
  },
];

const platforms = [
  { src: iconContainer,  alt: 'App Store'    },
  { src: iconContainer2, alt: 'Google Play'  },
  { src: iconContainer2, alt: 'Windows'      },
  { src: iconLink,       alt: 'Web'          },
];

const CtaSection = () => {
  const [openId, setOpenId] = useState(2); // second item open by default like screenshot

  const toggle = (id) => setOpenId(openId === id ? null : id);

  return (
    <section className="cta-section" id="cta">
      <div className="cta-section__container">

        {/* ── LEFT ── */}
        <div className="cta-section__left">
          <span className="cta-section__eyebrow">AVAILABLE PLATFORM</span>

          <h2 className="cta-section__title">
            Our Iconic is available<br />in multi-device
          </h2>

          <p className="cta-section__desc">
            Try it now for free on iOS, Android, PC, Web - whatever your
            flavor, we've got you covered.
          </p>

          <div className="cta-section__icons">
            {platforms.map((p) => (
              <div className="platform-icon" key={p.alt}>
                <img src={p.src} alt={p.alt} />
              </div>
            ))}
          </div>
        </div>

        {/* ── RIGHT: FAQ Accordion ── */}
        <div className="cta-section__right">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div className="faq-item" key={faq.id}>
                <div
                  className="faq-header"
                  onClick={() => toggle(faq.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && toggle(faq.id)}
                >
                  <div className={`faq-icon-btn ${isOpen ? 'open' : ''}`}>
                    {isOpen ? '×' : '+'}
                  </div>
                  <span className="faq-question">{faq.question}</span>
                </div>

                <div className={`faq-body ${isOpen ? 'open' : ''}`}>
                  {faq.answer && (
                    <p className="faq-answer">{faq.answer}</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default CtaSection;