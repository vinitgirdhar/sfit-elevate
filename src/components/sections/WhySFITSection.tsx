import { useEffect, useRef, useState } from 'react';
import { Award, Briefcase, Building2, Users } from 'lucide-react';

const WhySFITSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const features = [
    {
      icon: Award,
      title: 'NBA Accredited',
      description: 'All our programs are accredited by the National Board of Accreditation.',
    },
    {
      icon: Briefcase,
      title: 'High Placement Ratio',
      description: '95%+ placement rate with top companies recruiting from our campus.',
    },
    {
      icon: Building2,
      title: 'Modern Infrastructure',
      description: 'State-of-the-art labs, libraries, and research facilities.',
    },
    {
      icon: Users,
      title: 'Expert Faculty',
      description: '200+ highly qualified and experienced faculty members.',
    },
  ];

  return (
    <section 
      ref={sectionRef} 
      className="relative py-20 md:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-navy to-primary">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-1/4 w-96 h-96 bg-amber/30 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
        </div>
      </div>

      <div className="relative container mx-auto px-4">
        {/* Header */}
        <div className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="inline-block text-xs font-bold text-amber uppercase tracking-widest mb-4">
            Why Choose SFIT
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">
            Excellence Redefined
          </h2>
          <p className="text-white/75 text-lg">
            Discover what makes us the preferred choice for aspiring engineers and innovators.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div 
              key={index}
              className={`group p-7 bg-white/8 backdrop-blur-md rounded-xl border border-white/15 hover:bg-white/12 hover:border-amber/40 transition-all duration-300 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="w-12 h-12 bg-amber/15 rounded-lg flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <feature.icon className="h-6 w-6 text-amber" />
              </div>
              <h3 className="font-display text-lg font-semibold text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-sm text-white/70 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhySFITSection;
