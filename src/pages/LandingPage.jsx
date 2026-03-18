import React from 'react';
import Hero from '../components/Hero';
import MenuGrid from '../components/MenuGrid';
import DealsScroller from '../components/DealsScroller';
import CrispyMeter from '../components/CrispyMeter';

const LandingPage = () => {
  return (
    <>
      <Hero />
      <MenuGrid />
      <DealsScroller />
      <CrispyMeter />
    </>
  );
};

export default LandingPage;
