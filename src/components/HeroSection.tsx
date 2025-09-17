import { Button } from '@/components/ui/button';
import heroImage from '@/assets/hero-image.jpg';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 gradient-hero opacity-80"></div>
      </div>

      {/* Floating Elements Animation */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-6 h-6 border border-gold/30 rotate-45 animate-float"></div>
        <div className="absolute top-1/3 right-1/3 w-4 h-4 bg-gold/20 rounded-full animate-bounce-gentle"></div>
        <div className="absolute bottom-1/4 left-1/3 w-8 h-8 border border-cream/20 rotate-12 animate-float"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-fade-in">
          <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold text-cream mb-6 text-shadow">
            Your Story,
            <span className="block text-gold">Our Words.</span>
          </h1>
          
          <p className="font-body text-xl md:text-2xl text-cream/90 mb-12 max-w-3xl mx-auto leading-relaxed">
            Professional ghostwriting and content services for individuals, businesses, and brands 
            that want to make an impact — privately and powerfully.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button 
              size="lg" 
              className="bg-gold hover:bg-gold/90 text-charcoal font-body font-semibold px-8 py-4 text-lg hover-lift animate-bounce-gentle"
            >
              📄 Get a Quote
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-2 border-cream/70 text-cream hover:bg-cream/10 hover:border-cream font-body font-semibold px-8 py-4 text-lg hover-lift backdrop-blur-sm bg-charcoal/20"
            >
              📚 Explore Services
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce-gentle">
        <div className="w-6 h-10 border-2 border-cream/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-cream/50 rounded-full mt-2 animate-bounce-gentle"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;