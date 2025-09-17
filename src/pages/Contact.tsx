import { useState } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Mail, Phone, MapPin, Clock, MessageCircle } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    serviceType: '',
    projectDetails: '',
    urgency: '',
    budget: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email Us',
      value: 'hello@ghostwriterintl.com',
      description: 'Get a response within 2 hours'
    },
    {
      icon: Phone,
      title: 'Call Us',
      value: '+1 (555) 123-4567',
      description: 'Available 24/7 for urgent projects'
    },
    {
      icon: MapPin,
      title: 'Global Service',
      value: 'Worldwide Coverage',
      description: 'Serving clients in 50+ countries'
    },
    {
      icon: Clock,
      title: 'Response Time',
      value: 'Within 2 Hours',
      description: 'Fast turnaround guaranteed'
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-elegant">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-5xl md:text-6xl font-bold text-charcoal mb-6">
            Work With <span className="text-gold">Us</span>
          </h1>
          <p className="font-body text-xl text-light-gray leading-relaxed">
            Let's create something powerful together. Share your project details and we'll craft a solution that exceeds your expectations.
          </p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-card p-8 rounded-2xl shadow-lg border border-border">
                <h2 className="font-heading text-3xl font-bold text-charcoal mb-2">
                  Tell Us About Your <span className="text-gold">Project</span>
                </h2>
                <p className="font-body text-light-gray mb-8">
                  Fill out the form below and we'll get back to you with a custom quote within 2 hours.
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block font-body text-sm font-medium text-charcoal mb-2">
                        Full Name *
                      </label>
                      <Input
                        type="text"
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        placeholder="Your full name"
                        required
                        className="border-border focus:border-gold focus:ring-gold"
                      />
                    </div>
                    <div>
                      <label className="block font-body text-sm font-medium text-charcoal mb-2">
                        Email Address *
                      </label>
                      <Input
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        placeholder="your@email.com"
                        required
                        className="border-border focus:border-gold focus:ring-gold"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block font-body text-sm font-medium text-charcoal mb-2">
                        Service Type *
                      </label>
                      <Select value={formData.serviceType} onValueChange={(value) => handleInputChange('serviceType', value)}>
                        <SelectTrigger className="border-border focus:border-gold focus:ring-gold">
                          <SelectValue placeholder="Select a service" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="ghostwriting">Ghostwriting</SelectItem>
                          <SelectItem value="editing">Editing & Proofreading</SelectItem>
                          <SelectItem value="seo">SEO & Blog Writing</SelectItem>
                          <SelectItem value="corporate">Corporate Documents</SelectItem>
                          <SelectItem value="academic">Academic Writing</SelectItem>
                          <SelectItem value="social">Social Media Content</SelectItem>
                          <SelectItem value="other">Other / Custom</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="block font-body text-sm font-medium text-charcoal mb-2">
                        Project Urgency
                      </label>
                      <Select value={formData.urgency} onValueChange={(value) => handleInputChange('urgency', value)}>
                        <SelectTrigger className="border-border focus:border-gold focus:ring-gold">
                          <SelectValue placeholder="Select urgency" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="standard">Standard (1-2 weeks)</SelectItem>
                          <SelectItem value="priority">Priority (3-5 days)</SelectItem>
                          <SelectItem value="urgent">Urgent (24-48 hours)</SelectItem>
                          <SelectItem value="rush">Rush (Same day)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <label className="block font-body text-sm font-medium text-charcoal mb-2">
                      Budget Range
                    </label>
                    <Select value={formData.budget} onValueChange={(value) => handleInputChange('budget', value)}>
                      <SelectTrigger className="border-border focus:border-gold focus:ring-gold">
                        <SelectValue placeholder="Select budget range" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="500">$500 - $1,000</SelectItem>
                        <SelectItem value="1000">$1,000 - $2,500</SelectItem>
                        <SelectItem value="2500">$2,500 - $5,000</SelectItem>
                        <SelectItem value="5000">$5,000 - $10,000</SelectItem>
                        <SelectItem value="10000">$10,000+</SelectItem>
                        <SelectItem value="discuss">Let's discuss</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="block font-body text-sm font-medium text-charcoal mb-2">
                      Project Details *
                    </label>
                    <Textarea
                      value={formData.projectDetails}
                      onChange={(e) => handleInputChange('projectDetails', e.target.value)}
                      placeholder="Please describe your project in detail. Include word count, target audience, tone, any specific requirements, and timeline..."
                      rows={6}
                      required
                      className="border-border focus:border-gold focus:ring-gold resize-none"
                    />
                  </div>

                  <div className="flex gap-4">
                    <Button 
                      type="submit"
                      size="lg" 
                      className="flex-1 bg-gold hover:bg-gold/90 text-charcoal font-semibold"
                    >
                      Send Project Details
                    </Button>
                    <Button 
                      type="button"
                      variant="outline"
                      size="lg" 
                      className="border-gold text-gold hover:bg-gold hover:text-charcoal"
                    >
                      <MessageCircle className="w-5 h-5 mr-2" />
                      WhatsApp
                    </Button>
                  </div>
                </form>
              </div>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div className="bg-charcoal p-8 rounded-2xl text-cream">
                <h3 className="font-heading text-2xl font-bold mb-6">
                  Get In <span className="text-gold">Touch</span>
                </h3>
                <div className="space-y-6">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="flex items-start">
                      <div className="w-12 h-12 bg-gold/20 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                        <info.icon className="w-6 h-6 text-gold" />
                      </div>
                      <div>
                        <h4 className="font-body font-semibold text-cream mb-1">
                          {info.title}
                        </h4>
                        <p className="font-body text-gold mb-1">
                          {info.value}
                        </p>
                        <p className="font-body text-sm text-cream/70">
                          {info.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* FAQ Quick Links */}
              <div className="bg-card p-6 rounded-xl border border-border">
                <h3 className="font-heading text-xl font-bold text-charcoal mb-4">
                  Quick <span className="text-gold">Questions?</span>
                </h3>
                <ul className="space-y-3">
                  <li>
                    <a href="/faqs" className="font-body text-sm text-light-gray hover:text-gold transition-colors duration-200">
                      → Will my work be confidential?
                    </a>
                  </li>
                  <li>
                    <a href="/faqs" className="font-body text-sm text-light-gray hover:text-gold transition-colors duration-200">
                      → Do you offer revisions?
                    </a>
                  </li>
                  <li>
                    <a href="/faqs" className="font-body text-sm text-light-gray hover:text-gold transition-colors duration-200">
                      → How do you handle payments?
                    </a>
                  </li>
                  <li>
                    <a href="/faqs" className="font-body text-sm text-light-gray hover:text-gold transition-colors duration-200">
                      → What's your turnaround time?
                    </a>
                  </li>
                </ul>
              </div>

              {/* Trust Badge */}
              <div className="bg-gradient-gold p-6 rounded-xl text-charcoal text-center">
                <h4 className="font-heading text-lg font-bold mb-2">
                  100% Satisfaction Guarantee
                </h4>
                <p className="font-body text-sm">
                  We stand behind our work with unlimited revisions until you're completely satisfied.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;