import React from 'react';
import './Team.css';
import teamBg from '../../assets/images/BG Image (1).png';
import member1 from '../../assets/images/Team member1.png';
import member2 from '../../assets/images/Team member2.png';
import member3 from '../../assets/images/Team member3.png';

const Team = () => {
  const members = [
    { image: member1, role: 'FOUNDER',      name: 'Javier C. Emerson' },
    { image: member2, role: 'CEO',          name: 'Diego H. Redmond'  },
    { image: member3, role: 'HEAD ADVISOR', name: 'Julian T. Beaumont'},
  ];

  // Ticker row 1 — negative/red prices
  const tickerRow1 = [
    { icon: '🔴', name: 'allCrypto',     price: '-$0.839', negative: true  },
    { icon: '🟡', name: 'SecretByte',    price: '-$1.315', negative: true  },
    { icon: '🔵', name: 'MysticHash',    price: '-$1.004', negative: true  },
    { icon: '🟢', name: 'PhantomLedger', price: '-$0.562', negative: true  },
    { icon: '🔴', name: 'allCrypto',     price: '-$0.839', negative: true  },
    { icon: '🟡', name: 'SecretByte',    price: '-$1.315', negative: true  },
    { icon: '🔵', name: 'MysticHash',    price: '-$1.004', negative: true  },
    { icon: '🟢', name: 'PhantomLedger', price: '-$0.562', negative: true  },
  ];

  // Ticker row 2 — mixed
  const tickerRow2 = [
    { icon: '🔴', name: 'MystiChain',  price: '+$0.723', negative: false },
    { icon: '🟣', name: 'CipherVault', price: '+$0.912', negative: false },
    { icon: '🟡', name: 'SecretByte',  price: '-$1.315', negative: true  },
    { icon: '🟡', name: 'MYSTERY',     price: '+$0.200', negative: false },
    { icon: '🔴', name: 'MystiChain',  price: '+$0.723', negative: false },
    { icon: '🟣', name: 'CipherVault', price: '+$0.912', negative: false },
    { icon: '🟡', name: 'SecretByte',  price: '-$1.315', negative: true  },
    { icon: '🟡', name: 'MYSTERY',     price: '+$0.200', negative: false },
  ];

  return (
    <section className="team-section" id="team">
      {/* Background oval shape */}
      <img src={teamBg} alt="" className="team-bg-img" aria-hidden="true" />

      <div className="team-content">
        {/* Header */}
        <div className="team-header">
          <div className="team-badge">
            <span className="team-badge__arrow">▶</span>
            OUR ADVISORS
          </div>
          <h2 className="team-heading">Meet with our avengers</h2>
        </div>

        {/* Cards */}
        <div className="team-grid">
          {members.map((m, i) => (
            <div className="team-card" key={i}>
              <div className="team-card__photo-wrap">
                <img src={m.image} alt={m.name} className="team-card__photo" />
              </div>
              <div className="team-card__info">
                <div className="team-card__meta">
                  <span className="team-card__role">{m.role}</span>
                  <h3 className="team-card__name">{m.name}</h3>
                </div>
                <div className="team-card__socials">
                  {/* Telegram */}
                  <a href="#" className="team-social" aria-label="Telegram">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.96 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                    </svg>
                  </a>
                  {/* YouTube */}
                  <a href="#" className="team-social team-social--yt" aria-label="YouTube">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M23.495 6.205a3.007 3.007 0 0 0-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 0 0 .527 6.205a31.247 31.247 0 0 0-.522 5.805 31.247 31.247 0 0 0 .522 5.783 3.007 3.007 0 0 0 2.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 0 0 2.088-2.088 31.247 31.247 0 0 0 .5-5.783 31.247 31.247 0 0 0-.5-5.805zM9.609 15.601V8.408l6.264 3.602z"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Ticker rows ── */}
      <div className="team-tickers">
        {/* Row 1 */}
        <div className="ticker-row ticker-row--1">
          <div className="ticker-inner">
            {[...tickerRow1, ...tickerRow1].map((t, i) => (
              <div className="ticker-item" key={i}>
                <span className="ticker-icon">{t.icon}</span>
                <span className="ticker-name">{t.name}</span>
                <span className={`ticker-price ${t.negative ? 'ticker-price--neg' : 'ticker-price--pos'}`}>
                  {t.price}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Row 2 */}
        <div className="ticker-row ticker-row--2">
          <div className="ticker-inner">
            {[...tickerRow2, ...tickerRow2].map((t, i) => (
              <div className="ticker-item" key={i}>
                <span className="ticker-icon">{t.icon}</span>
                <span className="ticker-name">{t.name}</span>
                <span className={`ticker-price ${t.negative ? 'ticker-price--neg' : 'ticker-price--pos'}`}>
                  {t.price}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;
