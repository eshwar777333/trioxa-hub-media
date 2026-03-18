import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Video, MessageCircle, BarChart3, Globe, Layout, Settings, CheckCircle2, Zap } from 'lucide-react';

const services = [
  {
    title: 'Instagram Growth Management',
    icon: Instagram,
    desc: 'Organic follower growth, engagement boosting, and profile optimization.',
    benefits: ['Targeted audience reach', 'Increased brand authority', 'Higher engagement rates'],
    features: ['Hashtag strategy', 'Daily engagement', 'Competitor analysis'],
    color: 'from-emerald-500 to-teal-500'
  },
  {
    title: 'Facebook Page Management',
    icon: Facebook,
    desc: 'Complete page handling, community building, and ad management.',
    benefits: ['Consistent presence', 'Community loyalty', 'Lead generation'],
    features: ['Post scheduling', 'Comment moderation', 'Group management'],
    color: 'from-sky-500 to-blue-500'
  },
  {
    title: 'Content Creation',
    icon: Layout,
    desc: 'Professional high-quality posts, and engaging stories for all platforms.',
    benefits: ['Premium brand image', 'Higher conversion', 'Consistent aesthetic'],
    features: ['Graphic design', 'Copywriting', 'Brand storytelling'],
    color: 'from-amber-500 to-orange-500'
  },
  {
    title: 'Video Editing',
    icon: Video,
    desc: 'Professional Reels, TikToks, and long-form video content that captures attention.',
    benefits: ['Viral potential', 'High retention rates', 'Professional storytelling'],
    features: ['Color grading', 'Sound design', 'Motion graphics'],
    color: 'from-rose-500 to-pink-500'
  },
  {
    title: 'Web Development',
    icon: Globe,
    desc: 'Modern WordPress websites, landing pages, and full management.',
    benefits: ['Professional online home', 'SEO optimized', 'Mobile responsive'],
    features: ['Custom design', 'Speed optimization', 'Security updates'],
    color: 'from-primary to-secondary'
  }
];

export default function Services() {
  return (
    <div className="pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-24"
        >
          <h1 className="text-5xl md:text-7xl font-display font-extrabold mb-8">
            Premium <span className="text-gradient">Services</span>
          </h1>
          <p className="text-xl text-white/50 max-w-3xl mx-auto">
            We offer a comprehensive suite of digital services designed to elevate your brand and drive measurable growth.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-16 sm:gap-24 lg:gap-32">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className={`flex flex-col ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 lg:gap-20 items-center group`}
            >
              <div className="flex-1 w-full space-y-6 sm:space-y-8">
                <motion.div 
                  whileHover={{ scale: 1.15, rotate: [0, -5, 5, 0] }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className={`w-20 h-20 bg-gradient-to-br ${service.color} rounded-[1.5rem] flex items-center justify-center text-white shadow-2xl shadow-primary/20 transition-all duration-500 relative group/icon`}
                >
                  <div className="absolute inset-0 bg-white/20 rounded-[1.5rem] opacity-0 group-hover/icon:opacity-100 transition-opacity animate-pulse" />
                  <service.icon size={40} className="relative z-10" />
                </motion.div>
                
                <div className="space-y-4">
                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold tracking-tight group-hover:text-primary transition-colors duration-500">
                    {service.title}
                  </h2>
                  <p className="text-lg sm:text-xl text-white/50 leading-relaxed max-w-xl">
                    {service.desc}
                  </p>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-10">
                  <div className="space-y-4 sm:space-y-5">
                    <h4 className="font-bold text-[10px] sm:text-xs uppercase tracking-[0.2em] text-primary/60">Core Benefits</h4>
                    <ul className="space-y-3 sm:space-y-4">
                      {service.benefits.map((b, idx) => (
                        <motion.li 
                          key={idx} 
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.1 }}
                          className="flex items-center gap-3 text-white/70 text-xs sm:text-sm group/item"
                        >
                          <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center group-hover/item:bg-primary/20 transition-colors shrink-0">
                            <CheckCircle2 size={12} className="text-primary" />
                          </div>
                          <span className="flex-1">{b}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                  <div className="space-y-4 sm:space-y-5">
                    <h4 className="font-bold text-[10px] sm:text-xs uppercase tracking-[0.2em] text-primary/60">Key Features</h4>
                    <ul className="space-y-3 sm:space-y-4">
                      {service.features.map((f, idx) => (
                        <motion.li 
                          key={idx} 
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.1 }}
                          className="flex items-center gap-3 text-white/70 text-xs sm:text-sm group/item"
                        >
                          <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center group-hover/item:bg-primary/20 transition-colors shrink-0">
                            <CheckCircle2 size={12} className="text-primary" />
                          </div>
                          <span className="flex-1">{f}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </div>

                <Link to="/contact">
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full sm:w-auto bg-white text-dark px-10 py-5 rounded-2xl font-bold text-lg hover:bg-white/90 transition-all shadow-[0_10px_40px_rgba(255,255,255,0.1)]"
                  >
                    Enquire Now
                  </motion.button>
                </Link>
              </div>

              <div className="flex-1 w-full">
                <motion.div 
                  whileHover={{ y: -10 }}
                  className="glass p-4 sm:p-6 rounded-[3rem] relative group/img overflow-hidden shadow-2xl"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 opacity-0 group-hover/img:opacity-100 transition-opacity duration-700 -z-10" />
                  <div className="relative overflow-hidden rounded-[2rem]">
                    <img 
                      src={`https://picsum.photos/seed/service-${i}/1000/800`} 
                      alt={service.title} 
                      className="w-full h-full object-cover group-hover/img:scale-110 transition-transform duration-1000"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-dark/20 to-transparent opacity-60 group-hover/img:opacity-40 transition-opacity duration-700" />
                  </div>
                  
                  {/* Floating Badge */}
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    className="absolute -bottom-4 -right-4 glass p-6 rounded-3xl shadow-2xl backdrop-blur-2xl border-white/20 hidden sm:block"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center text-white`}>
                        <Zap size={24} />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Performance</p>
                        <p className="text-lg font-display font-bold">Optimized</p>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
