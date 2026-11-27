import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import StatsBar from './components/StatsBar';
import Circuits from './components/Circuits';
import TrekCalculator from './components/TrekCalculator';
import AboutJawad from './components/AboutJawad';
import Reviews from './components/Reviews';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import StickyWhatsApp from './components/StickyWhatsApp';

export default function App() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />
      <main style={{ flex: 1 }}>
        <Hero />
        <StatsBar />
        <Circuits />
        <TrekCalculator />
        <AboutJawad />
        <Reviews />
        <FAQ />
      </main>
      <Footer />
      <StickyWhatsApp />
    </div>
  );
}
