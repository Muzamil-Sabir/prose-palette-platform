import { Shield, FileText, Users, Lock, Copyright } from 'lucide-react';

const TrustBadges = () => {
  const badges = [
    {
      icon: Shield,
      title: 'Confidentiality Guaranteed',
      description: 'Your projects remain completely private'
    },
    {
      icon: FileText,
      title: '100% Original',
      description: 'No plagiarism, all content is unique'
    },
    {
      icon: Lock,
      title: 'NDA-Protected Projects',
      description: 'Legal protection for your ideas'
    },
    {
      icon: Users,
      title: 'Genuine Writing',
      description: 'No templates, human-crafted content'
    },
    {
      icon: Copyright,
      title: 'Copyright Support',
      description: 'Full ownership and legal assistance'
    }
  ];

  return (
    <section className="py-20 bg-gradient-elegant">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-charcoal mb-6">
            Your Trust, Our <span className="text-gold">Foundation</span>
          </h2>
          <p className="font-body text-lg text-light-gray max-w-2xl mx-auto">
            Built on principles of confidentiality, quality, and professional excellence
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {badges.map((badge, index) => (
            <div
              key={index}
              className="text-center group hover-lift animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-20 h-20 mx-auto mb-6 bg-gold/10 rounded-full flex items-center justify-center group-hover:bg-gold/20 transition-all duration-300">
                <badge.icon className="w-10 h-10 text-gold" />
              </div>
              <h3 className="font-heading text-lg font-semibold text-charcoal mb-2">
                {badge.title}
              </h3>
              <p className="font-body text-sm text-light-gray">
                {badge.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBadges;