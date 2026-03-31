/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Waves, 
  Truck, 
  Clock, 
  ShieldCheck, 
  MapPin, 
  Phone, 
  Mail, 
  Facebook, 
  Instagram, 
  Star,
  CheckCircle2,
  Menu,
  X,
  ArrowRight
} from "lucide-react";
import { useState, useEffect } from "react";

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const services = [
    {
      title: "Wash & Fold",
      description: "Expert cleaning, perfectly folded and ready to wear. We treat every garment with the utmost care.",
      icon: <Waves className="w-8 h-8 text-primary" />,
      price: "Starting at $1.50/lb"
    },
    {
      title: "Dry Cleaning",
      description: "Gentle care for your most delicate and formal garments. Specialized treatment for all fabrics.",
      icon: <CheckCircle2 className="w-8 h-8 text-primary" />,
      price: "Per item pricing"
    },
    {
      title: "Pick-up & Delivery",
      description: "We come to you. Save time and stay comfortable at home while we handle the heavy lifting.",
      icon: <Truck className="w-8 h-8 text-primary" />,
      price: "Free over $30"
    }
  ];

  const features = [
    {
      title: "Eco-Friendly",
      description: "We use biodegradable detergents that are tough on stains but gentle on the planet.",
      icon: <ShieldCheck className="w-6 h-6" />
    },
    {
      title: "Fast Turnaround",
      description: "24-hour standard turnaround. Express 4-hour service available for emergencies.",
      icon: <Clock className="w-6 h-6" />
    },
    {
      title: "Expert Care",
      description: "Our staff is trained in fabric science to ensure your clothes last longer.",
      icon: <Star className="w-6 h-6" />
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Busy Professional",
      content: "RMs' Laundry Hub has been a lifesaver! Their pick-up service is always on time, and my clothes come back smelling amazing.",
      rating: 5
    },
    {
      name: "Michael Chen",
      role: "Local Resident",
      content: "The best wash and fold service in town. They actually follow my specific instructions for delicate items.",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 overflow-x-hidden">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? "bg-white/80 backdrop-blur-md shadow-sm py-4" : "bg-transparent py-8"}`}>
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            {/* Logo removed */}
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-10">
            <a href="#services" className={`text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors ${scrolled ? "text-slate-600" : "text-white"}`}>Services</a>
            <a href="#about" className={`text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors ${scrolled ? "text-slate-600" : "text-white"}`}>About</a>
            <a href="#testimonials" className={`text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors ${scrolled ? "text-slate-600" : "text-white"}`}>Reviews</a>
            <button className={`px-8 py-3 rounded-full font-bold text-sm uppercase tracking-widest transition-all shadow-xl ${scrolled ? "bg-primary text-white shadow-primary/20 hover:bg-primary-dark" : "bg-white text-primary shadow-white/10 hover:bg-slate-50"}`}>
              Book Now
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className={scrolled ? "text-slate-900" : "text-white"} /> : <Menu className={scrolled ? "text-slate-900" : "text-white"} />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-white absolute top-full left-0 w-full shadow-2xl p-8 space-y-6"
          >
            <a href="#services" className="block text-lg font-bold text-slate-900" onClick={() => setIsMenuOpen(false)}>Services</a>
            <a href="#about" className="block text-lg font-bold text-slate-900" onClick={() => setIsMenuOpen(false)}>About</a>
            <a href="#testimonials" className="block text-lg font-bold text-slate-900" onClick={() => setIsMenuOpen(false)}>Reviews</a>
            <button className="w-full bg-primary text-white py-4 rounded-2xl font-bold uppercase tracking-widest">Book Now</button>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden bg-primary pt-32 pb-40">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 relative z-40 text-white w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              <div className="inline-flex items-center space-x-3 bg-white/10 backdrop-blur-xl px-5 py-2.5 rounded-full mb-8 border border-white/20">
                <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
                <span className="text-xs font-black uppercase tracking-[0.2em]">Premium Laundry Experience</span>
              </div>
              
              <h1 className="text-7xl md:text-9xl font-display font-black leading-[0.85] mb-8 tracking-tighter">
                RMs'<br />
                <span className="text-5xl md:text-7xl opacity-90 block mt-2">Laundry Hub</span>
              </h1>
              
              <p className="text-xl md:text-2xl font-medium mb-12 opacity-80 leading-relaxed max-w-xl">
                Your Laundry, Our Expertise. We redefine fabric care with precision, speed, and a touch of luxury.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9, x: 30 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
              className="hidden lg:block relative max-w-lg ml-auto"
            >
              <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl border-4 border-white/10">
                <img 
                  src="https://images.unsplash.com/photo-1545173168-9f1947eebb7f?auto=format&fit=crop&q=80&w=1000" 
                  alt="Premium Laundry Service" 
                  className="w-full h-[450px] object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-3xl" />
              <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-white/5 rounded-full blur-3xl" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Bar (Refined) */}
      <div className="bg-white py-16 relative z-30 -mt-20 mx-6 sm:mx-12 lg:mx-24 rounded-[3rem] shadow-2xl border border-slate-100">
        <div className="max-w-7xl mx-auto px-10 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          <div>
            <p className="text-5xl font-display font-black text-primary mb-2 tracking-tighter">5k+</p>
            <p className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Happy Clients</p>
          </div>
          <div>
            <p className="text-5xl font-display font-black text-primary mb-2 tracking-tighter">12k+</p>
            <p className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Loads Washed</p>
          </div>
          <div>
            <p className="text-5xl font-display font-black text-primary mb-2 tracking-tighter">24h</p>
            <p className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Avg. Turnaround</p>
          </div>
          <div>
            <p className="text-5xl font-display font-black text-primary mb-2 tracking-tighter">4.9</p>
            <p className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Google Rating</p>
          </div>
        </div>
      </div>

      {/* Services Section (Cleaner) */}
      <section id="services" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="max-w-3xl mb-24">
            <h2 className="text-xs font-black text-primary uppercase tracking-[0.4em] mb-6">Our Services</h2>
            <p className="text-5xl md:text-6xl font-display font-black text-slate-900 tracking-tight leading-tight">
              Meticulous Care for Every Thread.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {services.map((service, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -15 }}
                className="bg-white p-12 rounded-[3rem] border border-slate-100 hover:shadow-2xl hover:shadow-primary/5 transition-all group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700" />
                <div className="bg-slate-50 w-24 h-24 rounded-3xl flex items-center justify-center mb-10 transition-colors duration-300">
                  {service.icon}
                </div>
                <h3 className="text-3xl font-display font-black mb-6">{service.title}</h3>
                <p className="text-slate-500 mb-10 leading-relaxed text-lg">{service.description}</p>
                <p className="text-primary font-black text-xl tracking-tight">{service.price}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section (Premium) */}
      <section id="about" className="py-32 bg-slate-50 overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 relative z-10">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            <div className="order-2 lg:order-1">
              <div className="relative">
                <div className="aspect-[4/5] rounded-[4rem] overflow-hidden shadow-3xl">
                  <img 
                    src="https://picsum.photos/seed/fabrics-luxury/800/1000" 
                    className="w-full h-full object-cover"
                    alt="Premium Fabrics"
                    referrerPolicy="no-referrer"
                  />
                </div>
                {/* Floating Detail */}
                <motion.div 
                  animate={{ y: [0, 20, 0] }}
                  transition={{ duration: 5, repeat: Infinity }}
                  className="absolute -top-12 -right-12 bg-white p-10 rounded-[3rem] shadow-2xl border border-slate-100"
                >
                  <p className="text-6xl font-display font-black text-primary mb-2">100%</p>
                  <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">Satisfaction<br />Guaranteed</p>
                </motion.div>
              </div>
            </div>
            
            <div className="order-1 lg:order-2">
              <h2 className="text-xs font-black text-primary uppercase tracking-[0.4em] mb-8">The Hub Standard</h2>
              <h3 className="text-5xl md:text-6xl font-display font-black leading-tight mb-10 tracking-tight text-slate-900">
                We Don't Just Wash,<br />We Restore.
              </h3>
              <p className="text-xl text-slate-500 mb-16 leading-relaxed">
                At RMs' Laundry Hub, we treat your clothes like our own. Our advanced cleaning processes ensure your garments stay vibrant, soft, and long-lasting.
              </p>
              
              <div className="grid gap-12">
                {features.map((feature, idx) => (
                  <div key={idx} className="flex items-start space-x-8 group">
                    <div className="bg-white p-5 rounded-2xl text-primary shadow-lg shadow-slate-200 transition-colors">
                      {feature.icon}
                    </div>
                    <div>
                      <h4 className="text-2xl font-black mb-3 text-slate-900">{feature.title}</h4>
                      <p className="text-slate-500 text-lg leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section (Minimalist) */}
      <section id="testimonials" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="mb-24">
            <div className="max-w-2xl">
              <h2 className="text-xs font-black text-primary uppercase tracking-[0.4em] mb-6">Testimonials</h2>
              <p className="text-5xl md:text-6xl font-display font-black text-slate-900 tracking-tight leading-tight">
                Trusted by the Community.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-16">
            {testimonials.map((t, idx) => (
              <div key={idx} className="bg-white p-16 rounded-[4rem] border border-slate-100 shadow-sm hover:shadow-xl transition-shadow duration-500">
                <div className="flex space-x-1.5 mb-10">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-3xl font-medium text-slate-800 italic mb-12 leading-relaxed tracking-tight">
                  "{t.content}"
                </p>
                <div className="flex items-center space-x-6">
                  <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center font-display font-black text-primary text-xl">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-black text-xl text-slate-900">{t.name}</p>
                    <p className="text-slate-400 font-bold text-xs uppercase tracking-[0.2em]">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section (High Impact) */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto bg-slate-900 rounded-[5rem] p-16 md:p-32 text-center text-white relative overflow-hidden shadow-3xl">
          <div className="absolute inset-0 bg-primary/10 opacity-50" />
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5" />
          
          <div className="relative z-10">
            <h2 className="text-5xl md:text-8xl font-display font-black mb-10 tracking-tighter leading-none">
              Experience the<br />Hub Difference.
            </h2>
            <p className="text-xl md:text-2xl mb-16 opacity-70 max-w-2xl mx-auto font-medium leading-relaxed">
              Join thousands of happy customers who trust RMs' Laundry Hub for their daily needs.
            </p>
            <div className="flex flex-col sm:flex-row justify-center space-y-6 sm:space-y-0 sm:space-x-10">
              <button className="bg-primary text-white px-16 py-7 rounded-full font-black text-xl shadow-2xl shadow-primary/40 hover:scale-105 transition-transform">
                Get Started Now
              </button>
              <button className="bg-white/5 border border-white/20 text-white px-16 py-7 rounded-full font-black text-xl backdrop-blur-md hover:bg-white/10 transition-all">
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer (Minimalist) */}
      <footer className="bg-white pt-32 pb-16 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid md:grid-cols-4 gap-20 mb-32">
            <div className="col-span-2">
              <div className="flex items-center space-x-3 mb-10">
                <div className="bg-primary p-2 rounded-xl">
                  <Waves className="w-6 h-6 text-white" />
                </div>
                <span className="text-3xl font-display font-black tracking-tighter text-primary">
                  RMs'
                </span>
              </div>
              <p className="text-slate-400 text-xl max-w-sm mb-12 leading-relaxed">
                The most trusted laundry service in the neighborhood. We combine traditional care with modern convenience.
              </p>
              <div className="flex space-x-8">
                <a href="#" className="text-slate-300 hover:text-primary transition-colors">
                  <Facebook className="w-8 h-8" />
                </a>
                <a href="#" className="text-slate-300 hover:text-primary transition-colors">
                  <Instagram className="w-8 h-8" />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-black uppercase tracking-[0.3em] text-slate-900 mb-10 text-xs">Contact</h4>
              <ul className="space-y-8">
                <li className="flex items-start space-x-5">
                  <MapPin className="w-6 h-6 text-primary shrink-0" />
                  <span className="text-slate-500 text-lg">123 Laundry Lane, Clean City, CC 54321</span>
                </li>
                <li className="flex items-center space-x-5">
                  <Phone className="w-6 h-6 text-primary shrink-0" />
                  <span className="text-slate-500 text-lg">(555) 123-4567</span>
                </li>
                <li className="flex items-center space-x-5">
                  <Mail className="w-6 h-6 text-primary shrink-0" />
                  <span className="text-slate-500 text-lg">hello@rmslaundry.com</span>
                </li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-black uppercase tracking-[0.3em] text-slate-900 mb-10 text-xs">Hours</h4>
              <ul className="space-y-6 text-slate-500 text-lg">
                <li className="flex justify-between">
                  <span>Mon - Fri</span>
                  <span className="font-black text-slate-900">7am - 9pm</span>
                </li>
                <li className="flex justify-between">
                  <span>Saturday</span>
                  <span className="font-black text-slate-900">8am - 8pm</span>
                </li>
                <li className="flex justify-between">
                  <span>Sunday</span>
                  <span className="font-black text-slate-900">9am - 6pm</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="pt-16 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
            <p className="text-slate-400 font-bold text-sm uppercase tracking-widest">
              &copy; {new Date().getFullYear()} RMs' Laundry Hub.
            </p>
            <div className="flex space-x-10 text-xs font-black text-slate-300 uppercase tracking-[0.3em]">
              <a href="#" className="hover:text-primary transition-colors">Privacy</a>
              <a href="#" className="hover:text-primary transition-colors">Terms</a>
              <a href="#" className="hover:text-primary transition-colors">Sitemap</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
