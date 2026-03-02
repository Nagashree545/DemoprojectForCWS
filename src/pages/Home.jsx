import React from 'react';
import Navbar from '../components/Navbar/Navbar.jsx';
import HeroSlider from '../components/HeroSlider/HeroSlider.jsx';
import ContentSection from '../components/ContentSection/ContentSection.jsx';
import CardsSection from '../components/CardsSection/CardsSection.jsx';
import EventsSection from '../components/EventsSection/EventsSection.jsx';
import Footer from '../components/Footer/Footer.jsx';

function Home() {
  return (
    <div>
      <Navbar />
      <HeroSlider />
      <ContentSection />
      <CardsSection />
      <EventsSection />
      <Footer />
    </div>
  );
}

export default Home;
