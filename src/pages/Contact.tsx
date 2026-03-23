import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MessageSquare, Send, MapPin, Clock, X, Calendar as CalendarIcon, ChevronLeft, ChevronRight, Users } from 'lucide-react';
import { apiFetch } from '../services/api';

type SelectedDate = { day: number; month: number; year: number } | null;

export default function Contact() {
  const [formState, setFormState] = useState('idle');
  const [showCalendar, setShowCalendar] = useState(false);
  const [selectedDate, setSelectedDate] = useState<SelectedDate>(null);
  const [calendarMonth, setCalendarMonth] = useState(new Date().getMonth());
  const [calendarYear, setCalendarYear] = useState(new Date().getFullYear());
  const [bookingData, setBookingData] = useState({ name: '', email: '' });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Social Media Management',
    message: '',
    date: null as SelectedDate
  });

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const daysInMonth = new Date(calendarYear, calendarMonth + 1, 0).getDate();
  const firstWeekday = new Date(calendarYear, calendarMonth, 1).getDay();

  const formatDate = (date: SelectedDate) => {
    if (!date) return '';
    return `${monthNames[date.month]} ${date.day}, ${date.year}`;
  };

  const isPastDate = (day: number) => {
    const candidate = new Date(calendarYear, calendarMonth, day);
    candidate.setHours(0, 0, 0, 0);
    return candidate < today;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.date) {
      setShowCalendar(true);
      return;
    }

    setFormState('loading');
    
    try {
      const response = await apiFetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          type: 'Contact Form'
        })
      });
      
      if (response.ok) {
        const data = await response.json();
        // show where it was stored (sheet or local)
        (window as any).__lastStorage = data?.storage || 'local';
        setFormState('success');
      } else {
        setFormState('error');
      }
    } catch (err) {
      console.error('Failed to send enquiry:', err);
      setFormState('error');
    }
  };

  const handleBooking = async () => {
    if (!selectedDate || !bookingData.name || !bookingData.email) return;
    setFormState('loading');
    
    try {
      const response = await apiFetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: bookingData.name,
          email: bookingData.email,
          message: `Consultation booked for ${formatDate(selectedDate)}`,
          type: 'Consultation Booking'
        })
      });

      if (response.ok) {
        const data = await response.json();
        (window as any).__lastStorage = data?.storage || 'local';
        setFormState('success');
        setShowCalendar(false);
        setBookingData({ name: '', email: '' });
        setSelectedDate(null);
      } else {
        const data = await response.json();
        console.error('Booking failed:', data.error);
        setFormState('error');
      }
    } catch (err) {
      console.error('Failed to book:', err);
      setFormState('error');
    }
  };

  return (
    <div className="pt-24 sm:pt-32 pb-16 sm:pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-display font-extrabold mb-6 sm:mb-8 leading-tight">
              Let's <span className="text-gradient">Connect</span>
            </h1>
            <p className="text-lg sm:text-xl text-white/50 mb-8 sm:mb-12 leading-relaxed max-w-xl">
              Ready to take your brand to the next level? Fill out the form or reach out directly via WhatsApp.
            </p>

            <div className="space-y-6 sm:space-y-8">
              <div className="flex items-center gap-4 sm:gap-6">
                <div className="w-12 h-12 sm:w-14 sm:h-14 glass rounded-2xl flex items-center justify-center text-primary shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest mb-1">Email Us</p>
                  <p className="text-base sm:text-lg font-medium">trioxahub@gmail.com</p>
                </div>
              </div>
              <div className="flex items-center gap-4 sm:gap-6">
                <div className="w-12 h-12 sm:w-14 sm:h-14 glass rounded-2xl flex items-center justify-center text-primary shrink-0">
                  <MessageSquare size={24} />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest mb-1">WhatsApp</p>
                  <p className="text-base sm:text-lg font-medium">+91 9346136421</p>
                </div>
              </div>
              <div className="flex items-center gap-4 sm:gap-6">
                <div className="w-12 h-12 sm:w-14 sm:h-14 glass rounded-2xl flex items-center justify-center text-primary shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest mb-1">Response Time</p>
                  <p className="text-base sm:text-lg font-medium">Within 24 Hours</p>
                </div>
              </div>
            </div>

            <div className="mt-12 sm:mt-16 p-6 sm:p-10 glass rounded-[2.5rem] border-primary/20">
              <h3 className="text-xl sm:text-2xl font-display font-bold mb-4">Book a Consultation</h3>
              <p className="text-white/50 mb-8 text-sm sm:text-base">Prefer a face-to-face call? Schedule a free 15-minute strategy session with our team.</p>
              <button 
                onClick={() => setShowCalendar(true)}
                className="w-full bg-primary py-5 rounded-2xl font-bold shadow-lg shadow-primary/20 hover:bg-primary/80 transition-all active:scale-95"
              >
                View Calendar
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="glass p-5 sm:p-8 md:p-12 rounded-[2rem] sm:rounded-[40px] relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-32 -mt-32" />
            
            {formState === 'success' ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center py-12 sm:py-20"
              >
                <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center text-emerald-500 mb-6 shadow-[0_0_40px_rgba(16,185,129,0.2)]">
                  <Send size={40} />
                </div>
                <h2 className="text-3xl sm:text-4xl font-display font-bold mb-4">Action Successful!</h2>
                <p className="text-white/50 max-w-sm mx-auto">Thank you for reaching out. Our team has received your request and will get back to you within 24 hours.</p>
                <p className="text-white/40 mt-4">{(window as any).__lastStorage === 'sheet' ? 'Saved to Google Sheet' : 'Saved locally to enquiries.xlsx'}</p>
                <button 
                  onClick={() => setFormState('idle')}
                  className="mt-10 bg-white/5 hover:bg-white/10 px-8 py-3 rounded-xl font-bold transition-all border border-white/10"
                >
                  Go Back
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white/50">Full Name</label>
                    <input 
                      required
                      type="text" 
                      placeholder="John Doe"
                      value={formData.name}
                      onClick={(e) => e.stopPropagation()}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary/50 transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white/50">Email Address</label>
                    <input 
                      required
                      type="email" 
                      placeholder="john@example.com"
                      value={formData.email}
                      onClick={(e) => e.stopPropagation()}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary/50 transition-colors"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white/50">Subject</label>
                    <select 
                      value={formData.subject}
                      onClick={(e) => e.stopPropagation()}
                      onChange={(e) => setFormData({...formData, subject: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary/50 transition-colors appearance-none"
                    >
                      <option className="bg-dark">Social Media Management</option>
                      <option className="bg-dark">Content Creation</option>
                      <option className="bg-dark">Web Development</option>
                      <option className="bg-dark">Other Enquiry</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white/50">Preferred Date</label>
                    <button
                      type="button"
                      onClick={() => setShowCalendar(true)}
                      className={`w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-left transition-colors flex items-center justify-between ${formData.date ? 'text-white' : 'text-white/20'}`}
                    >
                      {formData.date ? formatDate(formData.date) : 'Select a date'}
                      <CalendarIcon size={18} className="text-primary" />
                    </button>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/50">Message</label>
                  <textarea 
                    required
                    rows={5}
                    placeholder="Tell us about your project..."
                    value={formData.message}
                    onClick={(e) => e.stopPropagation()}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary/50 transition-colors resize-none"
                  ></textarea>
                </div>
                <button 
                  disabled={formState === 'loading'}
                  className="w-full bg-gradient-to-r from-primary to-secondary py-5 rounded-2xl font-bold text-lg shadow-xl shadow-primary/20 hover:scale-[1.02] transition-all disabled:opacity-50"
                >
                  {formState === 'loading' ? 'Sending...' : formData.date ? 'Send Message' : 'Select Date to Continue'}
                </button>
                {formState === 'error' && <p className="text-red-500 text-center text-sm">Something went wrong. Please try again.</p>}
              </form>
            )}
          </motion.div>
        </div>
      </div>

      {/* Booking Calendar Modal */}
      <AnimatePresence>
        {showCalendar && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-dark/90 backdrop-blur-xl"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="glass w-full max-w-lg rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.5)] border border-white/10 flex flex-col max-h-[95vh] sm:max-h-[85vh]"
            >
              <div className="p-5 sm:p-8 border-b border-white/10 flex justify-between items-center shrink-0 bg-white/5">
                <div>
                  <h3 className="text-lg sm:text-2xl font-display font-bold">Strategy Session</h3>
                  <p className="text-[9px] sm:text-[10px] text-white/40 uppercase tracking-[0.2em] font-bold">Select your preferred date</p>
                </div>
                <button 
                  onClick={() => setShowCalendar(false)}
                  className="w-10 h-10 sm:w-12 sm:h-12 glass rounded-full flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-all shadow-lg"
                >
                  <X size={20} />
                </button>
              </div>
              
              <div className="p-5 sm:p-8 overflow-y-auto custom-scrollbar space-y-6 sm:space-y-8">
                <div className="bg-white/5 p-4 sm:p-6 rounded-2xl sm:rounded-3xl border border-white/10">
                  <div className="flex justify-between items-center mb-6 sm:mb-8">
                    <h4 className="text-base sm:text-lg font-display font-bold tracking-tight">{monthNames[calendarMonth]} {calendarYear}</h4>
                    <div className="flex gap-2 sm:gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          if (calendarMonth === today.getMonth() && calendarYear === today.getFullYear()) return;
                          setCalendarMonth(prev => (prev === 0 ? 11 : prev - 1));
                          setCalendarYear(prev => (calendarMonth === 0 ? prev - 1 : prev));
                        }}
                        className="w-8 h-8 sm:w-10 sm:h-10 glass rounded-lg sm:rounded-xl text-white/70 hover:text-white hover:bg-white/10 transition"
                        disabled={calendarMonth === today.getMonth() && calendarYear === today.getFullYear()}
                      >
                        <ChevronLeft size={18} />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setCalendarMonth(prev => (prev === 11 ? 0 : prev + 1));
                          setCalendarYear(prev => (calendarMonth === 11 ? prev + 1 : prev));
                        }}
                        className="w-8 h-8 sm:w-10 sm:h-10 glass rounded-lg sm:rounded-xl text-white/70 hover:text-white hover:bg-white/10 transition"
                      >
                        <ChevronRight size={18} />
                      </button>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-7 gap-1 sm:gap-3 text-center mb-4 sm:mb-6">
                    {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => (
                      <span key={d} className="text-[9px] sm:text-[10px] font-bold text-white/20 uppercase tracking-widest">{d}</span>
                    ))}
                  </div>
                  
                  <div className="grid grid-cols-7 gap-1 sm:gap-3">
                    {Array.from({ length: firstWeekday }).map((_, idx) => (
                      <span key={`empty-${idx}`} />
                    ))}
                    {Array.from({ length: daysInMonth }, (_, i) => i + 1).map(day => {
                      const isPast = isPastDate(day);
                      const isSelected = !!selectedDate && selectedDate.day === day && selectedDate.month === calendarMonth && selectedDate.year === calendarYear;
                      return (
                        <button
                          key={day}
                          type="button"
                          disabled={isPast}
                          onClick={() => {
                            const newDate = { day, month: calendarMonth, year: calendarYear };
                            setSelectedDate(newDate);
                            setFormData(prev => ({ ...prev, date: newDate }));
                          }}
                          className={`aspect-square rounded-lg sm:rounded-2xl flex items-center justify-center text-xs sm:text-sm font-bold transition-all duration-300 ${
                            isPast ? 'text-white/5 cursor-not-allowed' : 
                            isSelected ? 'bg-primary text-white shadow-[0_0_20px_rgba(99,102,241,0.5)] scale-110 z-10' : 
                            'glass hover:bg-white/10 hover:scale-105'
                          }`}
                        >
                          {day}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-4 sm:space-y-6 bg-white/5 p-5 sm:p-8 rounded-[1.5rem] sm:rounded-[2.5rem] border border-white/10 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-primary/20 transition-colors" />
                  <h4 className="text-xs sm:text-sm font-display font-bold text-primary mb-2 flex items-center gap-2 relative z-10">
                    <Users size={16} />
                    Client Details
                  </h4>
                  <div className="space-y-3 sm:space-y-4 relative z-10">
                    <div className="space-y-1 sm:space-y-2">
                      <label className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.2em] text-white/30 ml-1">Full Name</label>
                      <input 
                        type="text"
                        placeholder="e.g. Alexander Pierce"
                        value={bookingData.name}
                        onChange={(e) => setBookingData({...bookingData, name: e.target.value})}
                        className="w-full bg-dark/40 border border-white/10 rounded-xl sm:rounded-2xl px-4 sm:px-5 py-3 sm:py-4 text-xs sm:text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all placeholder:text-white/10"
                      />
                    </div>
                    <div className="space-y-1 sm:space-y-2">
                      <label className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.2em] text-white/30 ml-1">Email Address</label>
                      <input 
                        type="email"
                        placeholder="e.g. alex@company.com"
                        value={bookingData.email}
                        onChange={(e) => setBookingData({...bookingData, email: e.target.value})}
                        className="w-full bg-dark/40 border border-white/10 rounded-xl sm:rounded-2xl px-4 sm:px-5 py-3 sm:py-4 text-xs sm:text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all placeholder:text-white/10"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-2 sm:pt-4 shrink-0">
                  <div className="flex items-center gap-3 sm:gap-4 text-xs sm:text-sm text-white/40 bg-white/5 p-4 sm:p-5 rounded-xl sm:rounded-2xl mb-4 sm:mb-6 border border-white/5">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                      <Clock size={18} />
                    </div>
                    <div>
                      <p className="font-bold text-white/60">15 Minute Strategy Call</p>
                      <p className="text-[9px] sm:text-[10px] uppercase tracking-widest">Free Consultation</p>
                    </div>
                  </div>
                  <button 
                    disabled={!selectedDate || !bookingData.name || !bookingData.email || formState === 'loading'}
                    onClick={handleBooking}
                    className="w-full bg-gradient-to-r from-primary to-secondary py-4 sm:py-6 rounded-xl sm:rounded-[2rem] font-display font-bold text-base sm:text-lg shadow-[0_20px_40px_rgba(99,102,241,0.3)] hover:shadow-[0_25px_50px_rgba(99,102,241,0.4)] hover:-translate-y-1 active:scale-95 transition-all disabled:opacity-30 disabled:grayscale disabled:pointer-events-none group"
                  >
                    <span className="flex items-center justify-center gap-2 sm:gap-3">
                      {formState === 'loading' ? 'Confirming...' : 'Confirm Appointment'} <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </span>
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
