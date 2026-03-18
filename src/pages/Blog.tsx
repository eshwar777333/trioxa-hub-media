import React from 'react';
import { motion } from 'motion/react';
import { Calendar, User, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const posts = [
  {
    title: 'How to Master the Instagram Algorithm in 2026',
    excerpt: 'Discover the latest shifts in the IG algorithm and how to stay ahead of the curve.',
    author: 'Sarah Chen',
    date: 'March 10, 2026',
    category: 'Strategy',
    image: 'https://picsum.photos/seed/blog1/800/500'
  },
  {
    title: '5 Secrets to Viral Reels That Convert',
    excerpt: 'Going viral is great, but converting those views into customers is better. Here is how.',
    author: 'Alex Rivera',
    date: 'March 05, 2026',
    category: 'Content',
    image: 'https://picsum.photos/seed/blog2/800/500'
  },
  {
    title: 'Why Your Business Needs a Professional Website',
    excerpt: 'Social media is rented land. Your website is your digital home. Don\'t neglect it.',
    author: 'David Kim',
    date: 'Feb 28, 2026',
    category: 'Web Dev',
    image: 'https://picsum.photos/seed/blog3/800/500'
  }
];

export default function Blog() {
  return (
    <div className="pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-7xl font-display font-extrabold mb-8">
            Digital <span className="text-gradient">Insights</span>
          </h1>
          <p className="text-xl text-white/50 max-w-2xl mx-auto">
            Stay updated with the latest trends, strategies, and tips in the digital marketing world.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, i) => (
            <motion.article
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-[32px] overflow-hidden group cursor-pointer flex flex-col"
            >
              <div className="aspect-video overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-6 sm:p-8 flex flex-col flex-1">
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-[10px] font-bold text-primary uppercase tracking-widest bg-primary/10 px-3 py-1 rounded-full">
                    {post.category}
                  </span>
                  <div className="flex items-center gap-2 text-[10px] text-white/30 font-bold uppercase tracking-widest">
                    <Calendar size={12} /> {post.date}
                  </div>
                </div>
                <h3 className="text-xl font-display font-bold mb-4 group-hover:text-primary transition-colors leading-tight">
                  {post.title}
                </h3>
                <p className="text-sm text-white/50 leading-relaxed mb-8 line-clamp-3">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between pt-6 border-t border-white/5 mt-auto">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-white/10" />
                    <span className="text-xs font-medium text-white/70">{post.author}</span>
                  </div>
                  <ArrowRight size={18} className="text-primary group-hover:translate-x-2 transition-transform" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-20 text-center">
          <button className="glass px-8 py-4 rounded-xl font-bold hover:bg-white/10 transition-all">
            Load More Articles
          </button>
        </div>
      </div>
    </div>
  );
}
