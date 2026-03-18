import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, TrendingUp, Users, Play, X } from 'lucide-react';

const cases = [
  {
    title: 'E-commerce Brand Growth',
    category: 'Instagram Management',
    stats: { followers: '+45k', engagement: '12.4%', sales: '+210%' },
    image: 'https://picsum.photos/seed/case1/800/600',
    color: 'from-emerald-500 to-teal-500'
  },
  {
    title: 'Tech Startup Launch',
    category: 'Full Strategy & Content',
    stats: { followers: '+12k', engagement: '8.2%', reach: '1.2M' },
    image: 'https://picsum.photos/seed/case2/800/600',
    color: 'from-sky-500 to-blue-500'
  },
  {
    title: 'Luxury Real Estate',
    category: 'Reels & Video Production',
    stats: { views: '5.4M', leads: '450+', conversion: '4.5%' },
    image: 'https://picsum.photos/seed/case3/800/600',
    color: 'from-amber-500 to-orange-500'
  }
];

const reels = [
  { id: 1, video: 'https://assets.mixkit.co/videos/preview/mixkit-girl-in-neon-light-dancing-40158-large.mp4', thumb: 'https://picsum.photos/seed/reel-1/400/700' },
  { id: 2, video: 'https://assets.mixkit.co/videos/preview/mixkit-fashion-model-posing-in-neon-lights-40156-large.mp4', thumb: 'https://picsum.photos/seed/reel-2/400/700' },
  { id: 3, video: 'https://assets.mixkit.co/videos/preview/mixkit-man-dancing-under-neon-lights-40157-large.mp4', thumb: 'https://picsum.photos/seed/reel-3/400/700' },
  { id: 4, video: 'https://assets.mixkit.co/videos/preview/mixkit-woman-posing-in-a-neon-lit-room-40155-large.mp4', thumb: 'https://picsum.photos/seed/reel-4/400/700' },
];

export default function Portfolio() {
  const [selectedReel, setSelectedReel] = useState<typeof reels[0] | null>(null);

  return (
    <div className="pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-7xl font-display font-extrabold mb-8">
            Our <span className="text-gradient">Results</span>
          </h1>
          <p className="text-xl text-white/50 max-w-2xl mx-auto">
            We don't just create content; we drive measurable business outcomes. Explore our recent success stories.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-10">
          {cases.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1 }}
              className="group glass rounded-[2.5rem] overflow-hidden hover:border-primary/30 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
                <div className="absolute bottom-6 left-6 right-6 transform group-hover:-translate-y-2 transition-transform duration-500">
                  <p className="text-[10px] font-bold text-primary uppercase tracking-widest mb-1">{item.category}</p>
                  <h3 className="text-xl font-display font-bold">{item.title}</h3>
                </div>
              </div>
              <div className="p-6 sm:p-8">
                <div className="grid grid-cols-3 gap-4 mb-8">
                  {Object.entries(item.stats).map(([key, value], idx) => (
                    <div key={idx} className="group/stat">
                      <p className="text-[9px] font-bold text-white/30 uppercase tracking-tighter mb-1 group-hover/stat:text-white/50 transition-colors">{key}</p>
                      <p className="text-base sm:text-lg font-display font-bold text-primary group-hover/stat:scale-110 transition-transform origin-left">{value}</p>
                    </div>
                  ))}
                </div>
                <button className="w-full glass py-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 hover:bg-primary hover:text-white transition-all group/btn">
                  View Case Study <ExternalLink size={14} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-32 text-center">
          <h2 className="text-3xl font-display font-bold mb-12">Reels Showcase</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {reels.map((reel) => (
              <motion.div 
                key={reel.id} 
                whileHover={{ scale: 1.02 }}
                onClick={() => setSelectedReel(reel)}
                className="aspect-[9/16] glass rounded-3xl relative overflow-hidden group cursor-pointer"
              >
                <img 
                  src={reel.thumb} 
                  alt={`Reel ${reel.id}`} 
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-xl">
                    <Play size={24} fill="white" className="ml-1" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {selectedReel && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-2xl"
          >
            <div className="absolute inset-0" onClick={() => setSelectedReel(null)} />
            
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 40 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 40 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-[400px] aspect-[9/16] bg-black rounded-[2.5rem] overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.8)] border border-white/10"
            >
              <button 
                onClick={() => setSelectedReel(null)}
                className="absolute top-6 right-6 z-30 w-10 h-10 glass rounded-full flex items-center justify-center text-white hover:bg-white/10 transition-all shadow-lg"
              >
                <X size={20} />
              </button>
              
              <div className="w-full h-full relative group/video">
                <video 
                  autoPlay 
                  loop 
                  controls 
                  playsInline
                  className="w-full h-full object-cover"
                  src={selectedReel.video}
                />
                {/* Custom Overlay for premium feel */}
                <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
