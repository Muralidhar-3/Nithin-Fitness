import React, { useState, useEffect } from 'react';
import { 
  User, 
  Dumbbell, 
  Trophy, 
  Star, 
  Phone, 
  Mail, 
  Instagram, 
  CheckCircle,
  Play,
  Award,
  Target,
  Calendar,
  Users,
  ChevronRight,
  Menu,
  X
} from 'lucide-react';

// Custom hook for scroll animations
const useScrollAnimation = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return scrollY;
};

// Intersection Observer hook for fade-in animations
const useIntersectionObserver = (threshold = 0.1) => {
  const [isVisible, setIsVisible] = useState(false);
  const [element, setElement] = useState<HTMLElement | null>(null);

  useEffect(() => {
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(element);
        }
      },
      { threshold }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [element, threshold]);

  return [setElement, isVisible] as const;
};

const AnimatedSection: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = "" }) => {
  const [setRef, isVisible] = useIntersectionObserver(0.1);

  return (
    <div
      ref={setRef}
      className={`transition-all duration-1000 transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } ${className}`}
    >
      {children}
    </div>
  );
};

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const scrollY = useScrollAnimation();
  
  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      scrollY > 100 ? 'bg-white/95 backdrop-blur-lg shadow-lg' : 'bg-black/20 backdrop-blur-sm'
    }`}>
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-teal-600 to-emerald-500 bg-clip-text text-transparent">
            SAINITHIN
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {['About', 'Services', 'Process', 'Testimonials', 'Certificates', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className={`transition-colors duration-300 hover:text-teal-400 ${
                  scrollY > 100 ? 'text-gray-800' : 'text-white'
                }`}
              >
                {item}
              </a>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className={scrollY > 100 ? 'text-gray-800' : 'text-white'} />
            ) : (
              <Menu className={scrollY > 100 ? 'text-gray-800' : 'text-white'} />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-white/20">
            <div className="flex flex-col space-y-2 pt-4">
              {['About', 'Services', 'Process', 'Testimonials', 'Certificates', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className={`py-2 hover:text-teal-400 transition-colors duration-300 ${
                    scrollY > 100 ? 'text-gray-800' : 'text-white'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

const Hero: React.FC = () => {
  const scrollY = useScrollAnimation();

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Parallax Background */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=2)',
            transform: `translateY(${scrollY * 0.3}px) scale(1.1)`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/80 via-teal-900/60 to-emerald-900/70" />
      </div>
      
      {/* Content */}
      <div className="relative z-10 text-center text-white px-6 max-w-4xl mx-auto">
        <div className="animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Transform Your
            <span className="block bg-gradient-to-r from-teal-400 to-emerald-400 bg-clip-text text-transparent">
              Fitness Journey
            </span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90 max-w-2xl mx-auto">
            Expert personal training, customized nutrition plans, and unwavering support to help you achieve your fitness goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl">
              Start Your Journey
            </button>
            <button className="border-2 border-white hover:bg-white hover:text-gray-900 px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 flex items-center justify-center gap-2">
              <Play className="w-5 h-5" />
              Watch Video
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronRight className="w-6 h-6 text-white rotate-90" />
      </div>
    </section>
  );
};

const About: React.FC = () => {
  const scrollY = useScrollAnimation();

  return (
    <section id="about" className="py-20 bg-slate-50 relative overflow-hidden">
      {/* Parallax Background Elements */}
      <div 
        className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-teal-50 to-transparent opacity-50"
        style={{
          transform: `translateY(${scrollY * 0.1}px)`,
        }}
      />
      
      <div className="container mx-auto px-6">
        <AnimatedSection>
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">About Sainithin</h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              With over 5 years of experience in fitness training, I'm passionate about helping people discover their strength and achieve their wellness goals.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Trainer Image */}
          <AnimatedSection className="order-1 md:order-1">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-teal-400 to-emerald-400 rounded-2xl transform rotate-3"></div>
              <img 
                src="https://images.pexels.com/photos/1431282/pexels-photo-1431282.jpeg?auto=compress&cs=tinysrgb&w=600&h=800&dpr=2"
                alt="Sainithin - Personal Trainer"
                className="relative z-10 w-full h-96 object-cover rounded-2xl shadow-xl"
              />
              <div className="absolute -bottom-4 -right-4 bg-white p-4 rounded-xl shadow-lg z-20">
                <div className="text-center">
                  <div className="text-2xl font-bold text-teal-600">5+</div>
                  <div className="text-sm text-gray-600">Years Experience</div>
                </div>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection className="order-2 md:order-2">
            <div className="space-y-6">
              <h3 className="text-3xl font-bold text-gray-800">My Fitness Philosophy</h3>
              <p className="text-lg text-gray-600 leading-relaxed">
                I believe fitness is not just about physical transformation—it's about building confidence, discipline, and a healthier lifestyle. Every client is unique, and I create personalized programs that align with their goals, lifestyle, and preferences.
              </p>
              
              <div className="bg-white p-6 rounded-2xl shadow-lg">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="bg-gradient-to-r from-teal-500 to-teal-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800">500+</h3>
                  <p className="text-gray-600">Clients Trained</p>
                </div>
                <div className="text-center">
                  <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Calendar className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800">5+</h3>
                  <p className="text-gray-600">Years Experience</p>
                </div>
                <div className="text-center">
                  <div className="bg-gradient-to-r from-amber-500 to-amber-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Trophy className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800">50+</h3>
                  <p className="text-gray-600">Success Stories</p>
                </div>
                <div className="text-center">
                  <div className="bg-gradient-to-r from-rose-500 to-rose-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Target className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800">100%</h3>
                  <p className="text-gray-600">Commitment</p>
                </div>
              </div>
              </div>
              
              <div className="space-y-4">
                {[
                  'Certified Personal Trainer (NASM)',
                  'Specialized in Strength Training',
                  'Nutrition & Wellness Coach',
                  'Injury Prevention Expert'
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-teal-500 flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
              <button className="bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105">
                Learn More
              </button>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

const Services: React.FC = () => {
  const scrollY = useScrollAnimation();

  const services = [
    {
      icon: <Dumbbell className="w-8 h-8" />,
      title: "Personal Training",
      description: "One-on-one sessions tailored to your fitness level and goals",
      features: ["Customized workout plans", "Form correction", "Progress tracking", "Motivation & support"],
      image: "https://images.pexels.com/photos/1552106/pexels-photo-1552106.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=2"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Group Training",
      description: "Small group sessions for a fun and motivating environment",
      features: ["2-4 person groups", "Shared motivation", "Cost-effective", "Social fitness"],
      image: "https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=2"
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Online Coaching",
      description: "Virtual training sessions and program design",
      features: ["Flexible scheduling", "Home workouts", "Video consultations", "App-based tracking"],
      image: "https://images.pexels.com/photos/4164761/pexels-photo-4164761.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=2"
    }
  ];

  return (
    <section id="services" className="py-20 bg-white relative overflow-hidden">
      {/* Parallax Background Elements */}
      <div 
        className="absolute top-20 left-0 w-1/4 h-64 bg-gradient-to-r from-teal-100 to-transparent rounded-r-full opacity-30"
        style={{
          transform: `translateX(${scrollY * -0.1}px)`,
        }}
      />
      
      <div className="container mx-auto px-6">
        <AnimatedSection>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Training Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose from a variety of training options designed to fit your lifestyle and help you reach your fitness goals.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <AnimatedSection key={index}>
              <div className="bg-slate-50 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                </div>
                <div className="p-8">
                <div className="bg-gradient-to-r from-teal-500 to-emerald-500 w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 -mt-16 relative z-10">
                  <div className="text-white">{service.icon}</div>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-800">{service.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                <ul className="space-y-3">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-teal-500 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button className="mt-6 w-full bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 text-white py-3 rounded-full font-semibold transition-all duration-300">
                  Learn More
                </button>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

const Process: React.FC = () => {
  const scrollY = useScrollAnimation();

  const steps = [
    {
      number: "01",
      title: "Initial Consultation",
      description: "We discuss your goals, assess your current fitness level, and understand your lifestyle.",
      image: "https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&dpr=2"
    },
    {
      number: "02",
      title: "Custom Program Design",
      description: "I create a personalized workout and nutrition plan tailored specifically for you.",
      image: "https://images.pexels.com/photos/6456304/pexels-photo-6456304.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&dpr=2"
    },
    {
      number: "03",
      title: "Training Sessions",
      description: "Regular training sessions with proper form guidance and continuous motivation.",
      image: "https://images.pexels.com/photos/1552103/pexels-photo-1552103.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&dpr=2"
    },
    {
      number: "04",
      title: "Progress Tracking",
      description: "We monitor your progress and adjust the program as needed to ensure optimal results.",
      image: "https://images.pexels.com/photos/4164761/pexels-photo-4164761.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&dpr=2"
    }
  ];

  return (
    <section id="process" className="py-20 bg-gradient-to-br from-slate-50 to-teal-50 relative overflow-hidden">
      {/* Parallax Background Elements */}
      <div 
        className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-emerald-100/50 to-transparent"
        style={{
          transform: `translateY(${scrollY * 0.15}px)`,
        }}
      />
      
      <div className="container mx-auto px-6">
        <AnimatedSection>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">How It Works</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              My proven 4-step process ensures you get the results you're looking for in a sustainable and enjoyable way.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <AnimatedSection key={index}>
              <div className="text-center group bg-white rounded-2xl p-6 hover:shadow-lg transition-all duration-300">
                <div className="relative h-32 mb-6 rounded-xl overflow-hidden">
                  <img 
                    src={step.image}
                    alt={step.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                </div>
                <div className="relative mb-6">
                  <div className="bg-gradient-to-r from-teal-500 to-emerald-500 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto text-xl font-bold group-hover:scale-110 transition-transform duration-300 shadow-lg -mt-14 relative z-10">
                    {step.number}
                  </div>
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-8 -right-4 w-8 h-0.5 bg-teal-300" />
                  )}
                </div>
                <h3 className="text-xl font-bold mb-4 text-gray-800">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed">{step.description}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials: React.FC = () => {
  const scrollY = useScrollAnimation();

  const testimonials = [
    {
      name: "Priya Sharma",
      role: "Software Engineer",
      content: "Sainithin helped me lose 20kg in 6 months. His personalized approach and constant motivation made all the difference.",
      rating: 5,
      image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2",
      beforeAfter: "https://images.pexels.com/photos/4056723/pexels-photo-4056723.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=2"
    },
    {
      name: "Rajesh Kumar",
      role: "Business Owner",
      content: "I gained significant muscle mass and strength with Sainithin's training program. Highly recommend!",
      rating: 5,
      image: "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2",
      beforeAfter: "https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=2"
    },
    {
      name: "Anjali Reddy",
      role: "Doctor",
      content: "The best trainer I've worked with. Professional, knowledgeable, and genuinely cares about your progress.",
      rating: 5,
      image: "https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2",
      beforeAfter: "https://images.pexels.com/photos/4164761/pexels-photo-4164761.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=2"
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-white relative overflow-hidden">
      {/* Parallax Background Elements */}
      <div 
        className="absolute bottom-0 left-0 w-1/2 h-32 bg-gradient-to-r from-teal-100/30 to-transparent"
        style={{
          transform: `translateX(${scrollY * -0.2}px)`,
        }}
      />
      
      <div className="container mx-auto px-6">
        <AnimatedSection>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Client Success Stories</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Don't just take my word for it. Here's what my clients have to say about their transformation journey.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <AnimatedSection key={index}>
              <div className="bg-slate-50 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={testimonial.beforeAfter}
                    alt={`${testimonial.name} transformation`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-4 left-4 text-white text-sm font-semibold">
                    Transformation Result
                  </div>
                </div>
                <div className="p-8">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 leading-relaxed italic">"{testimonial.content}"</p>
                <div className="flex items-center">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full mr-4 object-cover"
                  />
                  <div>
                    <h4 className="font-bold text-gray-800">{testimonial.name}</h4>
                    <p className="text-gray-500 text-sm">{testimonial.role}</p>
                  </div>
                </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

const Certificates: React.FC = () => {
  const scrollY = useScrollAnimation();

  const certificates = [
    {
      title: "NASM Certified Personal Trainer",
      issuer: "National Academy of Sports Medicine",
      year: "2019",
      icon: <Award className="w-8 h-8" />
    },
    {
      title: "Nutrition Specialist Certification",
      issuer: "American Council on Exercise",
      year: "2020",
      icon: <Trophy className="w-8 h-8" />
    },
    {
      title: "Strength & Conditioning Specialist",
      issuer: "NSCA",
      year: "2021",
      icon: <Target className="w-8 h-8" />
    },
    {
      title: "Injury Prevention Specialist",
      issuer: "NASM",
      year: "2022",
      icon: <CheckCircle className="w-8 h-8" />
    }
  ];

  return (
    <section id="certificates" className="py-20 bg-gradient-to-br from-slate-800 to-slate-900 text-white relative overflow-hidden">
      {/* Parallax Background Elements */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-10"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/1552617/pexels-photo-1552617.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=2)',
          transform: `translateY(${scrollY * 0.2}px)`,
        }}
      />
      
      <div className="container mx-auto px-6">
        <AnimatedSection>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Certifications & Awards</h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Committed to continuous learning and professional development in the fitness industry.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {certificates.map((cert, index) => (
            <AnimatedSection key={index}>
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-2 text-center">
                <div className="bg-gradient-to-r from-teal-500 to-emerald-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <div className="text-white">{cert.icon}</div>
                </div>
                <h3 className="text-lg font-bold mb-2">{cert.title}</h3>
                <p className="text-slate-300 text-sm mb-2">{cert.issuer}</p>
                <p className="text-teal-400 font-semibold">{cert.year}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact: React.FC = () => {
  const scrollY = useScrollAnimation();

  return (
    <section id="contact" className="py-20 bg-slate-50 relative overflow-hidden">
      {/* Parallax Background Elements */}
      <div 
        className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-teal-50 to-transparent opacity-50"
        style={{
          transform: `translateY(${scrollY * -0.1}px)`,
        }}
      />
      
      <div className="container mx-auto px-6">
        <AnimatedSection>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Get In Touch</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Ready to start your fitness journey? Let's discuss your goals and create a plan that works for you.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <AnimatedSection>
            <div className="space-y-8">
              <h3 className="text-3xl font-bold text-gray-800 mb-6">Let's Connect</h3>
              
              <div className="flex items-center gap-4">
                <div className="bg-gradient-to-r from-teal-500 to-teal-600 w-12 h-12 rounded-full flex items-center justify-center">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-gray-600">Phone</p>
                  <p className="text-lg font-semibold text-gray-800">+91 9876543210</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 w-12 h-12 rounded-full flex items-center justify-center">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-gray-600">Email</p>
                  <p className="text-lg font-semibold text-gray-800">sainithin999@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-gradient-to-r from-rose-500 to-rose-600 w-12 h-12 rounded-full flex items-center justify-center">
                  <Instagram className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-gray-600">Instagram</p>
                  <p className="text-lg font-semibold text-gray-800">@sainithin.999</p>
                </div>
              </div>

              <div className="bg-gradient-to-r from-teal-500 to-emerald-500 p-6 rounded-2xl text-white">
                <h4 className="text-xl font-bold mb-2">Free Consultation</h4>
                <p className="mb-4">Book your first session today and get a free fitness assessment worth ₹2,000!</p>
                <button className="bg-white text-teal-600 px-6 py-2 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300">
                  Book Now
                </button>
              </div>
              
              {/* Training Environment Image */}
              <div className="relative rounded-2xl overflow-hidden">
                <img 
                  src="https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&dpr=2"
                  alt="Training Environment"
                  className="w-full h-48 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <h4 className="font-bold">Professional Training Environment</h4>
                  <p className="text-sm opacity-90">Fully equipped gym facility</p>
                </div>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection>
            <form className="bg-white p-8 rounded-2xl shadow-xl">
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-gray-700 text-sm font-semibold mb-2">First Name</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all duration-300"
                    placeholder="Enter your first name"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 text-sm font-semibold mb-2">Last Name</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all duration-300"
                    placeholder="Enter your last name"
                  />
                </div>
              </div>
              
              <div className="mb-6">
                <label className="block text-gray-700 text-sm font-semibold mb-2">Email</label>
                <input 
                  type="email" 
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all duration-300"
                  placeholder="Enter your email"
                />
              </div>

              <div className="mb-6">
                <label className="block text-gray-700 text-sm font-semibold mb-2">Phone</label>
                <input 
                  type="tel" 
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all duration-300"
                  placeholder="Enter your phone number"
                />
              </div>

              <div className="mb-6">
                <label className="block text-gray-700 text-sm font-semibold mb-2">Fitness Goals</label>
                <textarea 
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all duration-300 resize-none"
                  placeholder="Tell me about your fitness goals and current fitness level"
                />
              </div>

              <button 
                type="submit"
                className="w-full bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 text-white py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
              >
                Send Message
              </button>
            </form>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white py-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-teal-400 to-emerald-400 bg-clip-text text-transparent">
              SAINITHIN
            </h3>
            <p className="text-slate-400 leading-relaxed mb-4">
              Your trusted fitness partner, committed to helping you achieve lasting health and wellness results.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="bg-gradient-to-r from-rose-500 to-rose-600 w-10 h-10 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="bg-gradient-to-r from-teal-500 to-teal-600 w-10 h-10 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['About', 'Services', 'Process', 'Testimonials', 'Contact'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase()}`} className="text-slate-400 hover:text-teal-400 transition-colors duration-300">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              {['Personal Training', 'Group Training', 'Online Coaching', 'Nutrition Guidance'].map((item) => (
                <li key={item}>
                  <span className="text-slate-400">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-8 mt-8 text-center">
          <p className="text-slate-400">
            © 2025 Sainithin Fitness. All rights reserved. | Designed for excellence in fitness training.
          </p>
        </div>
      </div>
    </footer>
  );
};

function App() {
  useEffect(() => {
    // Smooth scrolling for anchor links
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href')?.substring(1);
        const targetElement = document.getElementById(targetId || '');
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });

    // Update page title
    document.title = "Sainithin - Professional Fitness Trainer";
  }, []);

  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <About />
      <Services />
      <Process />
      <Testimonials />
      <Certificates />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;