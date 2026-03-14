import React from 'react';
import './App.css';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import TokenSales from './components/TokenSales/TokenSales';
import Features from './components/Features/Features';

import Team from './components/Team/Team';
import Roadmap from './components/Roadmap/Roadmap';
import Tokenomics from './components/Tokenomics/Tokenomics';
import CtaSection from './components/CtaSection/CtaSection';
import GetInTouch from './components/GetInTouch/GetInTouch';
function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <TokenSales />
      <Features />
      <Roadmap />
   
      <Team />

      <Tokenomics />
      <CtaSection />
      <GetInTouch />
   
    </div>
  );
}

export default App;
