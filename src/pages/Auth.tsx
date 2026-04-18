import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { User, Mail, Lock, ArrowRight, Chrome } from 'lucide-react';

const Auth = ({ setIsLoggedIn }: { setIsLoggedIn: (v: boolean) => void }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });
  const navigate = useNavigate();

  const handleAuth = () => {
    // Basic validation for demo purposes
    if (!isLogin && !formData.name) {
      alert('Please enter your full name');
      return;
    }
    if (!formData.email || !formData.password) {
      alert('Please enter your email and password');
      return;
    }

    localStorage.setItem('isLoggedIn', 'true');
    setIsLoggedIn(true);
    navigate('/');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleAuth();
  };

  return (
    <div className="min-h-screen flex items-center justify-center pt-24 pb-12 px-6 relative overflow-hidden">
      {/* Background with Kashi Vibe */}
      <div className="absolute inset-0 z-0 bg-[#1a1a1a]">
        <img 
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Ahilya_Ghat_by_the_Ganges%2C_Varanasi.jpg/1280px-Ahilya_Ghat_by_the_Ganges%2C_Varanasi.jpg" 
          alt="Varanasi Sunset" 
          className="w-full h-full object-cover opacity-40 blur-[2px]"
          
          
        />
        <div className="absolute inset-0 bg-bg/60" />
      </div>

      <div className="max-w-md w-full relative z-10">
        <div className="card backdrop-blur-md bg-card/70 border-white/5 p-8 md:p-12">
          <div className="text-center mb-12">
            <span className="text-accent text-[10px] uppercase tracking-[0.3em] font-bold mb-2 block">Guest Portal</span>
            <h1 className="text-4xl font-light mb-4">{isLogin ? 'Welcome Back' : 'Create Account'}</h1>
            <p className="text-text-muted text-sm">
              {isLogin ? 'Access your bookings and preferences.' : 'Join us for a premium experience in Banaras.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {!isLogin && (
              <div className="input-group">
                <label>Full Name</label>
                <div className="relative">
                  <User className="absolute left-0 top-1/2 -translate-y-1/2 text-text-muted" size={16} />
                  <input 
                    type="text" 
                    placeholder="John Doe" 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-transparent border-b border-border pl-8 py-2 focus:border-accent transition-colors outline-none" 
                  />
                </div>
              </div>
            )}
            <div className="input-group">
              <label>Email Address</label>
              <div className="relative">
                <Mail className="absolute left-0 top-1/2 -translate-y-1/2 text-text-muted" size={16} />
                <input 
                  type="email" 
                  placeholder="email@example.com" 
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-transparent border-b border-border pl-8 py-2 focus:border-accent transition-colors outline-none" 
                />
              </div>
            </div>
            <div className="input-group">
              <label>Password</label>
              <div className="relative">
                <Lock className="absolute left-0 top-1/2 -translate-y-1/2 text-text-muted" size={16} />
                <input 
                  type="password" 
                  placeholder="••••••••" 
                  required
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full bg-transparent border-b border-border pl-8 py-2 focus:border-accent transition-colors outline-none" 
                />
              </div>
            </div>
            
            {isLogin && (
              <div className="text-right">
                <a href="#" className="text-[10px] uppercase tracking-widest text-accent hover:underline">Forgot Password?</a>
              </div>
            )}

            <button 
              type="submit" 
              onClick={() => console.log('Sign In clicked')}
              className="btn-primary w-full py-4 flex items-center justify-center gap-2"
            >
              {isLogin ? 'Sign In' : 'Create Account'} <ArrowRight size={18} />
            </button>
          </form>

          <div className="mt-10 pt-10 border-t border-border">
            <p className="text-[10px] uppercase tracking-[0.2em] text-text-muted text-center mb-6">Or continue with</p>
            <button 
              onClick={handleAuth}
              className="w-full flex items-center justify-center gap-2 py-3 border border-border rounded-lg hover:bg-white/5 transition-colors"
            >
              <Chrome size={18} /> <span className="text-[10px] uppercase tracking-widest">Google</span>
            </button>
          </div>
        </div>

        <p className="mt-8 text-center text-sm text-text-muted">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
          <button 
            onClick={() => setIsLogin(!isLogin)}
            className="text-accent font-bold hover:underline"
          >
            {isLogin ? 'Sign Up' : 'Sign In'}
          </button>
        </p>
      </div>
    </div>
  );
};

export default Auth;
