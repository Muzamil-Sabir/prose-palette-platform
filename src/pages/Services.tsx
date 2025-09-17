import { useState } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { 
  User, Building, ShoppingCart, Plus, 
  PenTool, Edit, Globe, FileText, GraduationCap, MessageSquare,
  Briefcase, FileCheck, Headphones, Users
} from 'lucide-react';

const Services = () => {
  const [activeCategory, setActiveCategory] = useState('individual');

  const serviceCategories = {
    individual: {
      title: 'Individual Services',
      icon: User,
      color: 'bg-blue-500/20 border-blue-500',
      services: [
        {
          icon: PenTool,
          title: 'Autobiographies & Life Stories',
          description: 'Your journey deserves to be told beautifully.',
          features: ['Personal memoirs', 'Life stories', 'Family histories', 'Legacy projects'],
          price: 'Starting at $50/page'
        },
        {
          icon: GraduationCap,
          title: 'Academic Writing',
          description: 'Essays, dissertations, and presentations tailored for success.',
          features: ['Research papers', 'Thesis support', 'Academic essays', 'Literature reviews'],
          price: 'Starting at $25/page'
        },
        {
          icon: Headphones,
          title: 'Speech Writing',
          description: 'Captivate your audience with powerful words.',
          features: ['Wedding speeches', 'Business presentations', 'Keynote addresses', 'Award ceremonies'],
          price: 'Starting at $200/speech'
        },
        {
          icon: FileText,
          title: 'eBook Writing',
          description: 'Turn your ideas into publish-ready content.',
          features: ['Fiction writing', 'Non-fiction books', 'How-to guides', 'Children\'s books'],
          price: 'Custom pricing'
        }
      ]
    },
    corporate: {
      title: 'Corporate Services',
      icon: Building,
      color: 'bg-green-500/20 border-green-500',
      services: [
        {
          icon: Briefcase,
          title: 'Business Books & Proposals',
          description: 'Crafted for leaders, CEOs, and startups.',
          features: ['Business proposals', 'Executive books', 'Company manifestos', 'Strategic documents'],
          price: 'Starting at $75/page'
        },
        {
          icon: FileCheck,
          title: 'SOPs & Internal Documents',
          description: 'Standardized writing that keeps your org aligned.',
          features: ['Standard operating procedures', 'Employee handbooks', 'Policy documents', 'Training materials'],
          price: 'Starting at $40/page'
        },
        {
          icon: MessageSquare,
          title: 'Newsletters & Company Memos',
          description: 'Keep your team and clients engaged with clean, informative copy.',
          features: ['Internal newsletters', 'Company announcements', 'Client communications', 'Press releases'],
          price: 'Starting at $150/piece'
        },
        {
          icon: Globe,
          title: 'Marketing Campaigns',
          description: 'Brochures, flyers, emails, and social media ads.',
          features: ['Marketing copy', 'Ad campaigns', 'Email sequences', 'Landing pages'],
          price: 'Starting at $200/campaign'
        }
      ]
    },
    ecommerce: {
      title: 'E-Commerce Services',
      icon: ShoppingCart,
      color: 'bg-purple-500/20 border-purple-500',
      services: [
        {
          icon: FileText,
          title: 'Product Descriptions',
          description: 'SEO-driven, engaging, and conversion-focused.',
          features: ['Product catalogs', 'Amazon listings', 'Shopify content', 'Category descriptions'],
          price: 'Starting at $15/product'
        },
        {
          icon: Globe,
          title: 'Web & SEO Content',
          description: 'Build visibility through valuable writing.',
          features: ['Website copy', 'SEO articles', 'Meta descriptions', 'Schema markup'],
          price: 'Starting at $30/page'
        },
        {
          icon: MessageSquare,
          title: 'Social Media Captions',
          description: 'Short-form content for big impressions.',
          features: ['Instagram captions', 'Facebook posts', 'Twitter content', 'LinkedIn articles'],
          price: 'Starting at $10/post'
        },
        {
          icon: Edit,
          title: 'Bookkeeping Support Docs',
          description: 'Write-ups, guides, and summaries for accounting clarity.',
          features: ['Financial reports', 'Accounting summaries', 'Tax documentation', 'Compliance guides'],
          price: 'Starting at $50/document'
        }
      ]
    },
    additional: {
      title: 'Additional Services',
      icon: Plus,
      color: 'bg-orange-500/20 border-orange-500',
      services: [
        {
          icon: Users,
          title: 'HR Policy Documents',
          description: 'Comprehensive human resources documentation.',
          features: ['HR policies', 'Job descriptions', 'Performance reviews', 'Compliance documents'],
          price: 'Starting at $40/page'
        },
        {
          icon: FileCheck,
          title: 'Personal Documentation Prep',
          description: 'Legal and personal document assistance.',
          features: ['Legal briefs', 'Contract reviews', 'Personal statements', 'Application essays'],
          price: 'Starting at $35/page'
        },
        {
          icon: PenTool,
          title: 'Ghost Covers & Branding',
          description: 'Complete branding and visual content support.',
          features: ['Brand stories', 'Company bios', 'Mission statements', 'Value propositions'],
          price: 'Starting at $300/project'
        },
        {
          icon: Headphones,
          title: 'Voiceover Scripts',
          description: 'Professional scripts for audio and video content.',
          features: ['Commercial scripts', 'Explainer videos', 'Podcast outlines', 'Audio book narration'],
          price: 'Starting at $100/script'
        }
      ]
    }
  };

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-elegant">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-5xl md:text-6xl font-bold text-charcoal mb-6">
            Our <span className="text-gold">Services</span>
          </h1>
          <p className="font-body text-xl text-light-gray leading-relaxed">
            Comprehensive writing solutions tailored to your specific needs and industry requirements
          </p>
        </div>
      </section>

      {/* Service Categories */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {Object.entries(serviceCategories).map(([key, category]) => (
              <Button
                key={key}
                variant={activeCategory === key ? "default" : "outline"}
                onClick={() => setActiveCategory(key)}
                className={`flex items-center gap-2 px-6 py-3 ${
                  activeCategory === key 
                    ? 'bg-gold hover:bg-gold/90 text-charcoal' 
                    : 'border-gold text-gold hover:bg-gold hover:text-charcoal'
                }`}
              >
                <category.icon className="w-5 h-5" />
                {category.title}
              </Button>
            ))}
          </div>

          {/* Active Category Services */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {serviceCategories[activeCategory as keyof typeof serviceCategories].services.map((service, index) => (
              <div
                key={index}
                className="bg-card p-8 rounded-xl shadow-lg hover-lift border border-border animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="w-16 h-16 bg-gold/10 rounded-lg flex items-center justify-center">
                    <service.icon className="w-8 h-8 text-gold" />
                  </div>
                  <div className="text-right">
                    <span className="font-body text-sm font-semibold text-gold">
                      {service.price}
                    </span>
                  </div>
                </div>
                
                <h3 className="font-heading text-xl font-bold text-charcoal mb-4">
                  {service.title}
                </h3>
                
                <p className="font-body text-light-gray mb-6 leading-relaxed">
                  {service.description}
                </p>
                
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="font-body text-sm text-light-gray flex items-center">
                      <span className="w-2 h-2 bg-gold rounded-full mr-3"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <div className="flex gap-3">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1 border-gold text-gold hover:bg-gold hover:text-charcoal"
                  >
                    Learn More
                  </Button>
                  <Button 
                    size="sm" 
                    className="flex-1 bg-charcoal hover:bg-charcoal/90 text-cream"
                  >
                    Get Quote
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="text-center mt-16 p-8 bg-charcoal rounded-2xl">
            <h3 className="font-heading text-3xl font-bold text-cream mb-4">
              Need a Custom Solution?
            </h3>
            <p className="font-body text-cream/80 mb-6 max-w-2xl mx-auto">
              We offer consultation and custom packages for unique requirements. 
              Let's discuss your project and create a tailored approach.
            </p>
            <Button 
              size="lg" 
              className="bg-gold hover:bg-gold/90 text-charcoal font-semibold px-8 py-4"
            >
              Schedule Consultation
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;