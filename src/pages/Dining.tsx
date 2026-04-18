import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FOOD_MENU } from '../data';
import { ShoppingBag, Plus, Minus } from 'lucide-react';

const Dining = () => {
  const [activeCategory, setActiveCategory] = useState<'All' | 'Indian' | 'Continental' | 'Beverages' | 'Desserts'>('All');
  const [cart, setCart] = useState<Record<string, number>>({});

  const filteredMenu = activeCategory === 'All' ? FOOD_MENU : FOOD_MENU.filter(item => item.category === activeCategory);

  const addToCart = (id: string) => {
    setCart(prev => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => {
      const newCart = { ...prev };
      if (newCart[id] > 1) newCart[id]--;
      else delete newCart[id];
      return newCart;
    });
  };

  const totalItems: number = (Object.values(cart) as number[]).reduce((a: number, b: number) => a + b, 0);
  const totalPrice: number = (Object.entries(cart) as [string, number][]).reduce((total: number, [_, qty]: [string, number]) => {
    const item = FOOD_MENU.find(f => f.id === _);
    return total + (item?.price || 0) * qty;
  }, 0);

  const handlePlaceOrder = () => {
    alert('Room service order placed successfully! Your food will arrive in 20-30 minutes.');
    setCart({});
  };

  return (
    <div className="pt-20">
      {/* Hero Header */}
      <section className="relative h-[40vh] flex items-center justify-center overflow-hidden px-6 mb-16">
        <div className="absolute inset-0 z-0 bg-[#1a1a1a]">
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/f/ff/Kashi_Vishwanath.jpg" 
            alt="Varanasi Heritage Dining" 
            className="w-full h-full object-cover opacity-50"
            
            
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg to-transparent" />
        </div>
        <div className="text-center relative z-10 pt-12">
          <span className="text-accent text-[10px] uppercase tracking-[0.3em] font-bold mb-2 block">Gastronomy</span>
          <h1 className="text-4xl md:text-7xl font-light">Signature Dining</h1>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 pb-24">
        <div className="text-center mb-16 px-6">
          <p className="text-text-muted max-w-2xl mx-auto">
            Experience a culinary journey through the flavors of Banaras and beyond. Order directly to your room or join us at our rooftop restaurant.
          </p>
        </div>

        {/* Categories */}
        <div className="flex justify-center gap-4 mb-16 flex-wrap">
          {['All', 'Indian', 'Continental', 'Beverages', 'Desserts'].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat as any)}
              className={`px-6 py-2 rounded-full text-[10px] uppercase tracking-widest transition-all border ${activeCategory === cat ? 'bg-accent text-bg border-accent' : 'border-border text-text-muted hover:border-accent'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {filteredMenu.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="card group overflow-hidden p-0"
            >
              <div className="aspect-video overflow-hidden">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"   />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-light">{item.name}</h3>
                  <span className="text-accent font-bold">₹{item.price}</span>
                </div>
                <p className="text-text-muted text-xs mb-6 leading-relaxed">{item.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-widest text-text-muted">{item.category}</span>
                  {cart[item.id] ? (
                    <div className="flex items-center gap-4 bg-accent/10 rounded-lg px-3 py-1">
                      <button onClick={() => removeFromCart(item.id)} className="text-accent hover:scale-110 transition-transform"><Minus size={16} /></button>
                      <span className="text-accent font-bold">{cart[item.id]}</span>
                      <button onClick={() => addToCart(item.id)} className="text-accent hover:scale-110 transition-transform"><Plus size={16} /></button>
                    </div>
                  ) : (
                    <button 
                      onClick={() => addToCart(item.id)}
                      className="p-2 rounded-lg bg-accent/10 text-accent hover:bg-accent hover:text-bg transition-all"
                    >
                      <Plus size={20} />
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Cart Bar */}
        <AnimatePresence>
          {totalItems > 0 && (
            <motion.div
              initial={{ y: 100 }}
              animate={{ y: 0 }}
              exit={{ y: 100 }}
              className="fixed bottom-8 left-6 right-6 z-40 flex justify-center"
            >
              <div className="bg-accent text-bg px-8 py-4 rounded-2xl shadow-2xl flex items-center gap-12 max-w-2xl w-full justify-between">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <ShoppingBag size={24} />
                    <span className="absolute -top-2 -right-2 bg-bg text-accent text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border border-accent">
                      {totalItems}
                    </span>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest font-bold opacity-70">Room Service Order</p>
                    <p className="text-lg font-bold">Total: ₹{totalPrice.toLocaleString()}</p>
                  </div>
                </div>
                <button 
                  onClick={handlePlaceOrder}
                  className="bg-bg text-accent px-8 py-2 rounded-lg text-xs uppercase tracking-widest font-bold hover:scale-105 transition-transform"
                >
                  Place Order
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Dining;
