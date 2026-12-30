import React from 'react';
import AboutSection from '../components/AboutSection';
import WhyChooseSection from '../components/WhyChooseSection';
import TestimonialsSection from '../components/TestimonialsSection';
import NewsletterSection from '../components/NewsletterSection';

export default function AboutPage() {
  return (
    <div className="pt-20">
      <AboutSection />
      <WhyChooseSection />
      <TestimonialsSection />
      <NewsletterSection />
    </div>
  );
}
