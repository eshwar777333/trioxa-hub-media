import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useInView, animate, useMotionValue } from 'motion/react';
import { ArrowRight, TrendingUp, Users, Target, Zap, ChevronRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const StatCard = ({ stat, index }: { stat: any, index: number, key?: any }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const count = useMotionValue(0);
  const [displayValue, setDisplayValue] = useState('0');

  useEffect(() => {
    const unsubscribe = count.on('change', (latest) => {
      const val = Math.round(latest);
      let formatted = val.toString();
      if (stat.value.includes('M+')) formatted = `${(val / 10).toFixed(1)}M+`;
      else if (stat.value.includes('%')) formatted = `${val}%`;
      else if (stat.value.includes('k+')) formatted = `${val}k+`;
      setDisplayValue(formatted);
    });
    return () => unsubscribe();
  }, [count, stat.value]);

  useEffect(() => {
    if (isInView) {
      let targetValue = parseFloat(stat.value.replace(/[^0-9.]/g, ''));
      if (stat.value.includes('M+')) targetValue = targetValue * 10;
      
      animate(count, targetValue, {
        duration: 2,
        delay: index * 0.1,
        ease: "easeOut"
      });
    }
  }, [isInView, stat.value, count, index]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1 }}
      className="text-center"
    >
      <div className="inline-flex p-3 glass rounded-2xl mb-4 text-primary">
        <stat.icon size={24} />
      </div>
      <motion.h3 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold mb-1">
        {displayValue}
      </motion.h3>
      <p className="text-[10px] sm:text-sm text-white/40 font-medium uppercase tracking-widest">{stat.label}</p>
    </motion.div>
  );
};

const stats = [
  { label: 'Followers Grown', value: '2.5M+', icon: Users },
  { label: 'Engagement Rate', value: '18%', icon: TrendingUp },
  { label: 'Content Created', value: '15k+', icon: Target },
  { label: 'Client Satisfaction', value: '99%', icon: Star },
];

const services = [
  {
    title: 'Social Management',
    desc: 'Full-service management for Instagram and Facebook to build a loyal community.',
    icon: Users,
    color: 'from-emerald-500 to-teal-500'
  },
  {
    title: 'Video Editing',
    desc: 'Professional high-end reels and TikToks that capture attention and drive results.',
    icon: Zap,
    color: 'from-rose-500 to-pink-500'
  },
  {
    title: 'Growth Strategy',
    desc: 'Data-driven organic growth strategies to turn followers into loyal customers.',
    icon: TrendingUp,
    color: 'from-amber-500 to-orange-500'
  }
];

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <div className="overflow-hidden" ref={containerRef}>
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-primary z-[60] origin-left"
        style={{ scaleX: scrollYProgress }}
      />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 sm:pt-0">
        <motion.div style={{ opacity }} className="absolute inset-0 overflow-hidden -z-10">
          <motion.div 
            style={{ y: y1 }}
            className="absolute top-1/4 -left-20 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] animate-pulse" 
          />
          <motion.div 
            style={{ y: y2 }}
            className="absolute bottom-1/4 -right-20 w-[600px] h-[600px] bg-secondary/20 rounded-full blur-[120px] animate-pulse delay-700" 
          />
          <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]" />
        </motion.div>

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full text-[10px] sm:text-xs font-bold text-accent mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
              </span>
              NOW ACCEPTING NEW CLIENTS
            </div>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-display font-extrabold leading-[1.1] mb-6 tracking-tight">
              Scale Your Brand with <span className="text-gradient">Trioxa Hub</span> Media
            </h1>
            <p className="text-base sm:text-lg text-white/60 mb-10 max-w-lg mx-auto lg:mx-0 leading-relaxed">
              We manage your social media, create engaging content, and turn followers into customers. Experience premium digital growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link to="/contact" className="bg-primary hover:bg-primary/80 px-8 py-4 rounded-2xl font-bold text-base sm:text-lg flex items-center justify-center gap-2 transition-all hover:scale-105 shadow-xl shadow-primary/20">
                Get Started <ArrowRight size={20} />
              </Link>
              <Link to="/services" className="glass hover:bg-white/10 px-8 py-4 rounded-2xl font-bold text-base sm:text-lg flex items-center justify-center gap-2 transition-all">
                Our Services
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 glass p-3 sm:p-4 rounded-[32px] sm:rounded-[40px] rotate-0 lg:rotate-3 hover:rotate-0 transition-transform duration-700">
              <img 
                src="https://picsum.photos/seed/agency/800/1000" 
                alt="Agency Work" 
                className="rounded-[24px] sm:rounded-[32px] w-full h-auto shadow-2xl"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <div className="absolute -bottom-6 -left-6 glass p-6 rounded-3xl animate-float">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center text-green-500">
                    <TrendingUp size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-white/50 font-bold uppercase tracking-wider">Growth</p>
                    <p className="text-xl font-display font-bold">+124%</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-br from-primary/30 to-secondary/30 blur-[100px] -z-10" />
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2"
        >
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/20">Scroll</span>
          <div className="w-5 h-9 border-2 border-white/10 rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-primary rounded-full animate-scroll-indicator" />
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-dark-lighter">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            {stats.map((stat, i) => (
              <StatCard key={i} stat={stat} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 sm:py-32 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12 sm:mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold mb-6">Our Core Expertise</h2>
            <p className="text-sm sm:text-base text-white/50 max-w-2xl mx-auto">
              We provide end-to-end digital solutions designed to scale your business in the modern social landscape.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="glass p-10 rounded-[32px] group relative overflow-hidden"
              >
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 blur-3xl transition-opacity`} />
                <motion.div 
                  whileHover={{ scale: 1.1, rotate: [0, -10, 10, 0] }}
                  transition={{ type: "spring", stiffness: 400 }}
                  className={`w-14 h-14 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center mb-8 shadow-lg relative group/icon`}
                >
                  <div className="absolute inset-0 bg-white/20 rounded-2xl opacity-0 group-hover/icon:opacity-100 transition-opacity animate-pulse" />
                  <service.icon size={28} className="text-white relative z-10" />
                </motion.div>
                <h3 className="text-2xl font-display font-bold mb-4">{service.title}</h3>
                <p className="text-white/50 leading-relaxed mb-8">{service.desc}</p>
                <Link to="/services" className="inline-flex items-center gap-2 text-primary font-bold group-hover:gap-4 transition-all">
                  Learn More <ChevronRight size={20} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="glass-dark p-8 sm:p-12 md:p-20 rounded-[2.5rem] md:rounded-[48px] relative overflow-hidden text-center">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary/10 to-secondary/10 -z-10" />
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-display font-extrabold mb-6 sm:mb-8 max-w-3xl mx-auto">
              Ready to Scale Your Digital Presence?
            </h2>
            <p className="text-base sm:text-xl text-white/60 mb-8 sm:mb-12 max-w-xl mx-auto">
              Join 20+ brands that have transformed their social media with Trioxa Hub Media.
            </p>
            <Link to="/contact" className="inline-block bg-white text-dark hover:bg-white/90 px-8 py-4 sm:px-10 sm:py-5 rounded-2xl font-bold text-lg sm:text-xl transition-all hover:scale-105">
              Book Your Free Consultation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
