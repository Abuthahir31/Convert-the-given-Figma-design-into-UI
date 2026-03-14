import React from 'react';
import './Features.css';
import vectorImg1 from '../../assets/images/Vector@2x.png';
import vectorImg2 from '../../assets/images/Vector.jpg';
import vectorImg3 from '../../assets/images/Vector.png';
import featuresBg from '../../assets/images/Group 1.png';

const Features = () => {
  const features = [
    {
      image: vectorImg1,
      title: 'Lower transaction fee',
      description:
        'A decentralized all-in-one platform accessible to consumers & brands with lower transaction fees & operational costs.',
    },
    {
      image: vectorImg2,
      title: 'C2C transactions',
      description:
        'C2C transactions involve direct exchanges of goods or services between consumers, usually via online platforms.',
    },
    {
      image: vectorImg3,
      title: 'Secure & flexibility',
      description:
        'Our site provides secure encryption and flexible, customizable options for a safe, personalized experience.',
    },
  ];

  return (
    <section className="core-features" id="features">
      {/* Group 1.png – oval glow overlay */}
      <img src={featuresBg} alt="" className="features__bg-glow" aria-hidden="true" />
      {/* Large faded marquee text at top */}
      <div className="features__marquee">
        <div className="features__marquee-inner">
          <span className="features__marquee-text">
            Powerful &amp; optimise solutions for ICO&nbsp;&nbsp;&nbsp;—&nbsp;&nbsp;&nbsp;Powerful &amp; optimise solutions for ICO&nbsp;&nbsp;&nbsp;—&nbsp;&nbsp;&nbsp;
          </span>
          <span className="features__marquee-text" aria-hidden="true">
            Powerful &amp; optimise solutions for ICO&nbsp;&nbsp;&nbsp;—&nbsp;&nbsp;&nbsp;Powerful &amp; optimise solutions for ICO&nbsp;&nbsp;&nbsp;—&nbsp;&nbsp;&nbsp;
          </span>
        </div>
      </div>

      <div className="core-features__header">
        <span className="features__label">
          <span className="features__label-arrow">▶</span>
          WHY CHOOSE US
        </span>
        <h2 className="features__title">Core features of Iconic</h2>
      </div>

      <div className="core-features__grid">
        {features.map((feature, index) => (
          <div className="feature-card" key={index}>
            <div className="feature-card__image-wrapper">
              <img
                src={feature.image}
                alt={feature.title}
                className="feature-card__image"
              />
            </div>
            <h3 className="feature-card__title">{feature.title}</h3>
            <p className="feature-card__description">{feature.description}</p>
          </div>
        ))}
      </div>

      {/* Supported by global brands */}
      <div className="features__brands">
        <span className="features__brands-label">SUPPORTED BY GLOBAL BRANDS</span>
        <div className="features__brands-logos">
          <div className="brand-logo">
            <span className="brand-logo__icon">📰</span>
            <span>logo<br/>ipsum</span>
          </div>
          <div className="brand-logo">
            <span className="brand-logo__icon">✦</span>
            <span>Logoipsum</span>
          </div>
          <div className="brand-logo">
            <span className="brand-logo__icon">⬡⬡⬡</span>
            <span>logoipsum<sup>®</sup></span>
          </div>
          <div className="brand-logo">
            <span className="brand-logo-text-box">LOGO<span className="brand-highlight">IPSUM</span></span>
          </div>
          <div className="brand-logo">
            <span className="brand-logo__icon brand-logo__icon--circle">●</span>
            <span>Logoipsum</span>
          </div>
          <div className="brand-logo">
            <span className="brand-logo__icon">◆</span>
            <span>Logoipsum</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;