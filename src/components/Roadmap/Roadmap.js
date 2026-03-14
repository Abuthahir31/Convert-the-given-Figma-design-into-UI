import React from 'react';
import './Roadmap.css';
import roadmapImg from '../../assets/images/roadmap.png';
import roadmapBg from '../../assets/images/roadmap_bg_Image.svg';

const Roadmap = () => {
  // Left side events (appear left of the timeline line)
  const leftEvents = [
    { date: 'FEBRUARY 01, 2025', title: 'Creation of the idea of iconic project' },
    { date: 'JANUARY21, 2025',   title: 'Creation of the idea of iconic project' },
    { date: 'JANUARY 21, 2025',  title: 'Launch of crypto converter' },
  ];

  // Right side events (appear right of the timeline line)
  const rightEvents = [
    { date: 'JANUARY01, 2025',  title: 'Creation of the idea of iconic project' },
    { date: 'JANUARY21, 2025',  title: 'Start of ICO project worldwide' },
    { date: 'JANUARY 21, 2025', title: 'Launch of the tutorial and resource' },
    { date: 'JANUARY 21, 2025', title: 'Launch of Iconic mobile version (iOs)' },
  ];

  return (
    <section className="roadmap-section" id="roadmap">
      {/* ─── Left panel ─────────────────────────────────── */}
      <div className="roadmap-left">
        {/* Badge */}
        <div className="roadmap-badge">
          <span className="roadmap-badge__arrow">▶</span>
          ROADMAP
        </div>

        {/* Heading */}
        <h2 className="roadmap-heading">
          Timeline about details funding &amp; development goals.
        </h2>

        {/* 3-D object image */}
        <img
          src={roadmapImg}
          alt="Roadmap 3D object"
          className="roadmap-3d-img"
        />
      </div>

      {/* ─── Timeline column ─────────────────────────────── */}
      <div className="roadmap-timeline">
        {/* Vertical line */}
        <div className="roadmap-timeline__line" />

        {/* Left-side events */}
        <div className="roadmap-events roadmap-events--left">
          {leftEvents.map((ev, i) => (
            <div className="roadmap-event roadmap-event--left" key={i}>
              <p className="roadmap-event__date">{ev.date}</p>
              <p className="roadmap-event__title">{ev.title}</p>
            </div>
          ))}
        </div>

        {/* Right-side events */}
        <div className="roadmap-events roadmap-events--right">
          {rightEvents.map((ev, i) => (
            <div className="roadmap-event roadmap-event--right" key={i}>
              <p className="roadmap-event__date">{ev.date}</p>
              <p className="roadmap-event__title">{ev.title}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ─── Right background SVG ────────────────────────── */}
      <img
        src={roadmapBg}
        alt=""
        className="roadmap-bg-svg"
        aria-hidden="true"
      />
    </section>
  );
};

export default Roadmap;
