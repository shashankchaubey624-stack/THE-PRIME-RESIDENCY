import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Star, Wifi, Tv, Coffee, Wind, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROOMS } from '../data';

const Rooms = () => {
  const [filter, setFilter] = useState<'All' | '2-Star' | '3-Star' | '5-Star'>('All');

  const filteredRooms = filter === 'All' ? ROOMS : ROOMS.filter(r => r.category === filter);

  return (
    <div className="pt-20">
      {/* Hero Header */}
      <section className="relative h-[40vh] flex items-center justify-center overflow-hidden px-6 mb-16">
        <div className="absolute inset-0 z-0 bg-[#1a1a1a]">
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Dasaswamedh_ghat-varanasi_india-andres_larin.jpg/1280px-Dasaswamedh_ghat-varanasi_india-andres_larin.jpg" 
            alt="Kashi Heritage Rooms" 
            className="w-full h-full object-cover opacity-50"
            
            
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg to-transparent" />
        </div>
        <div className="text-center relative z-10 pt-12">
          <span className="text-accent text-[10px] uppercase tracking-[0.3em] font-bold mb-2 block">Our Accommodations</span>
          <h1 className="text-4xl md:text-7xl font-light">Rooms & Suites</h1>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 pb-24">
        <div className="text-center mb-16 px-6">
          <p className="text-text-muted max-w-2xl mx-auto">
            From budget-friendly nests to royal heritage suites, find the perfect space for your stay in the holy city.
          </p>
        </div>

        {/* Filters */}
        <div className="flex justify-center gap-4 mb-16 flex-wrap">
          {['All', '5-Star', '3-Star', '2-Star'].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat as any)}
              className={`px-6 py-2 rounded-full text-[10px] uppercase tracking-widest transition-all border ${filter === cat ? 'bg-accent text-bg border-accent' : 'border-border text-text-muted hover:border-accent'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Rooms Grid */}
        <div className="grid grid-cols-1 gap-16">
          {filteredRooms.map((room, index) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 items-center`}
            >
              <div className="w-full md:w-1/2 aspect-[4/3] rounded-3xl overflow-hidden border border-border">
                <img src={room.image} alt={room.name} className="w-full h-full object-cover"   />
              </div>
              <div className="w-full md:w-1/2">
                <div className="flex items-center gap-2 mb-4">
                  <span className={`px-3 py-1 rounded-full text-[10px] uppercase tracking-widest border ${room.category === '5-Star' ? 'border-accent text-accent' : 'border-border text-text-muted'}`}>
                    {room.category}
                  </span>
                  <div className="flex gap-1">
                    {[...Array(parseInt(room.category[0]))].map((_, i) => <Star key={i} size={10} className="fill-accent text-accent" />)}
                  </div>
                </div>
                <h2 className="text-3xl md:text-4xl font-light mb-4">{room.name}</h2>
                <p className="text-text-muted mb-8 leading-relaxed">{room.description}</p>
                
                <div className="grid grid-cols-2 gap-4 mb-8">
                  {room.amenities.map((amenity, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-text/80 uppercase tracking-widest">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                      {amenity}
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-8 border-t border-border">
                  <div>
                    <span className="text-2xl font-bold text-accent">₹{room.price.toLocaleString()}</span>
                    <span className="text-[10px] text-text-muted uppercase tracking-widest ml-2">/ Night</span>
                  </div>
                  <Link to={`/booking?room=${room.id}`} className="btn-primary">
                    Book This Room
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Rooms;
