import SEOHead from '../components/SEOHead';
import AboutSection from '../components/home/AboutSection';
import BrandStatement from '../components/home/BrandStatement';
import DestinationsSection from '../components/home/DestinationsSection';
import FAQSection from '../components/home/FAQSection';
import FeaturedSelfDriveSection from '../components/home/FeaturedSelfDriveSection';
import FleetSection from '../components/home/FleetSection';
import GallerySection from '../components/home/GallerySection';
import HeroSlider from '../components/home/HeroSlider';
import PackagesSection from '../components/home/PackagesSection';
import QuickBookingWidget from '../components/home/QuickBookingWidget';
import SelfDriveProcess from '../components/home/SelfDriveProcess';
import ServicesSection from '../components/home/ServicesSection';
import TrustHighlights from '../components/home/TrustHighlights';
import WhyChooseUs from '../components/home/WhyChooseUs';

export default function HomePage() {
  return (
    <>
      <SEOHead
        title="Your Journey. Your Choice."
        description="MMS CAR RENTALS offers self-drive car rentals and chauffeur-driven travel across Bangalore. Drive yourself or ride in comfort."
      />
      <HeroSlider />
      <QuickBookingWidget />
      <TrustHighlights />
      <AboutSection />
      <FeaturedSelfDriveSection />
      <ServicesSection />
      <FleetSection />
      <DestinationsSection />
      <PackagesSection />
      <WhyChooseUs />
      <SelfDriveProcess />
      <GallerySection />
      <FAQSection />
      <BrandStatement />
    </>
  );
}
