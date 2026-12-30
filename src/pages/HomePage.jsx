import React from 'react';
import HeroSection from '../components/HeroSection';
import DestinationsSection from '../components/DestinationsSection';
import WhyChooseSection from '../components/WhyChooseSection';
import PackagesSection from '../components/PackagesSection';
import AboutSection from '../components/AboutSection';
import TestimonialsSection from '../components/TestimonialsSection';
import JournalSection from '../components/JournalSection';
import NewsletterSection from '../components/NewsletterSection';
import ContactSection from '../components/ContactSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <DestinationsSection />
      <WhyChooseSection />
      <PackagesSection />
      <AboutSection />
      <TestimonialsSection />
      <JournalSection />
      <NewsletterSection />
      <ContactSection />
    </>
  );
}
