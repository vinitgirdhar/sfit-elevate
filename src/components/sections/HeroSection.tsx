import { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Award, Users, Briefcase, GraduationCap } from 'lucide-react';
import { Button } from '@/components/ui/button';

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const stats = [
    { icon: GraduationCap, value: '5000+', label: 'Students' },
    { icon: Users, value: '200+', label: 'Faculty' },
    { icon: Briefcase, value: '95%', label: 'Placement' },
    { icon: Award, value: '25+', label: 'Years' },
  ];

  return (
    <section 
      ref={sectionRef}
      className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-primary to-primary"
    >
      {/* Refined Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/95 to-navy" />
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber/3 rounded-full blur-3xl" />
      </div>

      {/* Content */}
      <div className="relative container mx-auto px-4 py-20 md:py-28 text-center">
        {/* Achievement Badge */}
        <div 
          className={`inline-flex items-center gap-2.5 px-4 py-2 mb-10 bg-white/8 rounded-full border border-white/15 backdrop-blur-md transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <Award className="h-4 w-4 text-amber" />
          <span className="text-xs md:text-sm font-medium text-white/90 tracking-normal">
            NAAC A+ Accredited • NBA Approved
          </span>
        </div>

        {/* Headline */}
        <h1 
          className={`font-display text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-[1.15] transition-all duration-700 delay-100 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          Shaping Future<br />
          <span className="text-amber">Engineers</span>
        </h1>

        {/* Subheadline */}
        <p 
          className={`text-base md:text-lg text-white/75 max-w-2xl mx-auto mb-12 transition-all duration-700 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          Excellence in engineering education since 1999. Permanently affiliated to University of Mumbai.
        </p>

        {/* CTAs */}
        <div 
          className={`flex flex-col sm:flex-row items-center justify-center gap-4 mb-20 transition-all duration-700 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <Button 
            asChild 
            size="lg" 
            className="bg-amber hover:bg-amber/90 text-primary px-8 font-semibold rounded-lg transition-all"
          >
            <Link to="/departments">Explore Programs</Link>
          </Button>
          <Button 
            asChild 
            size="lg" 
            variant="outline"
            className="border-white/30 text-white bg-transparent hover:bg-white/10 px-8 font-semibold rounded-lg"
          >
            <Link to="/about">Learn More</Link>
          </Button>
        </div>

        {/* Stats */}
        <div 
          className={`grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto transition-all duration-700 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="group p-6 md:p-8 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300"
            >
              <stat.icon className="h-8 w-8 text-amber mx-auto mb-3 group-hover:scale-110 transition-transform" />
              <div className="text-3xl md:text-4xl font-display font-bold text-white mb-1">
                {stat.value}
              </div>
              <div className="text-xs md:text-sm text-white/60 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
};

export default HeroSection;
