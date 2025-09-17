import { Link } from 'react-router-dom';
import { Shield, FileText, Users, Lock, Copyright, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const quickLinks = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Portfolio', href: '/portfolio' },
    { name: 'FAQs', href: '/faqs' },
    { name: 'Contact', href: '/contact' }
  ];

  const services = [
    'Ghostwriting',
    'Editing & Proofreading', 
    'SEO Writing',
    'Corporate Documents',
    'Academic Assistance',
    'Social Media Content'
  ];

  const trustBadges = [
    { icon: Shield, text: 'Confidential' },
    { icon: FileText, text: '100% Original' },
    { icon: Lock, text: 'NDA Protected' },
    { icon: Users, text: 'No Templates' },
    { icon: Copyright, text: 'Copyright Support' }
  ];

  return (
    <footer className="bg-charcoal text-cream">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="font-heading text-2xl font-bold mb-4">
              Ghost Writer
              <span className="text-gold"> International</span>
            </div>
            <p className="font-body text-cream/80 mb-6 text-sm leading-relaxed">
              Professional ghostwriting and content services for individuals, businesses, and brands 
              that want to make an impact — privately and powerfully.
            </p>
            <div className="space-y-2">
              <div className="flex items-center text-sm text-cream/80">
                <Mail className="w-4 h-4 mr-2 text-gold" />
                hello@ghostwriterintl.com
              </div>
              <div className="flex items-center text-sm text-cream/80">
                <Phone className="w-4 h-4 mr-2 text-gold" />
                +1 (555) 123-4567
              </div>
              <div className="flex items-center text-sm text-cream/80">
                <MapPin className="w-4 h-4 mr-2 text-gold" />
                Global Service
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-lg font-semibold mb-4 text-gold">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.href}
                    className="font-body text-sm text-cream/80 hover:text-gold transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-heading text-lg font-semibold mb-4 text-gold">Our Services</h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service}>
                  <span className="font-body text-sm text-cream/80">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Trust & Contact */}
          <div>
            <h3 className="font-heading text-lg font-semibold mb-4 text-gold">Trust Badges</h3>
            <div className="grid grid-cols-2 gap-3 mb-6">
              {trustBadges.map((badge, index) => (
                <div key={index} className="flex items-center">
                  <badge.icon className="w-4 h-4 text-gold mr-2" />
                  <span className="font-body text-xs text-cream/80">{badge.text}</span>
                </div>
              ))}
            </div>
            
            <div className="space-y-3">
              <div className="text-sm text-cream/80">
                <span className="font-semibold text-gold">Accepted Payments:</span>
              </div>
              <div className="flex space-x-2 text-xs text-cream/60">
                <span>PayPal</span>
                <span>•</span>
                <span>Stripe</span>
                <span>•</span>
                <span>Wire Transfer</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-cream/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="font-body text-sm text-cream/60 mb-4 md:mb-0">
              © 2024 Ghost Writer International. All rights reserved.
            </div>
            <div className="flex space-x-6 text-sm text-cream/60">
              <Link to="/privacy" className="hover:text-gold transition-colors duration-200">
                Privacy Policy
              </Link>
              <Link to="/terms" className="hover:text-gold transition-colors duration-200">
                Terms of Service
              </Link>
              <Link to="/nda" className="hover:text-gold transition-colors duration-200">
                NDA Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;