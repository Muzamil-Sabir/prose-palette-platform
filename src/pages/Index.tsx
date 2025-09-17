import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import TrustBadges from '@/components/TrustBadges';
import WeWorkFor from '@/components/WeWorkFor';
import FeaturedServices from '@/components/FeaturedServices';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection />
      <TrustBadges />
      <WeWorkFor />
      <FeaturedServices />
      <Footer />
    </div>
  );
};

export default Index;
