import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PACKAGES } from '../data';
import { Check, X } from 'lucide-react';
import { Package } from '../types';

const Packages = () => {
  const [selectedPkg, setSelectedPkg] = useState<Package | null>(null);

  return (
    <div className="pt-20">
      {/* Hero Header */}
      <section className="relative h-[40vh] flex items-center justify-center overflow-hidden px-6 mb-16">
        <div className="absolute inset-0 z-0 bg-[#1a1a1a]">
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/b/b9/Varanasiganga.jpg" 
            alt="Spiritual Kashi Vibe" 
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg to-transparent" />
        </div>
        <div className="text-center relative z-10 pt-12">
          <span className="text-accent text-[10px] uppercase tracking-[0.3em] font-bold mb-2 block">Enhance Your Stay</span>
          <h1 className="text-4xl md:text-7xl font-light">Wellness & Packages</h1>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 pb-24">
        <div className="text-center mb-16 px-6">
          <p className="text-text-muted max-w-2xl mx-auto">
            Make your visit to Varanasi even more memorable with our curated selection of premium services and packages. Click any option to view details.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PACKAGES.map((pkg, index) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              onClick={() => setSelectedPkg(pkg)}
              className="card group hover:border-accent transition-all duration-500 cursor-pointer overflow-hidden relative"
            >
              <div className="h-48 -mx-6 -mt-6 mb-6 overflow-hidden relative">
                {pkg.image && (
                  <img src={pkg.image} alt={pkg.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                <div className="absolute bottom-4 left-6 text-4xl group-hover:scale-110 transition-transform duration-500 drop-shadow-md">{pkg.icon}</div>
              </div>
              <h3 className="text-xl mb-2">{pkg.name}</h3>
              <p className="text-text-muted text-sm mb-6 leading-relaxed line-clamp-2">{pkg.description}</p>
              <div className="flex items-center justify-between pt-6 border-t border-border">
                <span className="text-accent font-bold">₹{pkg.price.toLocaleString()}</span>
                <span className="text-[10px] text-accent uppercase tracking-widest group-hover:underline">View Details</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Wellness Section */}
        <div className="mt-32 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="grid grid-cols-2 gap-4 h-[400px] md:h-[500px]">
            <div className="col-span-1 row-span-2 relative rounded-3xl overflow-hidden border border-border group">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/Varanasi_-_meditation_%285318000128%29.jpg/960px-Varanasi_-_meditation_%285318000128%29.jpg" 
                alt="Ghat Meditation" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg/60 to-transparent" />
              <span className="absolute bottom-4 left-4 text-xs tracking-widest uppercase font-bold text-white drop-shadow-md">Meditation</span>
            </div>
            <div className="col-span-1 row-span-1 relative rounded-3xl overflow-hidden border border-border group">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Massage_tools.jpg/960px-Massage_tools.jpg" 
                alt="Ayurvedic Therapy" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg/60 to-transparent" />
              <span className="absolute bottom-4 left-4 text-xs tracking-widest uppercase font-bold text-white drop-shadow-md">Ayurveda</span>
            </div>
            <div className="col-span-1 row-span-1 relative rounded-3xl overflow-hidden border border-border group">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/The_Sunrise_of_Yoga_at_Goa.jpg/960px-The_Sunrise_of_Yoga_at_Goa.jpg" 
                alt="Sunrise Yoga" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg/60 to-transparent" />
              <span className="absolute bottom-4 left-4 text-xs tracking-widest uppercase font-bold text-white drop-shadow-md">Yoga</span>
            </div>
          </div>
          <div>
            <span className="text-accent text-[10px] uppercase tracking-[0.3em] font-bold mb-2 block">Holistic Healing</span>
            <h2 className="text-3xl md:text-5xl font-light mb-6">Rejuvenate Your Soul</h2>
            <p className="text-text-muted mb-8 leading-relaxed">
              Step into a highly cultivated sanctuary of peace at our wellness center. Embrace the ancient science of healing with our traditional Ayurvedic treatments and guided spiritual meditation, creating a perfect balance and holistic relaxation.
            </p>
            <ul className="grid grid-cols-1 gap-4 mb-8">
              {['Vedic Ayurvedic Therapy', 'Personalized Yoga Sessions', 'Ghat Meditation Walk', 'Holistic Diet Consultation'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-sm uppercase tracking-widest text-text/80">
                  <div className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
                    <Check size={12} className="text-accent" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
            <button className="btn-primary" onClick={() => {
               const pkg = PACKAGES.find(p => p.id === 'p7');
               if(pkg) setSelectedPkg(pkg);
            }}>Book Wellness Session</button>
          </div>
        </div>
      </div>

      {/* Package Detail Modal */}
      <AnimatePresence>
        {selectedPkg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-bg/80 backdrop-blur-sm"
            onClick={() => setSelectedPkg(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-card w-full max-w-2xl rounded-2xl overflow-hidden border border-border shadow-2xl"
            >
              <div className="relative h-64 w-full bg-[#1a1a1a]">
                {selectedPkg.image && (
                  <img src={selectedPkg.image} alt={selectedPkg.name} className="w-full h-full object-cover opacity-80" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                <button 
                  onClick={() => setSelectedPkg(null)}
                  className="absolute top-4 right-4 p-2 bg-bg/50 backdrop-blur-md rounded-full text-text hover:text-accent transition-colors border border-white/10"
                >
                  <X size={20} />
                </button>
                <div className="absolute bottom-6 left-6 flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-bg/80 backdrop-blur-md flex items-center justify-center text-3xl border border-accent/20 drop-shadow-lg">
                    {selectedPkg.icon}
                  </div>
                  <div>
                    <h2 className="text-3xl font-light">{selectedPkg.name}</h2>
                    <p className="text-accent font-bold tracking-widest text-sm uppercase">₹{selectedPkg.price.toLocaleString()} / Service</p>
                  </div>
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-sm tracking-[0.2em] uppercase text-text-muted mb-4 border-b border-border pb-2">Description</h3>
                <p className="text-lg leading-relaxed text-text/90 mb-8">
                  {selectedPkg.description}
                </p>
                <button 
                  className="w-full btn-primary py-4 text-sm"
                  onClick={() => setSelectedPkg(null)}
                >
                  Add to Booking
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Packages;
