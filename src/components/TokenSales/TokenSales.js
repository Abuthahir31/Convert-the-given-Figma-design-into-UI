import React, { useState, useEffect } from 'react';
import './TokenSales.css';
import bgImage1 from '../../assets/images/BG Image (1).png';

const TokenSales = () => {
  const targetDate = new Date('2026-12-30T23:59:59').getTime();

  const calculateTimeLeft = () => {
    const now = new Date().getTime();
    const difference = targetDate - now;

    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    return { days, hours, minutes, seconds };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const pad = (num) => String(num).padStart(2, '0');

  const progress = (5723 / 2500000) * 100;

  return (
    <section className="token-sales" id="token-sales">
      {/* Background image that extends upward into the hero section */}
      <div className="token-sales__bg">
        <img src={bgImage1} alt="" className="token-sales__bg-image" />
      </div>

      <div className="token-sales__container">
        {/* Left - Progress Card */}
        <div className="token-sales__progress-card">
          <h2 className="progress-title">Token sales progress</h2>

          <div className="progress-stats">
            <div className="stat">
              <div className="stat-label">TOTAL COIN</div>
              <div className="stat-value">3,499,000</div>
            </div>
            <div className="stat raised">
              <div className="stat-label">RAISED</div>
              <div className="stat-value">5,723 COIN</div>
            </div>
          </div>

          <div className="progress-bar-wrapper">
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${Math.max(progress, 8)}%` }}
              ></div>
            </div>

            <div className="cap-labels">
              <div className="cap-label left">
                <span>SOFT CAP</span>
                <span className="cap-value">57,000</span>
              </div>
              <div className="cap-label right">
                <span>HARD CAP</span>
                <span className="cap-value">2,500,000</span>
              </div>
            </div>
          </div>

          <div className="countdown-section">
            <div className="countdown-label">Token sale ends in:</div>
            <div className="countdown-timer">
              <span className="time-digit">{pad(timeLeft.days)}</span>
              <span className="separator">:</span>
              <span className="time-digit">{pad(timeLeft.hours)}</span>
              <span className="separator">:</span>
              <span className="time-digit">{pad(timeLeft.minutes)}</span>
              <span className="separator">:</span>
              <span className="time-digit">{pad(timeLeft.seconds)}</span>
            </div>
          </div>

          <button className="register-btn">
            <span className="register-btn__icon">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="9" cy="9" r="7" stroke="white" strokeWidth="1.5"/>
                <circle cx="9" cy="9" r="3" fill="white"/>
              </svg>
            </span>
            REGISTER & BUY TOKEN
          </button>
        </div>

        {/* Right - Sales Information */}
        <div className="sales-info-card">
          <h2 className="info-title">Sales information</h2>

          <div className="info-list">
            <div className="info-row">
              <div className="info-label">PUBLIC SALES START IN</div>
              <div className="info-value">JANUARY 01, 2025</div>
            </div>
            <div className="info-row">
              <div className="info-label">SALE ENDS</div>
              <div className="info-value">DECEMBER 30, 2026</div>
            </div>
            <div className="info-row">
              <div className="info-label">TOKEN SUPPLY</div>
              <div className="info-value">499,000,000</div>
            </div>
            <div className="info-row">
              <div className="info-label">T. ALLOCATED FOR ICO</div>
              <div className="info-value">299,000,000</div>
            </div>
            <div className="info-row">
              <div className="info-label">HARD CAP</div>
              <div className="info-value">JANUARY 01, 2025</div>
            </div>
            <div className="info-row">
              <div className="info-label">SOFT CAP</div>
              <div className="info-value">JANUARY 01, 2025</div>
            </div>
            <div className="info-row">
              <div className="info-label">TOKEN VALUE</div>
              <div className="info-value">JANUARY 01, 2025</div>
            </div>
            <div className="info-row">
              <div className="info-label">ACCEPTED</div>
              <div className="info-value accepted">ETH, BTC, SHIV, CRT</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TokenSales;