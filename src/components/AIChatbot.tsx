import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send, Loader2, User, Mail, Calendar, Sparkles, Copy, Check, Zap, TrendingUp } from 'lucide-react';
import { apiFetch } from '../services/api';
import { motion, AnimatePresence } from 'motion/react';
import ReactMarkdown from 'react-markdown';

type ChatStep = 'chat' | 'booking';

const pricingAnswer = `### Pricing (₹/mo)
- **Starter — ₹7,999**: 12 posts, basic engagement, hashtag strategy, monthly analytics, 1 platform (IG/FB)
- **Growth — ₹12,999**: 20 posts, 4 reels, daily engagement (1hr), competitor analysis, 2 platforms (IG+FB), weekly strategy calls
- **Premium — ₹29,999**: Daily posts, 8 premium reels, full community mgmt, influencer outreach, website mgmt, video editing, custom shoots

**Next step:** Book a free consultation and we'll tailor the right plan.`;

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [chatHistory, setChatHistory] = useState<{ role: string, parts: { text: string }[] }[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [step, setStep] = useState<ChatStep>('chat');
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [chatHistory, step, isLoading]);

  useEffect(() => {
    if (isOpen && window.innerWidth < 640) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  const handleSend = async () => {
    if (!message.trim() || isLoading) return;

    const userMessage = message;
    setMessage('');
    setChatHistory(prev => [...prev, { role: 'user', parts: [{ text: userMessage }] }]);
    setIsLoading(true);

    // Save to backend (anonymous)
    try {
      await apiFetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Anonymous User',
          email: 'anonymous@chat.bot',
          message: userMessage,
          type: 'Chat Message'
        })
      });
    } catch (err) {
      console.error('Failed to save chat message:', err);
    }

    // Check if user wants to book
    const bookingKeywords = ['book', 'appointment', 'consultation', 'start', 'meeting', 'schedule'];
    const wantsToBook = bookingKeywords.some(kw => userMessage.toLowerCase().includes(kw));

    if (wantsToBook) {
      setTimeout(() => {
        setChatHistory(prev => [...prev, { 
          role: 'model', 
          parts: [{ text: `I'd love to help you schedule a consultation! You can book your free strategy session using the link below.` }] 
        }]);
        setStep('booking');
        setIsLoading(false);
      }, 1000);
      return;
    }

    // Quick deterministic pricing reply to avoid mismatched numbers from the model
    const pricingKeywords = ['price', 'pricing', 'cost', 'plan', 'plans', 'package', 'packages', 'rates'];
    const wantsPricing = pricingKeywords.some(kw => userMessage.toLowerCase().includes(kw));

    if (wantsPricing) {
      setTimeout(() => {
        setChatHistory(prev => [...prev, { 
          role: 'model', 
          parts: [{ text: pricingAnswer }] 
        }]);
        setIsLoading(false);
      }, 500);
      return;
    }

    // Call server-side chat endpoint which will call Gemini using the server-side API key
    let responseText: string | null = null;
    try {
      const resp = await apiFetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage, history: chatHistory })
      });
      const data = await resp.json();
      responseText = data?.text || null;
    } catch (err) {
      console.error('Chat request failed:', err);
    }

    setChatHistory(prev => [...prev, { role: 'model', parts: [{ text: responseText || "I'm not sure how to answer that." }] }]);
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[100] flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: 20, scale: 0.95, filter: 'blur(10px)' }}
            className="glass-dark w-[calc(100vw-1.5rem)] sm:w-[400px] h-[80vh] sm:h-[600px] mb-4 rounded-[2.5rem] flex flex-col overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.6)] border border-white/10 ring-1 ring-white/20 relative"
          >
            {/* Background Glow */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none -z-10">
              <div className="absolute top-0 left-1/4 w-1/2 h-1/2 bg-primary/10 blur-[80px] rounded-full" />
              <div className="absolute bottom-0 right-1/4 w-1/2 h-1/2 bg-secondary/10 blur-[80px] rounded-full" />
            </div>

            {/* Header */}
            <div className="p-4 sm:p-5 border-b border-white/10 bg-white/5 backdrop-blur-2xl flex justify-between items-center relative overflow-hidden shrink-0">
              <div className="absolute inset-0 bg-grid-white/[0.02] -z-10" />
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-9 h-9 bg-black border border-white/10 rounded-xl flex items-center justify-center shadow-2xl overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/20 opacity-50" />
                    <Sparkles size={16} className="text-primary animate-pulse relative z-10" />
                  </div>
                  <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-[#020617]" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-xs sm:text-sm tracking-tight">TRIOXA<span className="text-primary">AI</span></h3>
                  <div className="flex items-center gap-1">
                    <span className="w-1 h-1 bg-emerald-500 rounded-full animate-pulse" />
                    <p className="text-[8px] text-white/40 font-bold uppercase tracking-widest">Online</p>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)} 
                className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/10 transition-all text-white/40 hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            {/* Messages Area */}
            <div 
              ref={scrollRef} 
              className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 sm:space-y-6 scrollbar-hide overscroll-contain"
            >
              {chatHistory.length === 0 && step === 'chat' && (
                <div className="space-y-6 mt-2">
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass p-6 rounded-[2rem] rounded-tl-none border-primary/20 shadow-2xl relative overflow-hidden group"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 opacity-50" />
                    <div className="relative z-10 space-y-4">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center">
                          <Sparkles size={16} className="text-primary" />
                        </div>
                        <h4 className="font-display font-bold text-sm">Welcome to Trioxa</h4>
                      </div>
                      <p className="text-xs sm:text-sm leading-relaxed text-white/80">
                        I'm your <span className="text-primary font-bold">Growth Intelligence</span> assistant. How can I help you scale today?
                      </p>
                      <div className="space-y-3">
                        <p className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Quick Actions:</p>
                        <div className="grid grid-cols-1 gap-2">
                          {[
                            { icon: Zap, label: 'Growth Strategies', text: 'How can you help me grow my social media?' },
                            { icon: Calendar, label: 'Pricing Plans', text: 'What are your pricing plans?' },
                            { icon: MessageSquare, label: 'Book Consultation', text: 'I want to book a free consultation' }
                          ].map((item, idx) => (
                            <button 
                              key={idx}
                              onClick={() => {
                                setMessage(item.text);
                                // Trigger send after a small delay to show the text in input
                                setTimeout(() => {
                                  const btn = document.getElementById('chat-send-btn');
                                  if (btn) btn.click();
                                }, 100);
                              }}
                              className="flex items-center gap-3 p-3.5 rounded-xl bg-white/5 border border-white/5 hover:border-primary/30 hover:bg-white/10 transition-all text-left group/item"
                            >
                              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center group-hover/item:bg-primary/20 transition-colors">
                                <item.icon size={14} className="text-primary" />
                              </div>
                              <div>
                                <p className="text-[10px] sm:text-xs font-bold text-white/90">{item.label}</p>
                                <p className="text-[8px] sm:text-[9px] text-white/40">Click to ask about this</p>
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              )}

              {chatHistory.map((chat, i) => (
                <motion.div 
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  key={i} 
                  className={`flex ${chat.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[85%] p-4 sm:p-5 rounded-2xl sm:rounded-3xl text-xs sm:text-sm shadow-2xl relative group ${
                    chat.role === 'user' 
                      ? 'bg-gradient-to-br from-primary to-secondary text-white rounded-tr-none font-medium ring-1 ring-white/20' 
                      : 'glass-dark text-white/90 rounded-tl-none border-white/10 backdrop-blur-2xl ring-1 ring-white/5'
                  }`}>
                    {chat.role === 'model' && (
                      <div className="absolute -left-3 -top-3 w-7 h-7 bg-dark border border-white/10 rounded-full flex items-center justify-center shadow-xl z-20">
                        <Sparkles size={12} className="text-primary" />
                      </div>
                    )}
                    {chat.role === 'model' && (
                      <button 
                        onClick={() => copyToClipboard(chat.parts[0].text, i)}
                        className="absolute -right-3 -bottom-3 w-8 h-8 glass rounded-full flex items-center justify-center text-white/40 hover:text-primary transition-all opacity-0 group-hover:opacity-100 shadow-2xl z-20 hover:scale-110 active:scale-90"
                        title="Copy to clipboard"
                      >
                        {copiedIndex === i ? <Check size={14} className="text-primary" /> : <Copy size={14} />}
                      </button>
                    )}
                    {chat.role === 'model' ? (
                      <div className="markdown-content prose prose-invert prose-xs sm:prose-sm max-w-none overflow-hidden">
                        <ReactMarkdown>{chat.parts[0].text}</ReactMarkdown>
                      </div>
                    ) : (
                      <p className="leading-relaxed">{chat.parts[0].text}</p>
                    )}
                  </div>
                </motion.div>
              ))}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="glass p-3 sm:p-4 rounded-xl sm:rounded-2xl rounded-tl-none border-white/5 flex gap-1">
                    <motion.span 
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ repeat: Infinity, duration: 1, delay: 0 }}
                      className="w-1.5 h-1.5 bg-primary rounded-full" 
                    />
                    <motion.span 
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ repeat: Infinity, duration: 1, delay: 0.2 }}
                      className="w-1.5 h-1.5 bg-primary rounded-full" 
                    />
                    <motion.span 
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ repeat: Infinity, duration: 1, delay: 0.4 }}
                      className="w-1.5 h-1.5 bg-primary rounded-full" 
                    />
                  </div>
                </div>
              )}

              {step === 'booking' && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  className="glass p-6 sm:p-8 rounded-[1.5rem] sm:rounded-[2rem] border-accent/30 text-center space-y-4 sm:space-y-6 shadow-2xl"
                >
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-accent/10 rounded-xl sm:rounded-[1.25rem] flex items-center justify-center mx-auto text-accent shadow-inner">
                    <Calendar size={24} className="sm:hidden" />
                    <Calendar size={32} className="hidden sm:block" />
                  </div>
                  <div className="space-y-1 sm:space-y-2">
                    <h4 className="text-base sm:text-lg font-display font-bold">Ready to Scale?</h4>
                    <p className="text-[10px] sm:text-[11px] text-white/40 font-medium leading-relaxed">Select a time that works best for your strategy session.</p>
                  </div>
                  <a 
                    href="/contact" 
                    className="block w-full bg-accent text-dark py-3.5 sm:py-4 rounded-xl sm:rounded-2xl text-xs sm:text-sm font-bold hover:shadow-[0_10px_30px_rgba(245,158,11,0.3)] transition-all hover:scale-[1.02] active:scale-95"
                  >
                    Open Booking Calendar
                  </a>
                </motion.div>
              )}
            </div>

            {/* Input Area */}
            <div className="p-3 sm:p-4 border-t border-white/10 bg-white/5 backdrop-blur-2xl shrink-0">
              <div className="flex gap-2 items-center">
                <div className="flex-1 relative group">
                  <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Type your question here..."
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 h-12 sm:h-14 text-sm focus:outline-none focus:border-primary/50 focus:bg-white/10 transition-all placeholder:text-white/20 shadow-inner"
                  />
                </div>
                <button 
                  id="chat-send-btn"
                  onClick={handleSend}
                  disabled={isLoading || !message.trim()}
                  className="bg-gradient-to-tr from-primary to-secondary w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center transition-all disabled:opacity-50 shrink-0 hover:scale-105 active:scale-95 shadow-lg shadow-primary/20"
                >
                  <Send size={20} className="text-white" />
                </button>
              </div>
              <div className="mt-2 flex justify-center">
                <p className="text-[8px] uppercase tracking-[0.3em] text-white/20 font-bold">Powered by Trioxa AI Intelligence</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-tr from-primary via-secondary to-accent rounded-2xl flex items-center justify-center shadow-[0_10px_30px_rgba(99,102,241,0.3)] text-white relative group"
      >
        <div className="absolute inset-0 bg-white/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
        {!isOpen && (
          <div className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-accent rounded-full border-2 border-dark animate-bounce" />
        )}
      </motion.button>
    </div>
  );
}
