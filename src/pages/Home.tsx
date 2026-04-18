import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Star, MapPin, Coffee, ShieldCheck, Waves } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROOMS } from '../data';

const Home = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden px-6">
        <div className="absolute inset-0 z-0 bg-[#1a1a1a]">
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Ahilya_Ghat_by_the_Ganges%2C_Varanasi.jpg/1280px-Ahilya_Ghat_by_the_Ganges%2C_Varanasi.jpg" 
            alt="Golden Kashi Ghats and Ganga" 
            className="w-full h-full object-cover opacity-60"
            
            
          />
          <div className="absolute inset-0 bg-bg/40 z-[1]" />
          <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent z-[2]" />
        </div>

        <div className="max-w-7xl mx-auto w-full relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <span className="text-accent text-xs uppercase tracking-[0.4em] font-bold mb-4 block">Sarvavidya ki Rajdhani — The Eternal City</span>
            <h1 className="text-5xl md:text-8xl font-light mb-6 leading-tight break-words">
              Ethereal Luxury <br />
              In the Heart of <br />
              <span className="text-accent italic block">Avimukta Kashi</span>
            </h1>
            <p className="text-text-muted text-lg mb-10 max-w-xl leading-relaxed font-sans">
              Discover the divine serenity of the oldest living city. At THE PRIIME RESIDENCY, we blend the timeless heritage of Banaras with bespoke luxury, offering a gateway to the sacred Ganges and the spiritual soul of India.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/rooms" className="btn-primary flex items-center gap-2">
                Explore Rooms <ArrowRight size={18} />
              </Link>
              <Link to="/booking" className="px-8 py-3 border border-border rounded-lg text-xs uppercase tracking-widest hover:bg-white/5 transition-colors">
                Pre-Book Now
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Booking Widget (Quick) */}
      <section className="px-6 -mt-16 relative z-20">
        <div className="max-w-7xl mx-auto">
          <div className="bg-card border border-border rounded-2xl p-6 md:p-8 shadow-2xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 items-end">
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-accent font-bold block ml-1">Check In</label>
              <div className="relative border-b border-border focus-within:border-accent transition-colors">
                <input type="date" className="w-full bg-transparent py-2 px-1 outline-none cursor-pointer text-sm" defaultValue="2024-10-24" />
              </div>
            </div>
            <div className="space-y-2 sm:border-l border-border sm:pl-8">
              <label className="text-[10px] uppercase tracking-widest text-accent font-bold block ml-1">Check Out</label>
              <div className="relative border-b border-border focus-within:border-accent transition-colors">
                <input type="date" className="w-full bg-transparent py-2 px-1 outline-none cursor-pointer text-sm" defaultValue="2024-10-27" />
              </div>
            </div>
            <div className="space-y-2 lg:border-l border-border lg:pl-8">
              <label className="text-[10px] uppercase tracking-widest text-accent font-bold block ml-1">Room Category</label>
              <div className="relative border-b border-border focus-within:border-accent transition-colors">
                <select className="w-full bg-transparent py-2 px-1 outline-none cursor-pointer text-sm appearance-none">
                  <option className="bg-card">Luxury 5-Star Suite</option>
                  <option className="bg-card">Premium 3-Star Room</option>
                  <option className="bg-card">Comfort 2-Star Stay</option>
                </select>
              </div>
            </div>
            <Link to="/booking" className="btn-primary flex items-center justify-center gap-2 h-12 w-full mt-4 sm:mt-0">
              Check Availability
            </Link>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-accent text-[10px] uppercase tracking-[0.3em] font-bold mb-2 block">Our Services</span>
            <h2 className="text-3xl md:text-5xl font-light">Premium Amenities</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <Waves className="text-accent" />, title: "Ganga View", desc: "Wake up to the serene view of the holy river Ganges from your balcony." },
              { icon: <Coffee className="text-accent" />, title: "Fine Dining", desc: "Savor authentic Banarasi flavors and international cuisines at our restaurant." },
              { icon: <ShieldCheck className="text-accent" />, title: "Safe Stay", desc: "Your safety is our priority with 24/7 security and premium hygiene standards." }
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="card text-center flex flex-col items-center"
              >
                <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mb-6">
                  {item.icon}
                </div>
                <h3 className="text-xl mb-4">{item.title}</h3>
                <p className="text-text-muted text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Rooms */}
      <section className="py-24 bg-card/30 border-y border-border px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <span className="text-accent text-[10px] uppercase tracking-[0.3em] font-bold mb-2 block">Accommodations</span>
              <h2 className="text-3xl md:text-5xl font-light">Featured Rooms</h2>
            </div>
            <Link to="/rooms" className="text-accent text-xs uppercase tracking-widest flex items-center gap-2 hover:gap-4 transition-all">
              View All Rooms <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {ROOMS.slice(0, 3).map((room) => (
              <div key={room.id} className="group cursor-pointer">
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl mb-6">
                  <img 
                    src={room.image} 
                    alt={room.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    
                    
                  />
                  <div className="absolute top-4 left-4 bg-bg/80 backdrop-blur-md px-3 py-1 rounded-full text-[10px] uppercase tracking-widest text-accent border border-accent/20">
                    {room.category}
                  </div>
                </div>
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-light group-hover:text-accent transition-colors">{room.name}</h3>
                  <span className="text-accent font-bold">₹{room.price.toLocaleString()}</span>
                </div>
                <p className="text-text-muted text-xs uppercase tracking-widest">Per Night</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-accent text-[10px] uppercase tracking-[0.3em] font-bold mb-2 block">Testimonials</span>
            <h2 className="text-3xl md:text-5xl font-light">Guest Experiences</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { name: "Rahul Sharma", text: "The view of the Ganges from the Royal Suite is breathtaking. Truly a premium experience in Banaras.", rating: 5 },
              { name: "Anjali Gupta", text: "Exceptional service and very clean rooms. The food was authentic and delicious. Highly recommended!", rating: 5 }
            ].map((t, i) => (
              <div key={i} className="card relative">
                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, i) => <Star key={i} size={14} className="fill-accent text-accent" />)}
                </div>
                <p className="text-lg italic text-text/90 mb-6">"{t.text}"</p>
                <div className="flex items-center gap-4">
                  <img 
                    src={`https://i.pravatar.cc/150?u=${t.name}`} 
                    alt={t.name}
                    className="w-10 h-10 rounded-full object-cover border border-accent/30"
                    referrerPolicy="no-referrer"
                  />
                  <span className="text-sm font-bold uppercase tracking-widest">{t.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Immersive Cultural Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0 bg-fixed bg-cover bg-center" style={{ backgroundImage: 'url(https://upload.wikimedia.org/wikipedia/commons/b/b9/Varanasiganga.jpg)' }}>
          <div className="absolute inset-0 bg-bg/60 backdrop-blur-[2px]" />
        </div>
        <div className="relative z-10 text-center px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <h2 className="text-4xl md:text-7xl font-light mb-6 text-accent italic">The Soul of the Eternal City</h2>
            <p className="max-w-2xl mx-auto text-text/80 text-lg md:text-xl leading-relaxed">
              "Banaras is older than history, older than tradition, older even than legend, and looks twice as old as all of them put together."
            </p>
            <div className="mt-8 text-xs uppercase tracking-[0.5em] text-accent font-bold">— Mark Twain</div>
          </motion.div>
        </div>
      </section>

      {/* Location Footer */}
      <section className="py-24 px-6 border-t border-border">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="max-w-md">
            <h2 className="text-3xl font-light mb-6">Visit Us in Banaras</h2>
            <p className="text-text-muted mb-8 leading-relaxed">
              Located on the Dashashwamedh Ghat Road, we are in the heart of the city's spiritual and cultural life.
            </p>
            <div className="flex items-center gap-4 text-accent">
              <MapPin size={24} />
              <span className="text-sm uppercase tracking-widest font-bold">Dashashwamedh Ghat Road, Banaras</span>
            </div>
          </div>
          <div className="w-full md:w-1/2 aspect-video rounded-2xl overflow-hidden border border-border grayscale hover:grayscale-0 transition-all duration-500">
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
      </section>
    </div>
  );
};

export default Home;
