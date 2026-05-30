import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Eye, EyeOff, Send, Download, Smartphone, Wallet, ChevronRight, Bell, Search } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { toast } from 'sonner';

const Dashboard: React.FC = () => {
  const { user, transactions } = useStore();
  const [showBalance, setShowBalance] = useState(true);

  return (
    <div className="px-5 pt-8 pb-6 space-y-8">
      {/* Header */}
      <header className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <img src={user.avatar} alt="Profile" className="w-10 h-10 rounded-full border-2 border-indigo-100" />
          <div>
            <p className="text-xs text-slate-500 font-medium">Good morning,</p>
            <h1 className="text-sm font-bold text-slate-900">{user.name}</h1>
          </div>
        </div>
        <div className="flex gap-3">
          <button className="p-2 bg-white rounded-full shadow-sm text-slate-600">
            <Search size={20} />
          </button>
          <button className="p-2 bg-white rounded-full shadow-sm text-slate-600 relative">
            <Bell size={20} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
          </button>
        </div>
      </header>

      {/* Wallet Card */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-indigo-600 rounded-3xl p-6 text-white shadow-xl shadow-indigo-200 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Wallet size={120} />
        </div>
        
        <div className="flex justify-between items-start mb-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-indigo-100">
              <span className="text-xs font-medium uppercase tracking-wider">Total Balance</span>
              <button onClick={() => setShowBalance(!showBalance)}>
                {showBalance ? <Eye size={14} /> : <EyeOff size={14} />}
              </button>
            </div>
            <h2 className="text-3xl font-bold">
              {showBalance ? `₦${user.balance.toLocaleString()}` : '••••••'}
            </h2>
          </div>
          <div className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full border border-white/30">
            <span className="text-[10px] font-bold uppercase">Tier {user.tier}</span>
          </div>
        </div>

        <div className="flex justify-between gap-4">
          <button 
            onClick={() => toast.success('Transfer coming soon!')}
            className="flex-1 bg-white/20 hover:bg-white/30 backdrop-blur-md py-3 rounded-2xl flex flex-col items-center gap-1 transition-colors"
          >
            <Send size={18} />
            <span className="text-[11px] font-semibold">Transfer</span>
          </button>
          <button 
             onClick={() => toast.info('Add money functionality integrated!')}
            className="flex-1 bg-white text-indigo-600 py-3 rounded-2xl flex flex-col items-center gap-1 shadow-sm font-bold"
          >
            <Download size={18} />
            <span className="text-[11px]">Add Money</span>
          </button>
        </div>
      </motion.div>

      {/* Quick Actions Grid */}
      <section className="space-y-4">
        <h3 className="text-sm font-bold text-slate-800 flex justify-between items-center">
          Quick Services
          <button className="text-[11px] text-indigo-600 font-bold">See All</button>
        </h3>
        <div className="grid grid-cols-4 gap-4">
          {[
            { icon: <Smartphone className="text-orange-500" />, label: 'Airtime', color: 'bg-orange-50' },
            { icon: <div className="text-blue-500 font-bold">₦</div>, label: 'Data', color: 'bg-blue-50' },
            { icon: <div className="text-green-500 font-bold">💡</div>, label: 'Electricity', color: 'bg-green-50' },
            { icon: <div className="text-purple-500 font-bold">📺</div>, label: 'TV', color: 'bg-purple-50' },
          ].map((item, i) => (
            <motion.button
              key={i}
              whileHover={{ y: -2 }}
              className="flex flex-col items-center gap-2"
            >
              <div className={`w-14 h-14 ${item.color} rounded-2xl flex items-center justify-center shadow-sm`}>
                {item.icon}
              </div>
              <span className="text-[11px] font-medium text-slate-600">{item.label}</span>
            </motion.button>
          ))}
        </div>
      </section>

      {/* Creative Banner */}
      <div className="bg-gradient-to-r from-violet-500 to-indigo-600 rounded-2xl p-4 flex items-center justify-between shadow-lg shadow-violet-100">
        <div className="space-y-1">
          <p className="text-[10px] text-white/80 font-bold uppercase">Limited Time</p>
          <h4 className="text-sm font-bold text-white">Save for your dreams & get 15% APY</h4>
          <button className="mt-2 text-[11px] bg-white text-indigo-600 px-3 py-1 rounded-full font-bold">Start Saving</button>
        </div>
        <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center animate-pulse">
          <PiggyBank className="text-white" size={32} />
        </div>
      </div>

      {/* Transactions */}
      <section className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-sm font-bold text-slate-800 uppercase tracking-tight">Recent Activity</h3>
          <button className="text-xs text-indigo-600 font-bold">View History</button>
        </div>
        <div className="space-y-3">
          {transactions.slice(0, 3).map((tx) => (
            <div key={tx.id} className="flex items-center justify-between p-4 bg-white rounded-2xl shadow-sm border border-slate-50">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${tx.type === 'credit' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                  {tx.type === 'credit' ? <Download size={18} /> : <Send size={18} />}
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800">{tx.title}</p>
                  <p className="text-[10px] text-slate-400 font-medium">
                    {new Date(tx.date).toLocaleDateString()} • {tx.category}
                  </p>
                </div>
              </div>
              <p className={`text-sm font-bold ${tx.type === 'credit' ? 'text-green-600' : 'text-slate-800'}`}>
                {tx.type === 'credit' ? '+' : '-'}₦{tx.amount.toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

const PiggyBank = ({ className, size }: { className?: string; size?: number }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size || 24} 
    height={size || 24} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M19 5c-1.5 0-2.8 1.4-3 2-3.5-1.5-11-.3-11 5 0 1.8 0 3 2 4.5V20a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-.8a17.5 17.5 0 0 0 2 0V20a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-1.5c2-1.5 2-2.7 2-4.5 0-5.3-7.5-6.5-11-5" />
    <path d="M7 11h.01" />
    <path d="M11 11h.01" />
    <path d="M15 11h.01" />
  </svg>
);

export default Dashboard;