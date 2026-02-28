import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle } from 'lucide-react';
import sfitCampus from '@/assets/SFIT.png';

const AboutSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const highlights = [
    'Established in 1999',
    'NAAC A+ Accredited',
    'NBA Accredited Programs',
    'ISO 9001:2015 Certified',
    'Permanently Affiliated to Mumbai University',
    'UG, PG & PhD Programs',
  ];

  return (
    <section ref={sectionRef} className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Content */}
          <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <span className="inline-block text-xs font-bold text-amber uppercase tracking-widest mb-4 lg:mb-6">
              About SFIT
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-primary mb-6 leading-tight">
              A Legacy of Excellence
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              St. Francis Institute of Technology (SFIT) is a premier engineering institution 
              in Mumbai. Since 1999, we've been committed to providing quality education and 
              producing industry-ready engineers.
            </p>
            <p className="text-muted-foreground text-base leading-relaxed mb-10">
              With state-of-the-art infrastructure, experienced faculty, and a strong focus 
              on research and innovation, SFIT has earned NAAC A+ and NBA accreditations.
            </p>

            {/* Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10">
              {highlights.map((item, index) => (
                <div key={index} className="flex items-start gap-3 p-2.5">
                  <div className="w-5 h-5 rounded-full bg-amber/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle className="h-3 w-3 text-amber" />
                  </div>
                  <span className="text-sm font-medium text-foreground">{item}</span>
                </div>
              ))}
            </div>

            <Link 
              to="/about"
              className="inline-flex items-center gap-2.5 text-amber font-semibold hover:gap-4 transition-all hover:text-amber/80"
            >
              Explore Our Story
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Image */}
          <div className={`relative transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-amber/20 to-accent/20 rounded-2xl" />
              <div className="absolute -inset-1 bg-gradient-to-br from-amber/10 to-accent/10 rounded-3xl blur-2xl" />
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-muted border border-border">
                <img
                  src={sfitCampus}
                  alt="SFIT Campus"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            
            {/* Floating Card */}
            <div className="absolute -bottom-8 left-4 right-4 md:right-auto md:left-0 p-5 bg-card rounded-xl shadow-lg border border-border backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-amber/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-lg font-display font-bold text-amber">A+</span>
                </div>
                <div>
                  <div className="font-semibold text-foreground text-sm">NAAC Grade</div>
                  <div className="text-xs text-muted-foreground">Top Accreditation</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
