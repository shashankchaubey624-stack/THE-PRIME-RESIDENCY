import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ROOMS, PACKAGES } from '../data';
import { Check, Calendar, Users, CreditCard, ShieldCheck } from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

const Booking = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const roomId = searchParams.get('room');
  const receiptRef = useRef<HTMLDivElement>(null);
  
  const [selectedRoomId, setSelectedRoomId] = useState(roomId || ROOMS[0].id);
  const [selectedPackages, setSelectedPackages] = useState<string[]>([]);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    checkIn: '2024-10-24',
    checkOut: '2024-10-27',
    guests: '2',
    name: '',
    email: '',
    phone: '',
    specialRequests: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const selectedRoom = ROOMS.find(r => r.id === selectedRoomId)!;
  const nights = Math.max(1, Math.ceil((new Date(formData.checkOut).getTime() - new Date(formData.checkIn).getTime()) / (1000 * 60 * 60 * 24)));
  
  const packageTotal = selectedPackages.reduce((total, id) => {
    const pkg = PACKAGES.find(p => p.id === id);
    return total + (pkg?.price || 0);
  }, 0);
  
  const totalPrice = (selectedRoom.price * nights) + packageTotal;

  const togglePackage = (id: string) => {
    setSelectedPackages(prev => 
      prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]
    );
  };

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const { supabase } = await import('../lib/supabase');
      
      const { error } = await supabase
        .from('bookings')
        .insert([
          {
            room_id: selectedRoomId,
            room_name: selectedRoom.name,
            check_in: formData.checkIn,
            check_out: formData.checkOut,
            guests: formData.guests,
            user_name: formData.name,
            user_email: formData.email,
            user_phone: formData.phone,
            special_requests: formData.specialRequests,
            packages: selectedPackages.map(id => PACKAGES.find(p => p.id === id)?.name),
            total_price: totalPrice,
            status: 'pending'
          }
        ]);

      if (error) throw error;
      
      setStep(3);
    } catch (error: any) {
      console.error('Booking Error:', error);
      setSubmitError(error.message || 'Failed to confirm booking. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDownloadReceipt = async () => {
    if (!receiptRef.current) return;
    
    try {
      const canvas = await html2canvas(receiptRef.current, {
        backgroundColor: '#121212',
        scale: 2,
        logging: false,
        useCORS: true
      });
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'px',
        format: [canvas.width / 2, canvas.height / 2]
      });
      
      pdf.addImage(imgData, 'PNG', 0, 0, canvas.width / 2, canvas.height / 2);
      pdf.save(`Receipt-CB-${Math.floor(Math.random() * 100000)}.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
      // Fallback to print if PDF generation fails
      window.print();
    }
  };

  return (
    <div className="pt-20">
      {/* Hero Header */}
      <section className="relative h-[30vh] flex items-center justify-center overflow-hidden px-6 mb-12">
        <div className="absolute inset-0 z-0 bg-card">
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Dasaswamedh_ghat-varanasi_india-andres_larin.jpg/1280px-Dasaswamedh_ghat-varanasi_india-andres_larin.jpg" 
            alt="Kashi Booking Vibe" 
            className="w-full h-full object-cover opacity-30"
            
            
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg to-transparent" />
        </div>
        <div className="text-center relative z-10 pt-12">
          <span className="text-accent text-[10px] uppercase tracking-[0.3em] font-bold mb-2 block">Reservations</span>
          <h1 className="text-4xl md:text-6xl font-light">Book Your Stay</h1>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 pb-24">
        {/* Progress Bar */}
        <div className="flex justify-center mb-16">
          <div className="flex items-center gap-4">
            {[1, 2, 3].map((s) => (
              <React.Fragment key={s}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${step >= s ? 'border-accent bg-accent text-bg' : 'border-border text-text-muted'}`}>
                  {step > s ? <Check size={20} /> : s}
                </div>
                {s < 3 && <div className={`w-12 h-0.5 ${step > s ? 'bg-accent' : 'bg-border'}`} />}
              </React.Fragment>
            ))}
          </div>
        </div>

        {step === 1 && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h1 className="text-4xl font-light mb-8">Select Your Stay</h1>
              
              <div className="grid grid-cols-1 gap-6 mb-12">
                <label className="text-xs uppercase tracking-widest text-text-muted mb-2 block">Choose Room</label>
                {ROOMS.map((room) => (
                  <div 
                    key={room.id}
                    onClick={() => setSelectedRoomId(room.id)}
                    className={`card cursor-pointer transition-all flex flex-col md:flex-row gap-6 p-4 ${selectedRoomId === room.id ? 'border-accent ring-1 ring-accent' : 'hover:border-accent/50'}`}
                  >
                    <div className="w-full md:w-48 aspect-video rounded-xl overflow-hidden">
                      <img src={room.image} alt={room.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-grow">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-xl font-light">{room.name}</h3>
                        <span className="text-accent font-bold">₹{room.price.toLocaleString()}</span>
                      </div>
                      <p className="text-text-muted text-xs uppercase tracking-widest mb-4">{room.category}</p>
                      <div className="flex gap-4">
                        {room.amenities.slice(0, 3).map((a, i) => (
                          <span key={i} className="text-[10px] text-text/60 uppercase tracking-widest flex items-center gap-1">
                            <div className="w-1 h-1 rounded-full bg-accent" /> {a}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <h2 className="text-2xl font-light mb-6">Additional Packages</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {PACKAGES.map((pkg) => (
                  <div 
                    key={pkg.id}
                    onClick={() => togglePackage(pkg.id)}
                    className={`p-4 rounded-xl border cursor-pointer transition-all flex items-center gap-4 ${selectedPackages.includes(pkg.id) ? 'border-accent bg-accent/5' : 'border-border hover:border-accent/50'}`}
                  >
                    <span className="text-2xl">{pkg.icon}</span>
                    <div className="flex-grow">
                      <p className="text-sm font-bold uppercase tracking-widest">{pkg.name}</p>
                      <p className="text-[10px] text-text-muted uppercase tracking-widest">₹{pkg.price.toLocaleString()}</p>
                    </div>
                    {selectedPackages.includes(pkg.id) && <Check size={16} className="text-accent" />}
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="card sticky top-32">
                <h3 className="text-xl font-light mb-6 border-b border-border pb-4">Booking Summary</h3>
                <div className="space-y-6 mb-8">
                  <div className="flex justify-between text-sm">
                    <span className="text-text-muted uppercase tracking-widest">Room</span>
                    <span className="font-bold">{selectedRoom.name}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-text-muted uppercase tracking-widest">Duration</span>
                    <span className="font-bold">{nights} Night(s)</span>
                  </div>
                  {selectedPackages.length > 0 && (
                    <div className="space-y-2">
                      <span className="text-text-muted text-[10px] uppercase tracking-widest block">Packages</span>
                      {selectedPackages.map(id => {
                        const pkg = PACKAGES.find(p => p.id === id);
                        return (
                          <div key={id} className="flex justify-between text-xs">
                            <span>{pkg?.name}</span>
                            <span>₹{pkg?.price.toLocaleString()}</span>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
                <div className="border-t border-border pt-6 mb-8">
                  <div className="flex justify-between items-end">
                    <span className="text-text-muted uppercase tracking-widest text-xs">Total Amount</span>
                    <span className="text-3xl font-bold text-accent">₹{totalPrice.toLocaleString()}</span>
                  </div>
                </div>
                <button 
                  onClick={() => setStep(2)}
                  className="btn-primary w-full py-4"
                >
                  Continue to Details
                </button>
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl font-light mb-8 text-center">Guest Details</h1>
            <form onSubmit={handleBooking} className="card p-8 md:p-10 space-y-10 shadow-2xl border-accent/10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
                <div className="space-y-2 group">
                  <label className="text-[10px] uppercase tracking-[0.3em] text-accent font-bold block ml-1 transition-all group-focus-within:text-white">Full Name</label>
                  <div className="relative border-b border-border focus-within:border-accent transition-all duration-300">
                    <input 
                      type="text" 
                      required 
                      placeholder="John Doe"
                      className="w-full bg-transparent py-3 px-1 outline-none text-base placeholder:text-text-muted/30"
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-2 group">
                  <label className="text-[10px] uppercase tracking-[0.3em] text-accent font-bold block ml-1 transition-all group-focus-within:text-white">Email Address</label>
                  <div className="relative border-b border-border focus-within:border-accent transition-all duration-300">
                    <input 
                      type="email" 
                      required 
                      placeholder="john@example.com"
                      className="w-full bg-transparent py-3 px-1 outline-none text-base placeholder:text-text-muted/30"
                      value={formData.email}
                      onChange={e => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-2 group">
                  <label className="text-[10px] uppercase tracking-[0.3em] text-accent font-bold block ml-1 transition-all group-focus-within:text-white">Phone Number</label>
                  <div className="relative border-b border-border focus-within:border-accent transition-all duration-300">
                    <input 
                      type="tel" 
                      required 
                      placeholder="+91 98765 43210"
                      className="w-full bg-transparent py-3 px-1 outline-none text-base placeholder:text-text-muted/30"
                      value={formData.phone}
                      onChange={e => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-2 group">
                  <label className="text-[10px] uppercase tracking-[0.3em] text-accent font-bold block ml-1 transition-all group-focus-within:text-white">Number of Guests</label>
                  <div className="relative border-b border-border focus-within:border-accent transition-all duration-300">
                    <select 
                      className="w-full bg-transparent py-3 px-1 outline-none text-base appearance-none cursor-pointer font-medium text-accent"
                      value={formData.guests}
                      onChange={e => setFormData({...formData, guests: e.target.value})}
                    >
                      <option className="bg-card text-text">1 Guest</option>
                      <option className="bg-card text-text">2 Guests</option>
                      <option className="bg-card text-text">3 Guests</option>
                      <option className="bg-card text-text">4 Guests</option>
                    </select>
                    <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none opacity-50">
                      <div className="w-2 h-2 border-r-2 border-b-2 border-accent rotate-45" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="space-y-2 group">
                <label className="text-[10px] uppercase tracking-[0.3em] text-accent font-bold block ml-1 transition-all group-focus-within:text-white">Special Requests</label>
                <div className="relative border-b border-border focus-within:border-accent transition-all duration-300">
                  <textarea 
                    rows={3}
                    placeholder="Any specific requirements (e.g., extra bed, ground floor)..."
                    className="w-full bg-transparent py-3 px-1 outline-none text-base placeholder:text-text-muted/30 resize-none"
                    value={formData.specialRequests}
                    onChange={e => setFormData({...formData, specialRequests: e.target.value})}
                  />
                </div>
              </div>
              {submitError && (
                <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-500 text-sm">
                  {submitError}
                </div>
              )}
              <div className="flex gap-4 pt-8">
                <button 
                  type="button"
                  onClick={() => setStep(1)}
                  disabled={isSubmitting}
                  className="px-8 py-4 border border-border rounded-lg text-xs uppercase tracking-widest hover:bg-white/5 transition-colors disabled:opacity-50"
                >
                  Back
                </button>
                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary flex-grow py-4 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-bg border-t-transparent rounded-full animate-spin" />
                      Processing...
                    </>
                  ) : 'Confirm Reservation'}
                </button>
              </div>
            </form>
          </div>
        )}

        {step === 3 && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-2xl mx-auto text-center py-12"
          >
            <div className="w-24 h-24 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-8">
              <ShieldCheck size={48} className="text-accent" />
            </div>
            <h1 className="text-4xl font-light mb-4">Booking Confirmed!</h1>
            <p className="text-text-muted mb-12">
              Thank you for choosing THE PRIIME RESIDENCY. A confirmation email has been sent to <span className="text-text font-bold">{formData.email}</span>.
            </p>
            
            <div ref={receiptRef} className="card text-left mb-12 bg-card border-border">
              <div className="p-4 border-b border-border mb-6 flex justify-between items-center">
                <div className="flex flex-col">
                  <span className="text-accent font-bold tracking-widest uppercase">THE PRIIME RESIDENCY</span>
                  <span className="text-[8px] text-text-muted uppercase tracking-widest">Premium Stay in Varanasi</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-text-muted uppercase tracking-widest block">Receipt</span>
                  <span className="text-xs font-bold">#CB-{Math.floor(Math.random() * 100000)}</span>
                </div>
              </div>
              <h3 className="text-xl font-light mb-6 border-b border-border pb-4 px-4">Reservation Details</h3>
              <div className="grid grid-cols-2 gap-y-6 text-sm px-4 pb-6">
                <span className="text-text-muted uppercase tracking-widest">Guest</span>
                <span className="font-bold">{formData.name}</span>
                
                <span className="text-text-muted uppercase tracking-widest">Room</span>
                <span className="font-bold">{selectedRoom.name}</span>
                
                <span className="text-text-muted uppercase tracking-widest">Dates</span>
                <span className="font-bold">{formData.checkIn} to {formData.checkOut}</span>
                
                <span className="text-text-muted uppercase tracking-widest">Total Paid</span>
                <span className="font-bold text-accent text-lg">₹{totalPrice.toLocaleString()}</span>
              </div>
              <div className="p-4 border-t border-border text-center">
                <p className="text-[8px] text-text-muted uppercase tracking-widest">Thank you for staying with us. We look forward to your visit.</p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <button onClick={() => navigate('/')} className="btn-primary px-12">Return Home</button>
              <button 
                onClick={handleDownloadReceipt}
                className="px-12 py-3 border border-border rounded-lg text-xs uppercase tracking-widest hover:bg-white/5 transition-colors"
              >
                Download Receipt
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Booking;
