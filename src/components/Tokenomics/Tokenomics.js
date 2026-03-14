import React from 'react';
import tokenomicsImg from '../../assets/images/tokenomics.png';
import './Tokenomics.css';

const Tokenomics = () => {
  return (
    <section className="tokenomics" id="tokenomics">
      <div className="tokenomics__container">

        {/* ── TOP: Image LEFT | Header + List RIGHT ── */}
        <div className="tokenomics__top">

          {/* Device image — left */}
          <img
            src={tokenomicsImg}
            alt="UTO Device"
            className="tokenomics__hero-img"
          />

          {/* Right column */}
          <div className="tokenomics__right">
            <span className="arrow-label">SUMMARY OF ICO</span>
            <h2 className="tokenomics__title">Token allocation summary</h2>

            <div className="allocation-list">

              <div className="allocation-item">
                <div className="item-row">
                  <span className="label">Token Offer</span>
                  <span className="value">46.000.000</span>
                </div>
                <div className="progress-bar">
                  <div className="progress" style={{ width: '8%' }}></div>
                </div>
              </div>

              <div className="allocation-item">
                <div className="item-row">
                  <span className="label">UTO Bounties</span>
                  <span className="value negative">-11.500.000</span>
                </div>
                <div className="progress-bar">
                  <div className="progress" style={{ width: '2%' }}></div>
                </div>
              </div>

              <div className="allocation-item">
                <div className="item-row">
                  <span className="label">UTO Community Reserve</span>
                  <span className="value negative">-423.000.000</span>
                </div>
                <div className="progress-bar long-bar">
                  <div className="progress highlight-progress" style={{ width: '90%' }}></div>
                </div>
              </div>

              <div className="allocation-item">
                <div className="item-row">
                  <span className="label">UTO Community Building</span>
                  <span className="value negative">-23.000.000</span>
                </div>
                <div className="progress-bar">
                  <div className="progress" style={{ width: '4%' }}></div>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* ── Sales Phase Cards ── */}
        <div className="sales-phases">
          <div className="phase-card">
            <div className="phase-title">PRE-SALES</div>
            <div className="phase-percentage">25%</div>
            <div className="phase-bonus">EARLY-BONUS</div>
          </div>

          <div className="phase-card">
            <div className="phase-title">ICO SALES — WEEK 1</div>
            <div className="phase-percentage">15%</div>
            <div className="phase-bonus">EARLY-BONUS</div>
          </div>

          <div className="phase-card">
            <div className="phase-title">ICO SALES — WEEK 2</div>
            <div className="phase-percentage">1%</div>
            <div className="phase-bonus">EARLY-BONUS</div>
          </div>
        </div>

        {/* ── CTA ── */}
        <div className="tokenomics__cta">
          <button className="purchase-btn">PURCHASE NOW</button>
        </div>

      </div>
    </section>
  );
};

export default Tokenomics;