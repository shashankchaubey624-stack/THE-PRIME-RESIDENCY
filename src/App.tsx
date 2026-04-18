import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Hotel, User, LogOut, ShoppingBag, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Home from './pages/Home';
import Rooms from './pages/Rooms';
import Packages from './pages/Packages';
import Dining from './pages/Dining';
import Booking from './pages/Booking';
import Contact from './pages/Contact';
import Auth from './pages/Auth';
import Admin from './pages/Admin';

const Navbar = ({ isLoggedIn, setIsLoggedIn }: { isLoggedIn: boolean, setIsLoggedIn: (v: boolean) => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    setIsLoggedIn(false);
    navigate('/');
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Rooms', path: '/rooms' },
    { name: 'Dining', path: '/dining' },
    { name: 'Wellness', path: '/packages' },
    { name: 'Contact', path: '/contact' },
  ];

  const handleBack = () => {
    // If we have history in the current session, go back. 
    // Otherwise fallback to home to prevent "not working" on direct entry.
    if (window.history.state && window.history.state.idx > 0) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-bg/95 backdrop-blur-md border-b border-border py-4 shadow-lg' : 'bg-gradient-to-b from-bg/95 via-bg/70 to-transparent pt-6 pb-8'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2 md:gap-4 min-w-0">
          {location.pathname !== '/' && (
            <button 
              onClick={handleBack}
              className="p-2 shrink-0 rounded-full border border-border text-text-muted hover:text-accent hover:border-accent transition-all group"
              aria-label="Go Back"
              title="Go Back"
            >
              <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
            </button>
          )}
          <Link to="/" className="flex flex-col min-w-0 drop-shadow-md">
            <span className="text-lg md:text-2xl font-bold tracking-widest text-accent uppercase truncate drop-shadow-sm">THE PRIIME RESIDENCY</span>
            <span className="text-[8px] md:text-[10px] text-text/90 font-medium tracking-[0.2em] uppercase -mt-1 truncate">Premium Stay in Varanasi</span>
          </Link>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-xs font-semibold uppercase tracking-widest transition-all hover:text-accent drop-shadow-md ${location.pathname === link.path ? 'text-accent border-b border-accent pb-1' : 'text-text/90'}`}
            >
              {link.name}
            </Link>
          ))}
          {isLoggedIn ? (
            <button onClick={handleLogout} className="p-2 text-text/90 hover:text-accent transition-colors flex items-center gap-2 drop-shadow-md">
              <LogOut size={20} /> <span className="text-[10px] font-semibold uppercase tracking-widest hidden lg:inline">Logout</span>
            </button>
          ) : (
            <Link to="/auth" className="p-2 text-text/90 hover:text-accent transition-colors drop-shadow-md">
              <User size={20} />
            </Link>
          )}
          <Link to="/booking" className="btn-primary text-xs py-2 px-6 font-semibold shadow-lg shadow-black/20">Book Now</Link>
        </nav>

        {/* Mobile Toggle */}
        <button className="md:hidden text-text drop-shadow-md hover:text-accent transition-colors" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-card border-b border-border p-6 md:hidden flex flex-col gap-4"
          >
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`text-sm uppercase tracking-widest ${location.pathname === link.path ? 'text-accent' : 'text-text/70'}`}
              >
                {link.name}
              </Link>
            ))}
            <div className="flex flex-col gap-4 pt-4 border-t border-border">
              {isLoggedIn ? (
                <button 
                  onClick={() => {
                    handleLogout();
                    setIsOpen(false);
                  }} 
                  className="flex items-center gap-2 text-sm text-text/70"
                >
                  <LogOut size={18} /> Logout
                </button>
              ) : (
                <Link to="/auth" onClick={() => setIsOpen(false)} className="flex items-center gap-2 text-sm text-text/70">
                  <User size={18} /> Account
                </Link>
              )}
              <Link to="/booking" onClick={() => setIsOpen(false)} className="btn-primary text-xs w-full text-center">Book Now</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

const Footer = () => (
  <footer className="bg-card border-t border-border py-12 px-6">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
      <div className="col-span-1 md:col-span-2">
        <Link to="/" className="flex flex-col mb-6">
          <span className="text-2xl font-bold tracking-widest text-accent uppercase">THE PRIIME RESIDENCY</span>
          <span className="text-[10px] text-text-muted tracking-[0.2em] uppercase -mt-1">Premium Stay in Varanasi</span>
        </Link>
        <p className="text-text-muted text-sm max-w-md leading-relaxed">
          Experience the ancient soul of Banaras with modern luxury. From our premium 5-star suites to budget-friendly 2-star stays, we welcome every soul to THE PRIIME RESIDENCY.
        </p>
      </div>
      <div>
        <h4 className="text-accent text-xs uppercase tracking-widest font-bold mb-6">Quick Links</h4>
        <ul className="flex flex-col gap-4 text-sm text-text-muted">
          <li><Link to="/rooms" className="hover:text-accent transition-colors">Rooms & Suites</Link></li>
          <li><Link to="/dining" className="hover:text-accent transition-colors">Dining & Menu</Link></li>
          <li><Link to="/packages" className="hover:text-accent transition-colors">Wellness</Link></li>
          <li><Link to="/contact" className="hover:text-accent transition-colors">Location & Map</Link></li>
        </ul>
      </div>
      <div>
        <h4 className="text-accent text-xs uppercase tracking-widest font-bold mb-6">Contact</h4>
        <ul className="flex flex-col gap-4 text-sm text-text-muted">
          <li>Dashashwamedh Ghat Road, Banaras</li>
          <li>+91 98765 43210</li>
          <li>contact@priimeresidencv.com</li>
        </ul>
      </div>
    </div>
    <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-text-muted uppercase tracking-widest">
      <span>© 2024 THE PRIIME RESIDENCY. All rights reserved.</span>
      <div className="flex gap-6">
        <Link to="/admin" className="hover:text-accent transition-colors">Admin Panel</Link>
        <a href="#" className="hover:text-accent transition-colors">Privacy Policy</a>
        <a href="#" className="hover:text-accent transition-colors">Terms of Service</a>
      </div>
    </div>
  </footer>
);

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const authStatus = localStorage.getItem('isLoggedIn');
    if (authStatus === 'true') setIsLoggedIn(true);
  }, []);

  return (
    <Router>
      <div className="min-h-screen bg-bg flex flex-col">
        <Navbar isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/rooms" element={<Rooms />} />
            <Route path="/packages" element={<Packages />} />
            <Route path="/dining" element={<Dining />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/auth" element={<Auth setIsLoggedIn={setIsLoggedIn} />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
