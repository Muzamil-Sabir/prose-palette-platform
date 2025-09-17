import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Users, Target, Award, Globe } from 'lucide-react';

const About = () => {
  const milestones = [
    {
      year: '2018',
      title: 'Company Founded',
      description: 'Ghost Writer International established with a mission to provide confidential, high-quality writing services'
    },
    {
      year: '2020',
      title: '500+ Clients Served',
      description: 'Reached our first major milestone, serving clients across 20+ industries'
    },
    {
      year: '2022',
      title: 'Global Expansion',
      description: 'Extended services worldwide with 24/7 support and multi-language capabilities'
    },
    {
      year: '2024',
      title: '1000+ Projects Completed',
      description: 'Successfully delivered over 1000 projects with 99% client satisfaction rate'
    }
  ];

  const whyChooseUs = [
    {
      icon: Users,
      title: 'Expert Team',
      description: 'Professional writers with expertise across multiple domains and industries'
    },
    {
      icon: Target,
      title: 'Tailored Solutions',
      description: 'Customized writing approaches that match your unique voice and requirements'
    },
    {
      icon: Award,
      title: 'Quality Assurance',
      description: '99% client satisfaction with rigorous quality control and revision process'
    },
    {
      icon: Globe,
      title: 'Global Reach',
      description: 'Serving clients worldwide with 24/7 support and fast turnaround times'
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-elegant">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-5xl md:text-6xl font-bold text-charcoal mb-6">
            About <span className="text-gold">Us</span>
          </h1>
          <p className="font-body text-xl text-light-gray leading-relaxed">
            Ghost Writer International is a content powerhouse that transforms ideas into words — 
            with precision, discretion, and excellence. Our mission is to empower clients through 
            writing that speaks, sells, and inspires.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-heading text-4xl font-bold text-charcoal mb-6">
                Our <span className="text-gold">Mission</span>
              </h2>
              <p className="font-body text-lg text-light-gray mb-8 leading-relaxed">
                We believe every story deserves to be told beautifully. Our mission is to bridge 
                the gap between brilliant ideas and compelling content, ensuring that your voice 
                is heard exactly as you envision it.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="font-heading text-3xl font-bold text-gold mb-2">1000+</div>
                  <div className="font-body text-sm text-light-gray">Satisfied Clients</div>
                </div>
                <div className="text-center">
                  <div className="font-heading text-3xl font-bold text-gold mb-2">20+</div>
                  <div className="font-body text-sm text-light-gray">Writing Domains</div>
                </div>
              </div>
            </div>
            <div>
              <h2 className="font-heading text-4xl font-bold text-charcoal mb-6">
                Our <span className="text-gold">Promise</span>
              </h2>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-gold rounded-full mt-3 mr-4 flex-shrink-0"></span>
                  <span className="font-body text-light-gray">End-to-end confidentiality with NDA protection and copyright support</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-gold rounded-full mt-3 mr-4 flex-shrink-0"></span>
                  <span className="font-body text-light-gray">Experienced team of writers, editors, and consultants across industries</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-gold rounded-full mt-3 mr-4 flex-shrink-0"></span>
                  <span className="font-body text-light-gray">100% original content with rigorous plagiarism checks</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-gold rounded-full mt-3 mr-4 flex-shrink-0"></span>
                  <span className="font-body text-light-gray">Timely delivery with unlimited revisions until satisfaction</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-cream mb-6">
              Why Choose <span className="text-gold">Us</span>
            </h2>
            <p className="font-body text-lg text-cream/80 max-w-2xl mx-auto">
              We combine expertise, creativity, and confidentiality to deliver exceptional results
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item, index) => (
              <div
                key={index}
                className="text-center group hover-lift animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-20 h-20 mx-auto mb-6 bg-gold/10 rounded-full flex items-center justify-center group-hover:bg-gold/20 transition-all duration-300">
                  <item.icon className="w-10 h-10 text-gold" />
                </div>
                <h3 className="font-heading text-xl font-semibold text-cream mb-4">
                  {item.title}
                </h3>
                <p className="font-body text-cream/80">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-gradient-elegant">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-charcoal mb-6">
              Our <span className="text-gold">Journey</span>
            </h2>
            <p className="font-body text-lg text-light-gray">
              Building trust and delivering excellence since 2018
            </p>
          </div>

          <div className="space-y-12">
            {milestones.map((milestone, index) => (
              <div
                key={index}
                className="flex flex-col md:flex-row items-center md:items-start gap-6 animate-slide-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 bg-gold rounded-full flex items-center justify-center">
                    <span className="font-heading text-lg font-bold text-charcoal">
                      {milestone.year}
                    </span>
                  </div>
                </div>
                <div className="text-center md:text-left">
                  <h3 className="font-heading text-2xl font-bold text-charcoal mb-2">
                    {milestone.title}
                  </h3>
                  <p className="font-body text-light-gray">
                    {milestone.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;