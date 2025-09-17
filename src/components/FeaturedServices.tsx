import { PenTool, Edit, Globe, FileText, GraduationCap, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';

const FeaturedServices = () => {
  const services = [
    {
      icon: PenTool,
      title: 'Ghostwriting',
      description: 'Professional ghostwriting for books, articles, bios, and more.',
      features: ['Books & Memoirs', 'Articles & Blogs', 'Speeches', 'Biographies']
    },
    {
      icon: Edit,
      title: 'Editing & Proofreading',
      description: 'Enhance your content\'s clarity, grammar, and tone.',
      features: ['Copy Editing', 'Proofreading', 'Style Enhancement', 'Content Review']
    },
    {
      icon: Globe,
      title: 'SEO & Blog Writing',
      description: 'Optimized content to help you rank, engage, and convert.',
      features: ['SEO Articles', 'Blog Posts', 'Web Content', 'Keyword Research']
    },
    {
      icon: FileText,
      title: 'Corporate & Legal Docs',
      description: 'Business proposals, contracts, SOPs, and corporate communication.',
      features: ['Business Proposals', 'SOPs', 'Contracts', 'Reports']
    },
    {
      icon: GraduationCap,
      title: 'Academic Assistance',
      description: 'Summaries, research, presentations, and academic writing.',
      features: ['Research Papers', 'Presentations', 'Case Studies', 'Thesis Support']
    },
    {
      icon: MessageSquare,
      title: 'Social Media Content',
      description: 'Captions, post design, and social storytelling.',
      features: ['Captions', 'Content Strategy', 'Post Scripts', 'Social Campaigns']
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-charcoal mb-6">
            Featured <span className="text-gold">Services</span>
          </h2>
          <p className="font-body text-lg text-light-gray max-w-2xl mx-auto">
            Comprehensive writing solutions tailored to your specific needs and industry requirements
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-card p-8 rounded-xl shadow-lg hover-lift border border-border animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-16 h-16 bg-gold/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-gold/20 transition-all duration-300">
                <service.icon className="w-8 h-8 text-gold" />
              </div>
              
              <h3 className="font-heading text-xl font-bold text-charcoal mb-4">
                {service.title}
              </h3>
              
              <p className="font-body text-light-gray mb-6 leading-relaxed">
                {service.description}
              </p>
              
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="font-body text-sm text-light-gray flex items-center">
                    <span className="w-2 h-2 bg-gold rounded-full mr-3"></span>
                    {feature}
                  </li>
                ))}
              </ul>
              
              <div className="mt-6 pt-6 border-t border-border">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full border-gold text-gold hover:bg-gold hover:text-charcoal transition-all duration-300"
                >
                  Learn More
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button 
            size="lg" 
            className="bg-charcoal hover:bg-charcoal/90 text-cream font-body font-semibold px-8 py-4 text-lg hover-lift"
          >
            See All Services
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedServices;