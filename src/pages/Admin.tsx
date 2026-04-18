import React, { useState } from 'react';
import { motion } from 'motion/react';
import { LayoutDashboard, Hotel, Utensils, CalendarCheck, Users, Settings, Search, Bell, Filter } from 'lucide-react';
import { ROOMS, FOOD_MENU } from '../data';

const Admin = () => {
  const [activeTab, setActiveTab] = useState('Overview');

  const stats = [
    { label: 'Total Bookings', value: '1,284', change: '+12%', icon: <CalendarCheck className="text-accent" /> },
    { label: 'Active Guests', value: '42', change: '+5%', icon: <Users className="text-accent" /> },
    { label: 'Revenue', value: '₹12.4L', change: '+18%', icon: <Hotel className="text-accent" /> },
    { label: 'Food Orders', value: '86', change: '+24%', icon: <Utensils className="text-accent" /> }
  ];

  return (
    <div className="pt-24 min-h-screen bg-bg flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-border hidden lg:flex flex-col p-6 sticky top-24 h-[calc(100vh-6rem)]">
        <div className="space-y-2">
          {['Overview', 'Bookings', 'Rooms', 'Menu', 'Guests', 'Settings'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl text-xs uppercase tracking-widest transition-all ${activeTab === tab ? 'bg-accent text-bg font-bold' : 'text-text-muted hover:bg-white/5'}`}
            >
              {tab === 'Overview' && <LayoutDashboard size={18} />}
              {tab === 'Bookings' && <CalendarCheck size={18} />}
              {tab === 'Rooms' && <Hotel size={18} />}
              {tab === 'Menu' && <Utensils size={18} />}
              {tab === 'Guests' && <Users size={18} />}
              {tab === 'Settings' && <Settings size={18} />}
              {tab}
            </button>
          ))}
        </div>
        <div className="mt-auto pt-6 border-t border-border">
          <div className="flex items-center gap-4 px-4">
            <div className="w-10 h-10 rounded-full bg-accent/20 border border-accent/50" />
            <div>
              <p className="text-xs font-bold uppercase tracking-widest">S. Chaubey</p>
              <p className="text-[10px] text-text-muted uppercase tracking-widest">Admin</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <h1 className="text-3xl font-light mb-2">Admin Dashboard</h1>
            <p className="text-text-muted text-sm uppercase tracking-widest">Welcome back, Shashank Chaubey</p>
          </div>
          <div className="flex items-center gap-4 w-full md:w-auto">
            <div className="relative flex-grow md:flex-grow-0">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
              <input 
                type="text" 
                placeholder="Search anything..." 
                className="bg-card border border-border rounded-xl pl-12 pr-4 py-2 text-sm focus:border-accent outline-none w-full md:w-64"
              />
            </div>
            <button className="p-2 rounded-xl border border-border hover:bg-white/5 transition-all relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-accent rounded-full" />
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, i) => (
            <div key={i} className="card p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 rounded-xl bg-accent/10">{stat.icon}</div>
                <span className="text-[10px] text-green-500 font-bold bg-green-500/10 px-2 py-1 rounded-lg">{stat.change}</span>
              </div>
              <p className="text-text-muted text-[10px] uppercase tracking-widest mb-1">{stat.label}</p>
              <p className="text-2xl font-bold">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Recent Bookings Table */}
        <div className="card p-0 overflow-hidden">
          <div className="p-6 border-b border-border flex justify-between items-center">
            <h3 className="text-xl font-light">Recent Bookings</h3>
            <button className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-accent hover:underline">
              <Filter size={14} /> Filter
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-white/5 text-[10px] uppercase tracking-[0.2em] text-text-muted">
                  <th className="px-6 py-4">Guest</th>
                  <th className="px-6 py-4">Room</th>
                  <th className="px-6 py-4">Check In</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Amount</th>
                  <th className="px-6 py-4">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {[
                  { guest: 'Rahul Sharma', room: 'Royal Suite', date: '24 Oct 2024', status: 'Confirmed', amount: '₹37,500' },
                  { guest: 'Anjali Gupta', room: 'Comfort Plus', date: '25 Oct 2024', status: 'Pending', amount: '₹8,400' },
                  { guest: 'Vikram Singh', room: 'Traveler Nest', date: '26 Oct 2024', status: 'Confirmed', amount: '₹3,600' },
                  { guest: 'Priya Verma', room: 'Ganga View', date: '27 Oct 2024', status: 'Cancelled', amount: '₹19,000' }
                ].map((booking, i) => (
                  <tr key={i} className="text-sm hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4 font-bold">{booking.guest}</td>
                    <td className="px-6 py-4 text-text-muted">{booking.room}</td>
                    <td className="px-6 py-4 text-text-muted">{booking.date}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-[10px] uppercase tracking-widest font-bold ${
                        booking.status === 'Confirmed' ? 'bg-green-500/10 text-green-500' :
                        booking.status === 'Pending' ? 'bg-yellow-500/10 text-yellow-500' :
                        'bg-red-500/10 text-red-500'
                      }`}>
                        {booking.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-bold text-accent">{booking.amount}</td>
                    <td className="px-6 py-4">
                      <button className="text-[10px] uppercase tracking-widest text-accent hover:underline">Details</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Admin;
