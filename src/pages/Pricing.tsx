import React from 'react';
import { motion } from 'motion/react';
import { Check, Zap, Crown, Rocket } from 'lucide-react';
import { Link } from 'react-router-dom';

const plans = [
  {
    name: 'Starter Plan',
    price: '₹7,999',
    icon: Rocket,
    desc: 'Perfect for small businesses starting their journey.',
    features: [
      '12 Professional Posts/Month',
      'Basic Engagement Management',
      'Hashtag Strategy',
      'Monthly Analytics Report',
      '1 Platform (IG or FB)',
      'Email Support'
    ],
    color: 'from-blue-500 to-cyan-500',
    popular: false
  },
  {
    name: 'Growth Plan',
    price: '₹12,999',
    icon: Zap,
    desc: 'Ideal for brands looking to scale aggressively.',
    features: [
      '20 Professional Posts/Month',
      '4 High-Quality Reels',
      'Active Engagement (1hr/day)',
      'Competitor Analysis',
      '2 Platforms (IG & FB)',
      'Priority Support',
      'Weekly Strategy Calls'
    ],
    color: 'from-primary to-secondary',
    popular: true
  },
  {
    name: 'Premium Plan',
    price: '₹29,999',
    icon: Crown,
    desc: 'Full-service digital dominance for established brands.',
    features: [
      'Daily Professional Posts',
      '8 Premium Reels/Month',
      'Full Community Management',
      'Influencer Outreach',
      'Website Management Included',
      'Video Editing for Reels & Posts',
      'Custom Content Shoots'
    ],
    color: 'from-orange-500 to-yellow-500',
    popular: false
  }
];

const parsePrice = (price: string) => Number(price.replace(/[^0-9.]/g, ''));

export default function Pricing() {
  return (
    <div className="pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-7xl font-display font-extrabold mb-8">
            Simple <span className="text-gradient">Pricing</span>
          </h1>
          <p className="text-xl text-white/50 max-w-2xl mx-auto">
            Choose the plan that fits your growth goals. No hidden fees, just results.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-20">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              whileHover={{ y: -10, scale: typeof window !== 'undefined' && window.innerWidth < 768 ? 1.01 : (plan.popular ? 1.05 : 1.03) }}
              transition={{ 
                type: "spring", 
                stiffness: 300, 
                damping: 25,
                delay: i * 0.1 
              }}
              className={`relative glass p-6 sm:p-10 rounded-[2.5rem] flex flex-col transition-all duration-500 ${plan.popular ? 'border-primary/50 shadow-2xl shadow-primary/20 lg:scale-105 z-10' : 'hover:border-white/20'}`}
            >
              {plan.popular && (
                <>
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] font-bold px-4 py-1.5 rounded-full uppercase tracking-widest z-20">
                    Most Popular
                  </div>
                  <div className="absolute inset-0 bg-primary/5 rounded-[32px] blur-2xl -z-10" />
                </>
              )}
              
              <div className={`w-12 h-12 bg-gradient-to-br ${plan.color} rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-primary/10 group-hover:scale-110 transition-transform`}>
                <plan.icon size={24} className="text-white" />
              </div>
              
              <h3 className="text-2xl font-display font-bold mb-2">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-4">
                <span className="text-4xl font-display font-extrabold">{plan.price}</span>
                <span className="text-white/40 text-sm">/month</span>
              </div>
              <p className="text-white/50 text-sm mb-8">{plan.desc}</p>
              
              <ul className="space-y-4 mb-10 flex-1">
                {plan.features.map((feature, idx) => (
                  <motion.li 
                    key={idx} 
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: (i * 0.1) + (idx * 0.05) }}
                    className="flex items-start gap-3 text-sm text-white/70"
                  >
                    <Check size={18} className="text-primary shrink-0 mt-0.5" />
                    {feature}
                  </motion.li>
                ))}
              </ul>
              
              <Link 
                to="/contact" 
                className={`w-full py-4 rounded-xl font-bold text-center transition-all active:scale-95 ${
                  plan.popular 
                    ? 'bg-primary text-white hover:bg-primary/80 shadow-lg shadow-primary/20' 
                    : 'glass hover:bg-white/10'
                }`}
              >
                Get Started
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="glass-dark p-10 rounded-[32px] mb-20">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
            <div>
              <p className="text-primary font-semibold text-sm tracking-wide mb-2">Pricing at a glance</p>
              <h2 className="text-3xl font-display font-bold">Bot plans compared</h2>
              <p className="text-white/50 text-sm mt-2 max-w-xl">
                Visual snapshot of monthly pricing so you can spot the best fit instantly. Values are shown in INR.
              </p>
            </div>
            <div className="flex items-center gap-3 text-xs text-white/50">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-white/40" />
                Price height is scaled to the premium tier
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {(() => {
              const maxPrice = Math.max(...plans.map((p) => parsePrice(p.price)));
              return plans.map((plan) => {
                const value = parsePrice(plan.price);
                const height = Math.max(8, Math.round((value / maxPrice) * 100));
                return (
                  <div key={plan.name} className="flex flex-col items-center gap-4">
                    <div className="w-full h-64 rounded-2xl bg-white/5 p-4 flex items-end">
                      <div
                        className={`w-full rounded-xl bg-gradient-to-t ${plan.color} shadow-lg shadow-primary/10 transition-all duration-300 hover:translate-y-[-4px]`}
                        style={{ height: `${height}%` }}
                        aria-label={`${plan.name} bar representing ${plan.price}`}
                      >
                        <div className="flex flex-col justify-end h-full p-3">
                          <span className="text-sm font-semibold text-white drop-shadow-md">{plan.price}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-white/60">{plan.name}</p>
                      <p className="text-xs text-white/40">{plan.desc}</p>
                    </div>
                  </div>
                );
              });
            })()}
          </div>
        </div>

        <div className="glass-dark p-12 rounded-[40px] text-center max-w-4xl mx-auto">
          <h2 className="text-3xl font-display font-bold mb-4">Need a Custom Plan?</h2>
          <p className="text-white/50 mb-8">
            We understand every business is unique. Contact us for a tailored strategy that fits your specific needs.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-2 text-primary font-bold hover:gap-4 transition-all">
            Contact for Custom Plan <Rocket size={20} />
          </Link>
        </div>
      </div>
    </div>
  );
}
