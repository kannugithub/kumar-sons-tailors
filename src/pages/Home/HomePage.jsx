import HeroSection from './sections/HeroSection';
import ServicesPreview from './sections/ServicesPreview';
import WhyChooseUs from './sections/WhyChooseUs';
import ProcessSection from './sections/ProcessSection';
import FeaturedCollections from './sections/FeaturedCollections';
import TestimonialsSection from './sections/TestimonialsSection';
import CTASection from './sections/CTASection';
import './HomePage.scss';

export default function HomePage() {
  return (
    <div className="home-page">
      <HeroSection />
      <ServicesPreview />
      <WhyChooseUs />
      <FeaturedCollections />
      <ProcessSection />
      <TestimonialsSection />
      <CTASection />
    </div>
  );
}
