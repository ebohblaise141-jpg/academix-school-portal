/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, Award, BookOpen, Users, Compass, 
  ChevronLeft, ChevronRight, CheckCircle, ShieldCheck, Mail
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const SLIDES = [
  {
    image: '/src/assets/images/academic_excellence_1783174422904.jpg',
    title: 'Cultivating Leadership & Academic Excellence',
    description: 'Welcome to Academix. Where we combine advanced scientific labs with rigorous literary and creative exploration.'
  },
  {
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=1200',
    title: 'State-of-the-Art STEM Research Facilities',
    description: 'Empowering students with hands-on labs, robotics modules, and direct mentorship by leading university doctorates.'
  },
  {
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=1200',
    title: 'A Diverse, Vibrant Global Student Body',
    description: 'Nurturing community collaboration across 35+ national backgrounds with inclusive cultural exchange events.'
  }
];

const TESTIMONIALS = [
  {
    quote: "The personalized coaching and AP syllabus options allowed me to secure my research admission at Stanford. The STEM clubs here are unmatched.",
    author: "Alex Rivera",
    role: "Senior Student (Grade 12)",
    image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=150"
  },
  {
    quote: "We are extremely glad we chose Academix for our daughter. The portal is highly transparent, allowing us to track attendance and grades instantly.",
    author: "Carlos Rivera",
    role: "Parent of Grade 12 Student",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150"
  },
  {
    quote: "The collaborative environment, advanced teaching kits, and administrative freedom allow me to deploy interactive learning frameworks effectively.",
    author: "Prof. Marcus Vance",
    role: "Senior Mathematics Instructor",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150"
  }
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-slide transition
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev === SLIDES.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide(prev => (prev === SLIDES.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide(prev => (prev === 0 ? SLIDES.length - 1 : prev - 1));
  };

  return (
    <div className="bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 min-h-screen">
      {/* 1. Hero Slider Section */}
      <div className="relative h-[550px] overflow-hidden bg-zinc-900">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 flex items-center justify-center"
          >
            {/* Background Image Overlay */}
            <div 
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${SLIDES[currentSlide].image})` }}
            />
            <div className="absolute inset-0 bg-black/60 dark:bg-black/75" />
            
            {/* Slide Content */}
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 w-full">
              <div className="max-w-3xl mx-auto text-center">
                <motion.span
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="inline-block text-emerald-400 font-mono text-xs font-semibold uppercase tracking-widest mb-3"
                >
                  Academix International School
                </motion.span>
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-4xl md:text-5xl font-sans font-bold tracking-tight text-white mb-4 leading-tight"
                >
                  {SLIDES[currentSlide].title}
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-zinc-300 text-base md:text-lg mb-8 leading-relaxed"
                >
                  {SLIDES[currentSlide].description}
                </motion.p>
                
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="flex justify-center space-x-4"
                >
                  <motion.div
                    whileHover={{ scale: 1.04, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: "spring", stiffness: 400, damping: 15 }}
                  >
                    <Link
                      to="/admissions"
                      className="group bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white px-6 py-3 rounded-lg text-sm font-medium flex items-center space-x-2 shadow-lg shadow-emerald-950/40 hover:shadow-xl hover:shadow-emerald-500/30 transition-all duration-300"
                    >
                      <span>Enroll Now</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </motion.div>
                  <Link
                    to="/about"
                    className="border border-white/30 hover:border-white hover:bg-white/10 text-white px-6 py-3 rounded-lg text-sm font-medium transition-all"
                  >
                    Discover More
                  </Link>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Slide Controls */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-black/40 hover:bg-black/60 text-white rounded-full transition-colors z-20"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-black/40 hover:bg-black/60 text-white rounded-full transition-colors z-20"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Slide Dots Indicator */}
        <div className="absolute bottom-6 left-0 right-0 flex justify-center space-x-2 z-20">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`w-3 h-3 rounded-full transition-all ${
                i === currentSlide ? 'bg-emerald-500 w-6' : 'bg-white/40'
              }`}
            />
          ))}
        </div>
      </div>

      {/* 2. core values / stats bento */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-emerald-600 dark:text-emerald-400 font-mono text-xs uppercase tracking-widest font-semibold">Excellence in Action</span>
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white mt-2">Why Choose Academix School?</h2>
          <p className="text-zinc-500 dark:text-zinc-400 mt-4 text-base">
            Our curriculum and campus lifestyle are systematically structured to unlock deep curiosity, global ethics, and solid analytical foundations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 p-8 rounded-2xl shadow-sm transition-transform hover:-translate-y-1">
            <div className="bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 p-3 rounded-xl w-fit mb-6">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-xl text-zinc-900 dark:text-white mb-3">Top Academic Standing</h3>
            <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed">
              Consistently ranked as the region\'s top STEM academy, securing state and national Olympiad championships annually.
            </p>
          </div>

          <div className="bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 p-8 rounded-2xl shadow-sm transition-transform hover:-translate-y-1">
            <div className="bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 p-3 rounded-xl w-fit mb-6">
              <BookOpen className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-xl text-zinc-900 dark:text-white mb-3">Advanced AP Curriculum</h3>
            <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed">
              Our dynamic curriculum offers over 15 Advanced Placement courses, preparing students for Ivy-League level rigor.
            </p>
          </div>

          <div className="bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 p-8 rounded-2xl shadow-sm transition-transform hover:-translate-y-1">
            <div className="bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 p-3 rounded-xl w-fit mb-6">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-xl text-zinc-900 dark:text-white mb-3">Holistic Development</h3>
            <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed">
              Beyond books, we offer state-certified programs in orchestral performing arts, competitive varsity sports, and robotics.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Stat Banner */}
      <section className="bg-zinc-950 text-white py-16 border-y border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <span className="block text-4xl font-bold text-emerald-500 font-sans tracking-tight mb-2">99%</span>
            <span className="text-zinc-400 text-xs uppercase font-mono tracking-widest">College Placement</span>
          </div>
          <div>
            <span className="block text-4xl font-bold text-emerald-500 font-sans tracking-tight mb-2">1:8</span>
            <span className="text-zinc-400 text-xs uppercase font-mono tracking-widest">Teacher Ratio</span>
          </div>
          <div>
            <span className="block text-4xl font-bold text-emerald-500 font-sans tracking-tight mb-2">35+</span>
            <span className="text-zinc-400 text-xs uppercase font-mono tracking-widest">Nationalities</span>
          </div>
          <div>
            <span className="block text-4xl font-bold text-emerald-500 font-sans tracking-tight mb-2">100%</span>
            <span className="text-zinc-400 text-xs uppercase font-mono tracking-widest">Pass rate</span>
          </div>
        </div>
      </section>

      {/* 4. Testimonials section */}
      <section className="py-20 bg-zinc-50 dark:bg-zinc-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-emerald-600 dark:text-emerald-400 font-mono text-xs uppercase tracking-widest font-semibold">Testimonials</span>
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white mt-2">What Our Community Says</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, idx) => (
              <div key={idx} className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 p-8 rounded-2xl shadow-sm flex flex-col justify-between">
                <p className="text-zinc-600 dark:text-zinc-400 italic text-sm leading-relaxed mb-6">
                  "{t.quote}"
                </p>
                <div className="flex items-center space-x-4">
                  <img
                    src={t.image}
                    alt={t.author}
                    className="w-12 h-12 rounded-full object-cover border border-zinc-100 dark:border-zinc-800"
                  />
                  <div>
                    <h4 className="font-bold text-sm text-zinc-900 dark:text-white">{t.author}</h4>
                    <span className="text-zinc-400 text-xs">{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
