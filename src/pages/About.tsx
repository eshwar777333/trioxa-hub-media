import React from 'react';
import { motion } from 'motion/react';
import { Target, Heart, Shield, Users } from 'lucide-react';

export default function About() {
  return (
    <div className="pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-center lg:text-left"
          >
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-display font-extrabold mb-8">
              Our <span className="text-gradient">Vision</span>
            </h1>
            <p className="text-lg sm:text-xl text-white/50 mb-8 leading-relaxed">
              Trioxa Hub Media was born from a simple idea: that every business, regardless of size, deserves a premium digital presence that actually converts.
            </p>
            <p className="text-base sm:text-lg text-white/40 leading-relaxed mb-10">
              We combine creative storytelling with data-driven strategy to help brands navigate the ever-changing social landscape. Our mission is to turn your digital platforms into your most powerful growth engines.
            </p>
            <div className="grid grid-cols-2 gap-4 sm:gap-8 justify-center lg:justify-start">
              <div>
                <h4 className="text-2xl sm:text-3xl font-display font-bold text-primary mb-2">5+</h4>
                <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Years Experience</p>
              </div>
              <div>
                <h4 className="text-2xl sm:text-3xl font-display font-bold text-primary mb-2">150+</h4>
                <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Brands Scaled</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative group"
          >
            <div className="glass p-3 sm:p-4 rounded-[32px] sm:rounded-[48px] overflow-hidden">
              <motion.img 
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 1.5 }}
                src="https://picsum.photos/seed/team/800/800" 
                alt="Our Team" 
                className="rounded-[24px] sm:rounded-[40px] w-full shadow-2xl object-cover"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-primary/20 rounded-full blur-[100px] -z-10 animate-pulse" />
            <div className="absolute -top-10 -left-10 w-64 h-64 bg-secondary/10 rounded-full blur-[100px] -z-10 animate-pulse delay-700" />
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-32">
          {[
            { title: 'Innovation', icon: Target, desc: 'Always staying ahead of platform algorithms.' },
            { title: 'Integrity', icon: Shield, desc: 'Transparent reporting and honest strategies.' },
            { title: 'Passion', icon: Heart, desc: 'We care about your growth as much as you do.' },
            { title: 'Community', icon: Users, desc: 'Building real connections, not just followers.' },
          ].map((val, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1 }}
              className="glass p-8 rounded-[2rem] text-center hover:border-primary/30 transition-colors group"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mx-auto mb-6 group-hover:scale-110 transition-transform">
                <val.icon size={24} />
              </div>
              <h3 className="text-xl font-display font-bold mb-3">{val.title}</h3>
              <p className="text-sm text-white/50 leading-relaxed">{val.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-display font-bold mb-16"
          >
            Why Choose Us?
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: 'Premium Quality', desc: "We don't settle for \"good enough\". Every post and reel is a masterpiece." },
              { title: 'Data-Driven', desc: "Our decisions are backed by analytics, not just intuition." },
              { title: 'Client-First', desc: "Your success is our only metric. We work as an extension of your team." }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="space-y-4"
              >
                <h4 className="text-xl font-bold text-primary">{item.title}</h4>
                <p className="text-white/50 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
