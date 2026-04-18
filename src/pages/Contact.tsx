import React from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Clock, Instagram, Facebook, Twitter } from 'lucide-react';

const Contact = () => {
  return (
    <div className="pt-20">
      {/* Hero Header */}
      <section className="relative h-[40vh] flex items-center justify-center overflow-hidden px-6 mb-16">
        <div className="absolute inset-0 z-0 bg-[#1a1a1a]">
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Dasaswamedh_ghat-varanasi_india-andres_larin.jpg/1280px-Dasaswamedh_ghat-varanasi_india-andres_larin.jpg" 
            alt="Varanasi Ghats" 
            className="w-full h-full object-cover opacity-50"
            
            
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg to-transparent" />
        </div>
        <div className="text-center relative z-10 pt-12">
          <span className="text-accent text-[10px] uppercase tracking-[0.3em] font-bold mb-2 block">Get In Touch</span>
          <h1 className="text-4xl md:text-7xl font-light">Contact Us</h1>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 pb-24">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                { icon: <Phone className="text-accent" />, title: "Call Us", detail: "+91 98765 43210", sub: "24/7 Concierge Service" },
                { icon: <Mail className="text-accent" />, title: "Email Us", detail: "contact@priimeresidencv.com", sub: "Response within 24 hours" },
                { icon: <MapPin className="text-accent" />, title: "Visit Us", detail: "Dashashwamedh Ghat Road", sub: "Varanasi, Uttar Pradesh" },
                { icon: <Clock className="text-accent" />, title: "Check-in/out", detail: "12:00 PM / 11:00 AM", sub: "Early check-in on request" }
              ].map((item, i) => (
                <div key={i} className="card p-8">
                  <div className="mb-4">{item.icon}</div>
                  <h3 className="text-sm uppercase tracking-widest font-bold mb-2">{item.title}</h3>
                  <p className="text-lg mb-1">{item.detail}</p>
                  <p className="text-xs text-text-muted uppercase tracking-widest">{item.sub}</p>
                </div>
              ))}
            </div>

            <div className="card p-8">
              <h3 className="text-sm uppercase tracking-widest font-bold mb-6">Follow Our Journey</h3>
              <div className="flex gap-6">
                <a href="#" className="p-3 rounded-full bg-accent/10 text-accent hover:bg-accent hover:text-bg transition-all"><Instagram size={20} /></a>
                <a href="#" className="p-3 rounded-full bg-accent/10 text-accent hover:bg-accent hover:text-bg transition-all"><Facebook size={20} /></a>
                <a href="#" className="p-3 rounded-full bg-accent/10 text-accent hover:bg-accent hover:text-bg transition-all"><Twitter size={20} /></a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="card p-8 md:p-12 shadow-2xl border-accent/20">
            <h2 className="text-3xl font-light mb-8 flex items-center gap-3">
              <span className="w-12 h-[1px] bg-accent" />
              Send a Message
            </h2>
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                alert('Message sent successfully!');
                (e.target as HTMLFormElement).reset();
              }}
              className="space-y-10"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-2 group">
                  <label className="text-[10px] uppercase tracking-[0.3em] text-accent font-bold block ml-1 transition-all group-focus-within:text-white">Your Name</label>
                  <div className="relative border-b border-border focus-within:border-accent transition-all duration-300">
                    <input type="text" required placeholder="Ex: Rahul Sharma" className="w-full bg-transparent py-3 px-1 outline-none text-base placeholder:text-text-muted/30" />
                  </div>
                </div>
                <div className="space-y-2 group">
                  <label className="text-[10px] uppercase tracking-[0.3em] text-accent font-bold block ml-1 transition-all group-focus-within:text-white">Email Address</label>
                  <div className="relative border-b border-border focus-within:border-accent transition-all duration-300">
                    <input type="email" required placeholder="name@luxury.com" className="w-full bg-transparent py-3 px-1 outline-none text-base placeholder:text-text-muted/30" />
                  </div>
                </div>
              </div>

              <div className="space-y-2 group">
                <label className="text-[10px] uppercase tracking-[0.3em] text-accent font-bold block ml-1 transition-all group-focus-within:text-white">Inquiry Subject</label>
                <div className="relative border-b border-border focus-within:border-accent transition-all duration-300">
                  <select required className="w-full bg-transparent py-3 px-1 outline-none text-base appearance-none cursor-pointer font-medium text-accent">
                    <option value="" className="bg-card text-text-muted italic">-- Select Inquiry Subject --</option>
                    <option className="bg-card text-text">General Room Inquiry</option>
                    <option className="bg-card text-text">Booking Modification</option>
                    <option className="bg-card text-text">Spiritual Retreat / Wellness Package</option>
                    <option className="bg-card text-text">Group Event & Fine Dining</option>
                    <option className="bg-card text-text">Feedback & Suggestions</option>
                  </select>
                  <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none opacity-50">
                    <div className="w-2 h-2 border-r-2 border-b-2 border-accent rotate-45" />
                  </div>
                </div>
              </div>

              <div className="space-y-2 group">
                <label className="text-[10px] uppercase tracking-[0.3em] text-accent font-bold block ml-1 transition-all group-focus-within:text-white">Your Message</label>
                <div className="relative border-b border-border focus-within:border-accent transition-all duration-300">
                  <textarea required rows={4} placeholder="How can we assist you in your Kashi journey?" className="w-full bg-transparent py-3 px-1 outline-none text-base placeholder:text-text-muted/30 resize-none" />
                </div>
              </div>

              <button type="submit" className="btn-primary w-full py-5 text-sm shadow-xl shadow-accent/10 active:shadow-none hover:-translate-y-1 transition-all duration-300">
                Submit Inquiry
              </button>
            </form>
          </div>
        </div>

        {/* Map */}
        <div className="mt-24 h-[500px] rounded-3xl overflow-hidden border border-border grayscale hover:grayscale-0 transition-all duration-700">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3606.812658332152!2d83.00845331501168!3d25.30761198384566!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x398e2df8d7e0f8f7%3A0x8e8e8e8e8e8e8e8e!2sDashashwamedh%20Ghat!5e0!3m2!1sen!2sin!4v1634567890123!5m2!1sen!2sin" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
};

export default Contact;
