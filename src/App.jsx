import React, { useLayoutEffect } from 'react';
import { About, Backdrop, Contact, Expertise, Footer, Information, Opening, Projects, TechnologyBand } from './PortfolioSections.jsx';
import { mountPortfolioMotion } from './portfolioMotion.js';
import './portfolio.css';

export default function App() {
  useLayoutEffect(() => mountPortfolioMotion(), []);

  return (
    <>
      <Backdrop />
      <div className="wrap">
        <main>
          <Opening />
          <Expertise />
          <Projects />
          <TechnologyBand />
          <About />
          <Information />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
