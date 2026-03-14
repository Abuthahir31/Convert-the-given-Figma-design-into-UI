import React from 'react';
import './Hero.css';
import bgImage from '../../assets/images/BG Image.png';
import heroImage from '../../assets/images/Image.png';

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero__bg">
        <img src={bgImage} alt="" className="hero__bg-image" />
      </div>

      <div className="hero__container">
        <div className="hero__content">
          <span className="hero__label">
            <span className="hero__label-arrow">▶</span>
            A NEW SMART BLOCK CHAIN
          </span>
          <h1 className="hero__title">
            Investing in<br />
            thing backed<br />
            by products
          </h1>

          <div className="hero__buttons">
            <button className="btn-whitepaper">
              <span className="btn-icon">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="9" cy="9" r="7" stroke="white" strokeWidth="1.5"/>
                  <circle cx="9" cy="9" r="3" fill="white"/>
                </svg>
              </span>
              WHITEPAPER
            </button>
            <button className="btn-purchase">
              <span className="btn-icon">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3 9H15M10 4L15 9L10 14M6 4L1 9L6 14" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
              PURCHASE TOKEN
            </button>
          </div>
        </div>

        <div className="hero__product">
          <img src={heroImage} alt="3D Product" className="hero__product-image" />
        </div>
      </div>
    </section>
  );
};

export default Hero;