import React from 'react';
import { useStore } from '../context/StoreContext';
import { Plus, Target, Lock, TrendingUp, ChevronRight, PiggyBank as PiggyIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

const Savings: React.FC = () => {
  const { goals } = useStore();

  const products = [
    { title: 'Target Savings', desc: 'Reach your goals faster', icon: <Target className="text-indigo-600" />, rate: '15.5%' },
    { title: 'Fixed Deposit', desc: 'Lock funds for higher interest', icon: <Lock className="text-orange-600" />, rate: '18.0%' },
    { title: 'Flexi Savings', desc: 'Withdraw anytime, no penalty', icon: <TrendingUp className="text-green-600" />, rate: '12.0%' },
  ];

  return (
    <div className="px-5 pt-8 pb-6 space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-black text-slate-900">Savings</h1>
          <p className="text-xs text-slate-500 font-medium uppercase tracking-widest">Grow your wealth</p>
        </div>
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => toast.info('Create goal modal coming!')}
          className="p-3 bg-indigo-600 text-white rounded-2xl shadow-lg shadow-indigo-100"
        >
          <Plus size={24} />
        </motion.button>
      </header>

      {/* Featured Card */}
      <div className="relative h-44 rounded-3xl overflow-hidden shadow-xl">
        <img 
          src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/89fb4230-078d-4323-97d1-a41d276ed825/mascot-png-45fa48b4-1780148228278.webp" 
          alt="Saving" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-6 backdrop-blur-[2px]">
          <h2 className="text-xl font-bold text-white mb-1">Creative Savings Plans</h2>
          <p className="text-xs text-white/80 font-medium">Personalized strategies to help you reach your financial milestones faster than ever.</p>
        </div>
      </div>

      {/* active Goals */}
      <section className="space-y-4">
        <h3 className="text-sm font-bold text-slate-800 uppercase tracking-tight">Active Goals</h3>
        <div className="space-y-4">
          {goals.map((goal) => (
            <motion.div 
              key={goal.id}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center border border-slate-100">
                    <PiggyIcon size={24} style={{ color: goal.color }} />
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-slate-800">{goal.title}</h4>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{goal.type}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-black text-indigo-600">₦{goal.current.toLocaleString()}</p>
                  <p className="text-[10px] text-slate-400 font-medium">Target: ₦{goal.target.toLocaleString()}</p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase">
                  <span>Progress</span>
                  <span>{Math.round((goal.current / goal.target) * 100)}%</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${(goal.current / goal.target) * 100}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: goal.color }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Savings Products */}
      <section className="space-y-4">
        <h3 className="text-sm font-bold text-slate-800 uppercase tracking-tight">Financial Products</h3>
        <div className="grid grid-cols-1 gap-3">
          {products.map((product, i) => (
            <div key={i} className="flex items-center justify-between p-4 bg-white rounded-2xl shadow-sm border border-slate-50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center">
                  {product.icon}
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800">{product.title}</p>
                  <p className="text-[10px] text-slate-400 font-medium">{product.desc}</p>
                </div>
              </div>
              <div className="text-right flex items-center gap-2">
                 <div className="bg-green-50 px-2 py-1 rounded-lg">
                    <span className="text-[10px] font-bold text-green-600">{product.rate} p.a.</span>
                 </div>
                 <ChevronRight size={16} className="text-slate-300" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Savings;