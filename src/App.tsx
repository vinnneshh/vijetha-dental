/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, FormEvent } from 'react';
import { 
  Phone, 
  MessageCircle, 
  MapPin, 
  Clock, 
  ChevronRight, 
  Star, 
  CheckCircle2, 
  Menu, 
  X,
  Stethoscope,
  ShieldCheck,
  HeartPulse,
  Sparkles,
  ArrowRight,
  Instagram,
  Facebook,
  Twitter,
  Calendar,
  User,
  Mail,
  Lock,
  LayoutDashboard,
  LogOut,
  Trash2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const SERVICES = [
  { title: "Root Canal Treatment", desc: "Advanced painless procedures to save your natural teeth in a single sitting." },
  { title: "Dental Implants", desc: "Permanent, natural-looking tooth replacement solutions for a complete smile." },
  { title: "Smile Designing", desc: "Custom cosmetic enhancements to give you the perfect, confident smile you deserve." },
  { title: "Ortho Treatment", desc: "Modern braces and aligners for perfect teeth alignment at any age." },
  { title: "Kids Dental Care", desc: "Gentle and friendly dental treatments specialized for our youngest patients." },
  { title: "Wisdom Tooth Surgery", desc: "Expert surgical extraction with minimal discomfort and quick recovery." },
  { title: "Pregnancy Dental Care", desc: "Specialized care for expectant mothers to ensure oral health during pregnancy." },
  { title: "Old Age Dental Care", desc: "Comprehensive solutions including complete dentures and geriatric oral health." }
];

const TESTIMONIALS = [
  {
    name: "Varun Teja Kota",
    rating: 5,
    text: "Root canal procedure carried out at Vijetha Dental was very smooth and its completed in single sitting. Very convenient appointment and approach. Crown was fixed in the next visit which was very natural and perfect fit.",
    date: "11 months ago"
  },
  {
    name: "Lokesh Rao",
    rating: 5,
    text: "Doctor mam is very experienced. Explained everything in detail. I visited here to remove my teeth due to high pain, but she suggested RCT to save the teeth. I am impressed with her approach and painless procedure.",
    date: "6 months ago"
  },
  {
    name: "Saini Santhoshi",
    rating: 5,
    text: "The treatment was done with so much care and precision, and the results are truly amazing — my teeth have never looked or felt better! The clinic is clean, modern, and uses the latest equipment.",
    date: "5 months ago"
  }
];

const CLINIC_INFO = {
  name: "Vijetha Dental",
  phone: "99084 24566",
  whatsapp: "99084 24566",
  address: "Door No : 06, 206/1/NR, Suchitra Rd, opposite to Swaroopa Hospitals, Raghavendra Colony, Sri Durga Estates, Quthbullapur, Hyderabad, Telangana 500067",
  mapsLink: "https://maps.app.goo.gl/W9qKeWoo9RAcyXsL6",
  tagline: "Gentle Care, Modern Dentistry, Confident Smile",
  specialty: "Family & Cosmetic Dentistry"
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isAdminView, setIsAdminView] = useState(false);
  const [adminToken, setAdminToken] = useState<string | null>(localStorage.getItem('adminToken'));
  const [appointments, setAppointments] = useState<any[]>([]);
  const [loginError, setLoginError] = useState('');
  const [bookingStatus, setBookingStatus] = useState<{ type: 'success' | 'error', message: string } | null>(null);

  // Form states
  const [bookingForm, setBookingForm] = useState({
    name: '',
    phone: '',
    service: '',
    date: '',
    time: '',
    message: ''
  });

  const [loginForm, setLoginForm] = useState({
    username: '',
    password: ''
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (adminToken && isAdminView) {
      fetchAppointments();
    }
  }, [adminToken, isAdminView]);

  const fetchAppointments = async () => {
    try {
      const res = await fetch('/api/admin/appointments', {
        headers: { 'Authorization': adminToken || '' }
      });
      if (res.ok) {
        const data = await res.json();
        setAppointments(data);
      } else if (res.status === 403) {
        handleLogout();
      }
    } catch (err) {
      console.error('Failed to fetch appointments', err);
    }
  };

  const handleBookingSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingForm)
      });
      const data = await res.json();
      if (res.ok) {
        setBookingStatus({ type: 'success', message: 'Appointment booked successfully!' });
        setBookingForm({ name: '', phone: '', service: '', date: '', time: '', message: '' });
      } else {
        setBookingStatus({ type: 'error', message: data.error || 'Failed to book appointment' });
      }
    } catch (err) {
      setBookingStatus({ type: 'error', message: 'Network error. Please try again.' });
    }
  };

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setLoginError('');
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginForm)
      });
      const data = await res.json();
      if (data.success) {
        setAdminToken(data.token);
        localStorage.setItem('adminToken', data.token);
        setLoginForm({ username: '', password: '' });
      } else {
        setLoginError(data.message);
      }
    } catch (err) {
      setLoginError('Login failed. Please try again.');
    }
  };

  const handleLogout = () => {
    setAdminToken(null);
    localStorage.removeItem('adminToken');
    setIsAdminView(false);
  };

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'About', href: '#about' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
    { name: 'Book Appointment', href: '#book-appointment' },
  ];

  const galleryImages = [
    { id: '1Q0JHDhWRWeX9G-vebWr4xLht6tyAl1Ma', title: 'Treatment with Care' },
    { id: '16lCt_wEEAZOZC0DDsuCTONzOStfbyKkM', title: 'Advanced Operatory Room' },
    { id: '1TrXTu_sVZFwdyeU1sMdbMFFdZHmfWl4n', title: 'Modern Equipment for Best Treatment' },
    { id: '1bYgs-0sBV3DvfmYoQMYjBii7oEoh0kK8', title: "The Vijetha's Practice" }
  ];

  if (isAdminView) {
    return (
      <div className="min-h-screen bg-slate-50 font-sans">
        <nav className="bg-white shadow-sm py-4 px-6 sticky top-0 z-50">
          <div className="container mx-auto flex justify-between items-center">
            <div className="flex items-center gap-2" onClick={() => setIsAdminView(false)} style={{ cursor: 'pointer' }}>
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white">
                <LayoutDashboard size={20} />
              </div>
              <span className="font-display font-bold text-xl text-primary">Admin Dashboard</span>
            </div>
            {adminToken && (
              <button 
                onClick={handleLogout}
                className="flex items-center gap-2 text-slate-600 hover:text-red-600 font-semibold transition-colors"
              >
                <LogOut size={20} /> Logout
              </button>
            )}
          </div>
        </nav>

        <div className="container mx-auto px-6 py-12">
          {!adminToken ? (
            <div className="max-w-md mx-auto bg-white p-10 rounded-[2.5rem] shadow-xl border border-slate-100">
              <h2 className="text-3xl font-display font-bold text-slate-900 mb-8 text-center">Admin Login</h2>
              <form onSubmit={handleLogin} className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Username</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                    <input 
                      type="text" 
                      required
                      className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 transition-all"
                      placeholder="Enter username"
                      value={loginForm.username}
                      onChange={(e) => setLoginForm({...loginForm, username: e.target.value})}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                    <input 
                      type="password" 
                      required
                      className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 transition-all"
                      placeholder="Enter password"
                      value={loginForm.password}
                      onChange={(e) => setLoginForm({...loginForm, password: e.target.value})}
                    />
                  </div>
                </div>
                {loginError && <p className="text-red-500 text-sm font-medium">{loginError}</p>}
                <button type="submit" className="w-full bg-primary text-white py-4 rounded-2xl font-bold shadow-lg shadow-primary/20 hover:bg-primary-dark transition-all">
                  Sign In
                </button>
              </form>
            </div>
          ) : (
            <div className="space-y-8">
              <div className="flex justify-between items-center">
                <h2 className="text-3xl font-display font-bold text-slate-900">Recent Appointments</h2>
                <button onClick={fetchAppointments} className="text-primary font-bold hover:underline">Refresh List</button>
              </div>
              <div className="bg-white rounded-[2.5rem] shadow-xl border border-slate-100 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead className="bg-slate-50 border-b border-slate-100">
                      <tr>
                        <th className="px-8 py-6 font-bold text-slate-700">Patient</th>
                        <th className="px-8 py-6 font-bold text-slate-700">Service</th>
                        <th className="px-8 py-6 font-bold text-slate-700">Date & Time</th>
                        <th className="px-8 py-6 font-bold text-slate-700">Message</th>
                        <th className="px-8 py-6 font-bold text-slate-700">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {appointments.length === 0 ? (
                        <tr>
                          <td colSpan={5} className="px-8 py-12 text-center text-slate-500">No appointments found.</td>
                        </tr>
                      ) : (
                        appointments.map((app) => (
                          <tr key={app.id} className="hover:bg-slate-50/50 transition-colors">
                            <td className="px-8 py-6">
                              <div className="font-bold text-slate-900">{app.name}</div>
                              <div className="text-sm text-slate-500">{app.phone}</div>
                            </td>
                            <td className="px-8 py-6">
                              <span className="bg-primary-light text-primary px-3 py-1 rounded-full text-xs font-bold uppercase">{app.service}</span>
                            </td>
                            <td className="px-8 py-6">
                              <div className="text-slate-900 font-medium">{app.date}</div>
                              <div className="text-sm text-slate-500">{app.time}</div>
                            </td>
                            <td className="px-8 py-6">
                              <p className="text-slate-600 text-sm max-w-xs truncate">{app.message || '-'}</p>
                            </td>
                            <td className="px-8 py-6">
                              <span className="flex items-center gap-2 text-green-600 text-sm font-bold">
                                <CheckCircle2 size={16} /> Confirmed
                              </span>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen font-sans selection:bg-primary/20">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-white/90 backdrop-blur-lg shadow-sm py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl overflow-hidden shadow-lg shadow-primary/10 bg-white flex items-center justify-center p-1">
              <img 
                src="https://lh3.googleusercontent.com/d/1YUtEozBpiar93sFZyVVL8ExQex6wSlct" 
                alt="Vijetha Dental Logo" 
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  // Fallback to a styled text logo if image fails
                  (e.target as HTMLImageElement).style.display = 'none';
                  const parent = (e.target as HTMLImageElement).parentElement;
                  if (parent) {
                    parent.innerHTML = '<div class="w-full h-full bg-primary text-white flex items-center justify-center font-bold text-xl">V</div>';
                  }
                }}
              />
            </div>
            <span className="font-display font-bold text-2xl tracking-tight text-primary">Vijetha Dental</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-sm font-medium text-slate-600 hover:text-primary transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a 
              href={`tel:${CLINIC_INFO.phone.replace(/\s/g, '')}`}
              className="bg-primary text-white px-6 py-2.5 rounded-full text-sm font-semibold shadow-lg shadow-primary/20 hover:bg-primary-dark transition-all hover:-translate-y-0.5"
            >
              Book Now
            </a>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden text-slate-900" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsMenuOpen(false)}
                  className="text-2xl font-display font-semibold text-slate-900"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href={`tel:${CLINIC_INFO.phone.replace(/\s/g, '')}`}
                className="bg-primary text-white text-center py-4 rounded-2xl text-lg font-bold shadow-xl shadow-primary/20"
              >
                Call to Book Appointment
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="home" className="relative pt-32 pb-20 md:pt-48 md:pb-40 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary-light/30 -skew-x-12 translate-x-20 z-0 hidden lg:block" />
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-accent/10 rounded-full blur-3xl z-0" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="lg:w-3/5"
            >
              <div className="inline-flex items-center gap-2 bg-primary-light text-primary px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
                <MapPin size={14} />
                <span>Suchitra Rd, Hyderabad</span>
              </div>
              <h1 className="font-display text-5xl md:text-7xl font-bold text-slate-900 leading-[1.1] mb-6">
                Your Journey to a <span className="text-gradient">Confident Smile</span> Starts Here
              </h1>
              <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-xl leading-relaxed">
                Experience world-class family and cosmetic dentistry at Vijetha Dental. We combine gentle care with modern technology for your comfort.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href="#contact"
                  className="bg-primary text-white px-8 py-4 rounded-2xl text-lg font-bold shadow-xl shadow-primary/30 hover:bg-primary-dark transition-all hover:scale-105 flex items-center justify-center gap-2"
                >
                  Visit Us <ArrowRight size={20} />
                </a>
                <a 
                  href="#services"
                  className="bg-white text-slate-900 border-2 border-slate-100 px-8 py-4 rounded-2xl text-lg font-bold hover:border-primary/20 hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
                >
                  View Services
                </a>
              </div>
              
              <div className="mt-12 flex items-center gap-6">
                <div className="flex -space-x-3">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                      <img src={`https://picsum.photos/seed/user${i}/100/100`} alt="Patient" referrerPolicy="no-referrer" />
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex text-yellow-400">
                    {[1,2,3,4,5].map(i => <Star key={i} size={16} fill="currentColor" />)}
                  </div>
                  <p className="text-sm font-medium text-slate-500">Trusted by 500+ Happy Patients</p>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:w-2/5 relative"
            >
              <div className="relative z-10 rounded-[2rem] overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-700">
                <img 
                  src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800" 
                  alt="Modern Dental Clinic" 
                  className="w-full aspect-[4/5] object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              {/* Floating Badge */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-6 -left-6 z-20 glass-card p-6 rounded-2xl shadow-2xl max-w-[200px]"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                    <CheckCircle2 size={18} />
                  </div>
                  <span className="font-bold text-slate-900">Modern Tech</span>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">Equipped with latest diagnostic & treatment tools.</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="section-padding bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-slate-900 mb-6">Comprehensive Dental Solutions</h2>
            <p className="text-lg text-slate-600">From routine checkups to advanced cosmetic procedures, we provide a full spectrum of dental care for all ages.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((service, index) => (
              <motion.div 
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-white p-8 rounded-[2rem] shadow-sm hover:shadow-xl transition-all duration-500 border border-slate-100 hover:-translate-y-2"
              >
                <div className="w-14 h-14 bg-primary-light text-primary rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-500">
                  <Stethoscope size={28} />
                </div>
                <h3 className="font-display font-bold text-xl text-slate-900 mb-4">{service.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-6">{service.desc}</p>
                <a href="#book-appointment" className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest hover:gap-3 transition-all">
                  Book Now <ChevronRight size={14} />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section-padding overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-20">
            <div className="lg:w-1/2 relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4 pt-12">
                  <img src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=400" className="rounded-3xl shadow-lg" alt="Clinic" referrerPolicy="no-referrer" />
                  <div className="bg-primary p-8 rounded-3xl text-white">
                    <h4 className="text-4xl font-bold mb-1">10+</h4>
                    <p className="text-sm opacity-80">Years of Excellence</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <img src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=400" className="rounded-3xl shadow-lg" alt="Treatment" referrerPolicy="no-referrer" />
                  <img src="https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=400" className="rounded-3xl shadow-lg" alt="Equipment" referrerPolicy="no-referrer" />
                </div>
              </div>
            </div>

            <div className="lg:w-1/2">
              <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">About Our Clinic</span>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-slate-900 mb-8 leading-tight">
                Dedicated to Your Oral Health and Comfort
              </h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                At Vijetha Dental, we believe that a healthy smile is the foundation of overall well-being. Our clinic is designed to provide a calming environment where patients of all ages feel at ease.
              </p>
              
              <div className="space-y-6 mb-10">
                {[
                  { icon: <ShieldCheck />, title: "Trusted Expertise", desc: "Highly experienced doctors dedicated to precision care." },
                  { icon: <HeartPulse />, title: "Patient-First Approach", desc: "We listen to your concerns and tailor treatments to your needs." },
                  { icon: <Sparkles />, title: "Modern Technology", desc: "Utilizing the latest dental innovations for better results." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-slate-50 text-primary rounded-xl flex items-center justify-center">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 mb-1">{item.title}</h4>
                      <p className="text-slate-500 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <a 
                href="#contact"
                className="inline-flex items-center gap-2 text-primary font-bold text-lg hover:gap-4 transition-all"
              >
                Learn more about our approach <ArrowRight size={20} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="section-padding bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">Our Facility</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-slate-900 mb-6 text-gradient">Clinic Gallery</h2>
            <p className="text-lg text-slate-600">Take a look at our modern facility, advanced equipment, and comfortable environment designed for your care.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {galleryImages.map((img, index) => (
              <motion.div 
                key={img.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="group relative rounded-[3rem] overflow-hidden shadow-2xl aspect-[16/10] border-8 border-white"
              >
                <img 
                  src={`https://lh3.googleusercontent.com/d/${img.id}`}
                  alt={img.title}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = `https://picsum.photos/seed/dental${index}/1200/800`;
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-12">
                  <h4 className="text-white font-display font-bold text-3xl mb-3 translate-y-6 group-hover:translate-y-0 transition-transform duration-500">{img.title}</h4>
                  <p className="text-accent font-semibold translate-y-6 group-hover:translate-y-0 transition-transform duration-500 delay-75">Vijetha Dental Excellence</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Appointment Booking Section */}
      <section id="book-appointment" className="section-padding bg-white relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
            <div className="lg:w-1/2">
              <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">Appointment</span>
              <h2 className="font-display text-4xl md:text-6xl font-bold text-slate-900 mb-8 leading-tight">
                Book Your Visit <br /> <span className="text-gradient">Online Today</span>
              </h2>
              <p className="text-lg text-slate-600 mb-10 leading-relaxed max-w-lg">
                Skip the wait and schedule your dental consultation in seconds. Choose your preferred service and time, and our team will confirm your visit.
              </p>
              
              <div className="space-y-6">
                {[
                  { icon: <CheckCircle2 className="text-green-500" />, text: "Instant confirmation via phone" },
                  { icon: <CheckCircle2 className="text-green-500" />, text: "Flexible rescheduling options" },
                  { icon: <CheckCircle2 className="text-green-500" />, text: "Priority for emergency cases" }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-8 h-8 bg-slate-50 rounded-full flex items-center justify-center">
                      {item.icon}
                    </div>
                    <span className="font-semibold text-slate-700">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:w-1/2 w-full">
              <motion.div 
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white p-8 md:p-12 rounded-[3rem] shadow-2xl border border-slate-100 relative"
              >
                <div className="absolute -top-6 -right-6 w-24 h-24 bg-primary/10 rounded-full blur-2xl" />
                
                <form onSubmit={handleBookingSubmit} className="space-y-6 relative z-10">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700 ml-1">Full Name</label>
                      <input 
                        type="text" 
                        required
                        className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 transition-all"
                        placeholder="John Doe"
                        value={bookingForm.name}
                        onChange={(e) => setBookingForm({...bookingForm, name: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700 ml-1">Phone Number</label>
                      <input 
                        type="tel" 
                        required
                        className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 transition-all"
                        placeholder="99084 24566"
                        value={bookingForm.phone}
                        onChange={(e) => setBookingForm({...bookingForm, phone: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Select Service</label>
                    <select 
                      required
                      className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 transition-all appearance-none"
                      value={bookingForm.service}
                      onChange={(e) => setBookingForm({...bookingForm, service: e.target.value})}
                    >
                      <option value="">Choose a service</option>
                      {SERVICES.map(s => <option key={s.title} value={s.title}>{s.title}</option>)}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700 ml-1">Preferred Date</label>
                      <input 
                        type="date" 
                        required
                        className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 transition-all"
                        value={bookingForm.date}
                        onChange={(e) => setBookingForm({...bookingForm, date: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700 ml-1">Preferred Time</label>
                      <input 
                        type="time" 
                        required
                        className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 transition-all"
                        value={bookingForm.time}
                        onChange={(e) => setBookingForm({...bookingForm, time: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Message (Optional)</label>
                    <textarea 
                      className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 transition-all h-32 resize-none"
                      placeholder="Tell us about your dental concern..."
                      value={bookingForm.message}
                      onChange={(e) => setBookingForm({...bookingForm, message: e.target.value})}
                    ></textarea>
                  </div>

                  {bookingStatus && (
                    <p className={`text-sm font-bold ${bookingStatus.type === 'success' ? 'text-green-600' : 'text-red-600'}`}>
                      {bookingStatus.message}
                    </p>
                  )}

                  <button type="submit" className="w-full bg-primary text-white py-5 rounded-2xl font-bold text-lg shadow-xl shadow-primary/30 hover:bg-primary-dark transition-all hover:scale-[1.02] active:scale-[0.98]">
                    Confirm Appointment
                  </button>
                </form>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="section-padding bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent rounded-full blur-[120px]" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <span className="text-accent font-bold uppercase tracking-widest text-sm mb-4 block">Patient Stories</span>
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">What Our Patients Say</h2>
              <p className="text-slate-400 text-lg">Real experiences from people who trusted us with their smiles.</p>
            </div>
            <div className="flex gap-4">
              <div className="bg-white/10 p-4 rounded-full border border-white/10">
                <Star className="text-yellow-400" fill="currentColor" />
              </div>
              <div className="text-left">
                <div className="text-2xl font-bold">4.9/5</div>
                <div className="text-xs text-slate-400 uppercase tracking-widest">Average Rating</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/5 backdrop-blur-sm p-10 rounded-[2.5rem] border border-white/10 flex flex-col"
              >
                <div className="flex text-yellow-400 mb-6">
                  {[...Array(t.rating)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
                </div>
                <p className="text-lg text-slate-200 mb-8 italic leading-relaxed flex-grow">"{t.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-white">{t.name}</h4>
                    <p className="text-xs text-slate-500 uppercase tracking-widest">{t.date}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Location & Hours */}
      <section className="section-padding">
        <div className="container mx-auto px-6">
          <div className="bg-slate-50 rounded-[3rem] overflow-hidden shadow-sm border border-slate-100">
            <div className="flex flex-col lg:flex-row">
              <div className="lg:w-1/2 p-12 md:p-20">
                <h2 className="font-display text-4xl font-bold text-slate-900 mb-10">Visit Our Clinic</h2>
                
                <div className="space-y-10">
                  <div className="flex gap-6">
                    <div className="w-12 h-12 bg-white shadow-sm rounded-2xl flex items-center justify-center text-primary flex-shrink-0">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 mb-2">Location</h4>
                      <p className="text-slate-600 leading-relaxed">{CLINIC_INFO.address}</p>
                      <a 
                        href={CLINIC_INFO.mapsLink} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-primary font-bold mt-4 hover:underline"
                      >
                        Get Directions <ArrowRight size={16} />
                      </a>
                    </div>
                  </div>

                  <div className="flex gap-6">
                    <div className="w-12 h-12 bg-white shadow-sm rounded-2xl flex items-center justify-center text-primary flex-shrink-0">
                      <Clock size={24} />
                    </div>
                    <div className="flex-grow">
                      <h4 className="font-bold text-slate-900 mb-4">Opening Hours</h4>
                      <div className="grid grid-cols-2 gap-y-2 text-sm">
                        <span className="text-slate-500">Mon - Sat</span>
                        <span className="text-slate-900 font-semibold text-right">10:30 am – 9:00 pm</span>
                        <span className="text-slate-500">Sunday</span>
                        <span className="text-slate-900 font-semibold text-right">10:30 am – 9:00 pm</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="lg:w-1/2 h-[400px] lg:h-auto relative">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3804.887019808453!2d78.4682054!3d17.5097453!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9037435f3073%3A0x647182245e9f898a!2sVijetha%20Dental!5e0!3m2!1sen!2sin!4v1712290000000!5m2!1sen!2sin" 
                  className="w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-1000"
                  allowFullScreen 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section-padding bg-primary relative overflow-hidden">
        {/* Decorative Circles */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/20 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h2 className="font-display text-4xl md:text-6xl font-bold mb-8">Ready for a Brighter Smile?</h2>
            <p className="text-xl text-white/80 mb-12 max-w-2xl mx-auto">
              Book your appointment today and experience the gentle, professional care at Vijetha Dental.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
              <a 
                href={`tel:${CLINIC_INFO.phone.replace(/\s/g, '')}`}
                className="bg-white text-primary p-8 rounded-3xl flex items-center gap-6 hover:scale-105 transition-transform shadow-2xl"
              >
                <div className="w-16 h-16 bg-primary-light rounded-2xl flex items-center justify-center">
                  <Phone size={32} />
                </div>
                <div className="text-left">
                  <p className="text-sm font-bold uppercase tracking-widest opacity-60 mb-1">Call Us</p>
                  <p className="text-2xl font-bold">{CLINIC_INFO.phone}</p>
                </div>
              </a>

              <a 
                href={`https://wa.me/${CLINIC_INFO.whatsapp.replace(/\s/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-500 text-white p-8 rounded-3xl flex items-center gap-6 hover:scale-105 transition-transform shadow-2xl"
              >
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
                  <MessageCircle size={32} />
                </div>
                <div className="text-left">
                  <p className="text-sm font-bold uppercase tracking-widest opacity-60 mb-1">WhatsApp</p>
                  <p className="text-2xl font-bold">{CLINIC_INFO.whatsapp}</p>
                </div>
              </a>
            </div>

            <div className="flex flex-wrap justify-center gap-8 text-white/60">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={20} className="text-accent" />
                <span className="font-medium">Painless Procedures</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={20} className="text-accent" />
                <span className="font-medium">Expert Doctors</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={20} className="text-accent" />
                <span className="font-medium">Modern Equipment</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-white pt-20 pb-10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
            <div className="col-span-1 lg:col-span-1">
              <div className="flex items-center gap-3 mb-6">
                <div 
                  className="w-10 h-10 rounded-lg overflow-hidden cursor-pointer bg-white flex items-center justify-center p-0.5" 
                  onClick={() => setIsAdminView(true)}
                >
                  <img 
                    src="https://lh3.googleusercontent.com/d/1YUtEozBpiar93sFZyVVL8ExQex6wSlct" 
                    alt="Vijetha Dental Logo" 
                    className="w-full h-full object-contain"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                      const parent = (e.target as HTMLImageElement).parentElement;
                      if (parent) {
                        parent.innerHTML = '<div class="w-full h-full bg-primary text-white flex items-center justify-center font-bold text-sm">V</div>';
                      }
                    }}
                  />
                </div>
                <span className="font-display font-bold text-xl tracking-tight">Vijetha Dental</span>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed mb-8">
                Your trusted partner for comprehensive dental care in Hyderabad. We are committed to providing gentle, high-quality treatments for the whole family.
              </p>
              <div className="flex gap-4">
                {[Facebook, Instagram, Twitter].map((Icon, i) => (
                  <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors">
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-bold mb-6">Quick Links</h4>
              <ul className="space-y-4 text-sm text-slate-500">
                {navLinks.map(link => (
                  <li key={link.name}>
                    <a href={link.href} className="hover:text-primary transition-colors">{link.name}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6">Services</h4>
              <ul className="space-y-4 text-sm text-slate-500">
                {SERVICES.slice(0, 5).map(s => (
                  <li key={s.title}>
                    <a href="#services" className="hover:text-primary transition-colors">{s.title}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6">Contact Info</h4>
              <ul className="space-y-4 text-sm text-slate-500">
                <li className="flex gap-3">
                  <MapPin size={18} className="text-primary flex-shrink-0" />
                  <span>{CLINIC_INFO.address}</span>
                </li>
                <li className="flex gap-3">
                  <Phone size={18} className="text-primary flex-shrink-0" />
                  <span>{CLINIC_INFO.phone}</span>
                </li>
                <li className="flex gap-3">
                  <Clock size={18} className="text-primary flex-shrink-0" />
                  <span>Open Daily: 10:30 am – 9 pm</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-slate-600 uppercase tracking-widest font-bold">
            <p>© {new Date().getFullYear()} Vijetha Dental. All Rights Reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a 
        href={`https://wa.me/${CLINIC_INFO.whatsapp.replace(/\s/g, '')}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 bg-green-500 text-white w-16 h-16 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform group"
      >
        <MessageCircle size={32} />
        <span className="absolute right-full mr-4 bg-white text-slate-900 px-4 py-2 rounded-xl text-sm font-bold shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Chat with us
        </span>
      </a>
    </div>
  );
}