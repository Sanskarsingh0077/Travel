import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import TopDestinations from '@/components/TopDestinations';
import WhyChooseUs from '@/components/WhyChooseUs';
import PopularTours from '@/components/PopularTours';
import DomesticTours from '@/components/DomesticTours';
import Gallery from '@/components/Gallery';
import Testimonials from '@/components/Testimonials';
import About from '@/components/About';
import ContactCTA from '@/components/ContactCTA';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import { Toaster } from '@/components/ui/toaster';
import { TourPopupProvider } from '@/contexts/TourPopupContext';
import TourPopup from '@/components/TourPopup';

function App() {
  return (
    <>
      <Helmet>
        <title>Bats Traveller - Premium Travel Agency | Domestic & International Tours</title>
        <meta name="description" content="Discover the world with Bats Traveller. Premium travel packages, curated tours, and unforgettable experiences across 100+ destinations worldwide." />
        <meta property="og:title" content="Bats Traveller - Premium Travel Agency | Domestic & International Tours" />
        <meta property="og:description" content="Discover the world with Bats Traveller. Premium travel packages, curated tours, and unforgettable experiences across 100+ destinations worldwide." />
        <meta property="og:type" content="website" />
        <meta name="keywords" content="travel agency, tours, vacation packages, international travel, domestic tours, luxury travel" />
      </Helmet>
      
      <TourPopupProvider>
        <div className="min-h-screen">
          <Header />
          <main>
            <Hero />
            <TopDestinations />
            <WhyChooseUs />
            <PopularTours />
            <DomesticTours />
            <Gallery />
            <Testimonials />
            <About />
            <ContactCTA />
          </main>
          <Footer />
          <WhatsAppFloat />
          <Toaster />
          <TourPopup />
        </div>
      </TourPopupProvider>
    </>
  );
}

export default App;