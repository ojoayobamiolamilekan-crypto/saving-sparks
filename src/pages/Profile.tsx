import React from 'react';
import { useStore } from '../context/StoreContext';
import { 
  Settings, 
  ShieldCheck, 
  CreditCard, 
  HelpCircle, 
  LogOut, 
  ChevronRight, 
  Smartphone,
  Gift,
  Share2
} from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';

const Profile: React.FC = () => {
  const { user } = useStore();

  const menuItems = [
    { icon: <ShieldCheck className="text-blue-500" />, label: 'Security & Verification', sub: 'LV 3 Verified' },
    { icon: <CreditCard className="text-indigo-500" />, label: 'Cards & Bank Accounts', sub: '2 linked accounts' },
    { icon: <Gift className="text-pink-500" />, label: 'Refer & Earn', sub: 'Get ₦500 per friend' },
    { icon: <Settings className="text-slate-500" />, label: 'Settings', sub: 'Notifications, theme' },
    { icon: <HelpCircle className="text-orange-500" />, label: 'Support Center', sub: '24/7 help' },
  ];

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <div className="bg-white px-5 pt-12 pb-8 rounded-b-[40px] shadow-sm flex flex-col items-center">
        <div className="relative mb-4">
          <img src={user.avatar} alt="Profile" className="w-24 h-24 rounded-full border-4 border-indigo-50 object-cover shadow-xl" />
          <div className="absolute bottom-1 right-1 bg-green-500 w-5 h-5 rounded-full border-2 border-white shadow-sm"></div>
        </div>
        <h2 className="text-xl font-black text-slate-900">{user.name}</h2>
        <p className="text-xs text-slate-400 font-bold mb-4">Account: {user.accountNumber}</p>
        
        <div className="flex gap-4 w-full px-4">
          <button className="flex-1 bg-indigo-50 text-indigo-600 py-3 rounded-2xl text-[11px] font-bold flex items-center justify-center gap-2">
            <Share2 size={14} /> Share Link
          </button>
          <button className="flex-1 bg-slate-900 text-white py-3 rounded-2xl text-[11px] font-bold flex items-center justify-center gap-2">
            Edit Profile
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="px-5 grid grid-cols-2 gap-4">
        <div className="bg-indigo-600 p-4 rounded-3xl text-white shadow-lg shadow-indigo-100">
          <p className="text-[10px] font-bold opacity-80 uppercase mb-1">Total Savings</p>
          <p className="text-lg font-black tracking-tight">₦7,750.00</p>
        </div>
        <div className="bg-white p-4 rounded-3xl shadow-sm border border-slate-100">
          <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Rewards</p>
          <p className="text-lg font-black text-slate-800">₦1,200.00</p>
        </div>
      </div>

      {/* Menu */}
      <div className="px-5 space-y-3 pb-8">
        {menuItems.map((item, i) => (
          <motion.button
            whileTap={{ scale: 0.98 }}
            key={i}
            className="w-full flex items-center justify-between p-4 bg-white rounded-2xl shadow-sm border border-slate-50"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center">
                {item.icon}
              </div>
              <div className="text-left">
                <p className="text-sm font-bold text-slate-800">{item.label}</p>
                <p className="text-[10px] text-slate-400 font-medium">{item.sub}</p>
              </div>
            </div>
            <ChevronRight size={18} className="text-slate-300" />
          </motion.button>
        ))}

        <button 
          onClick={() => toast.error('Logging out...')}
          className="w-full flex items-center gap-4 p-4 text-red-500 font-bold"
        >
          <LogOut size={20} />
          <span className="text-sm">Log Out</span>
        </button>
      </div>
    </div>
  );
};

export default Profile;