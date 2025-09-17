import { useState } from 'react';
import { User, Building, ShoppingCart, Briefcase } from 'lucide-react';

const WeWorkFor = () => {
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);

  const workItems = [
    {
      icon: User,
      title: 'Individuals',
      description: 'Autobiographies, academic projects, blogs, eBooks',
      color: 'bg-blue-500/20 border-blue-500',
      examples: ['Personal memoirs', 'Life stories', 'Academic papers', 'Personal blogs']
    },
    {
      icon: Building,
      title: 'Corporates',
      description: 'SOPs, business books, contracts, newsletters',
      color: 'bg-green-500/20 border-green-500',
      examples: ['Business proposals', 'SOPs', 'Company documentation', 'Executive communications']
    },
    {
      icon: ShoppingCart,
      title: 'E-Commerce',
      description: 'Product descriptions, social media content, SEO writing',
      color: 'bg-purple-500/20 border-purple-500',
      examples: ['Product descriptions', 'SEO content', 'Social media posts', 'Marketing copy']
    },
    {
      icon: Briefcase,
      title: 'Agencies',
      description: 'White-label content creation, strategy documents, ghostwriting teams',
      color: 'bg-orange-500/20 border-orange-500',
      examples: ['White-label content', 'Strategy documents', 'Client presentations', 'Team collaboration']
    }
  ];

  return (
    <section className="py-20 bg-charcoal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-cream mb-6">
            We Work <span className="text-gold">For</span>
          </h2>
          <p className="font-body text-lg text-cream/80 max-w-2xl mx-auto">
            Serving diverse clients across industries with tailored writing solutions
          </p>
        </div>

        <div className="flex justify-center">
          <div className="orbit-container relative">
            {/* Center Circle */}
            <div className="orbit-center bg-gold rounded-full flex items-center justify-center">
              <span className="font-heading text-lg font-bold text-charcoal text-center">
                We Work<br />For
              </span>
            </div>

            {/* Orbital Items */}
            {workItems.map((item, index) => (
              <div
                key={index}
                className={`orbit-item ${item.color} border-2 cursor-pointer transition-all duration-300 ${
                  hoveredItem === index ? 'scale-110 shadow-lg' : ''
                }`}
                onMouseEnter={() => setHoveredItem(index)}
                onMouseLeave={() => setHoveredItem(null)}
              >
                <div className="w-full h-full flex items-center justify-center">
                  <item.icon className="w-8 h-8 text-cream" />
                </div>

                {/* Hover Card */}
                {hoveredItem === index && (
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-4 bg-card p-6 rounded-lg shadow-xl z-20 w-64 animate-fade-in">
                    <h3 className="font-heading text-xl font-bold text-charcoal mb-2">
                      {item.title}
                    </h3>
                    <p className="font-body text-sm text-light-gray mb-4">
                      {item.description}
                    </p>
                    <ul className="space-y-1">
                      {item.examples.map((example, idx) => (
                        <li key={idx} className="font-body text-xs text-light-gray flex items-center">
                          <span className="w-1 h-1 bg-gold rounded-full mr-2"></span>
                          {example}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Mobile View */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:hidden gap-8">
          {workItems.map((item, index) => (
            <div key={index} className="bg-card p-6 rounded-lg hover-lift">
              <div className="flex items-center mb-4">
                <div className={`w-12 h-12 ${item.color} border-2 rounded-full flex items-center justify-center mr-4`}>
                  <item.icon className="w-6 h-6 text-charcoal" />
                </div>
                <h3 className="font-heading text-xl font-bold text-charcoal">
                  {item.title}
                </h3>
              </div>
              <p className="font-body text-light-gray mb-4">
                {item.description}
              </p>
              <ul className="space-y-2">
                {item.examples.map((example, idx) => (
                  <li key={idx} className="font-body text-sm text-light-gray flex items-center">
                    <span className="w-2 h-2 bg-gold rounded-full mr-3"></span>
                    {example}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WeWorkFor;