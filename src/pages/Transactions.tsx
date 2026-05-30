import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Search, Filter, ArrowUpRight, ArrowDownLeft, ChevronRight, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';
import { Input } from '@/components/ui/input';

const Transactions: React.FC = () => {
  const { transactions } = useStore();
  const [filter, setFilter] = useState<'all' | 'credit' | 'debit'>('all');
  const [search, setSearch] = useState('');

  const filtered = transactions.filter(tx => {
    const matchesSearch = tx.title.toLowerCase().includes(search.toLowerCase()) || 
                          tx.category.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'all' || tx.type === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="px-5 pt-8 pb-6 space-y-6">
      <header>
        <h1 className="text-2xl font-black text-slate-900">History</h1>
        <p className="text-xs text-slate-500 font-medium uppercase tracking-widest">Track your spending</p>
      </header>

      {/* Search & Filter */}
      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <Input 
            placeholder="Search transactions..." 
            className="pl-12 h-14 bg-white border-slate-100 rounded-2xl shadow-sm"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="flex gap-2">
          {(['all', 'credit', 'debit'] as const).map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`flex-1 py-2 rounded-xl text-[11px] font-bold uppercase tracking-wider transition-all ${
                filter === type 
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' 
                  : 'bg-white text-slate-400 border border-slate-50'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Transaction List */}
      <div className="space-y-4">
        {filtered.length > 0 ? (
          filtered.map((tx) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              key={tx.id} 
              className="flex items-center justify-between p-4 bg-white rounded-2xl shadow-sm border border-slate-50"
            >
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                  tx.type === 'credit' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
                }`}>
                  {tx.type === 'credit' ? <ArrowDownLeft size={20} /> : <ArrowUpRight size={20} />}
                </div>
                <div>
                  <p className="text-sm font-black text-slate-800">{tx.title}</p>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">
                    {new Date(tx.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className={`text-sm font-black ${tx.type === 'credit' ? 'text-green-600' : 'text-slate-800'}`}>
                  {tx.type === 'credit' ? '+' : '-'}₦{tx.amount.toLocaleString()}
                </p>
                <span className="text-[9px] bg-slate-50 text-slate-400 px-2 py-0.5 rounded-full font-bold uppercase">
                  {tx.category}
                </span>
              </div>
            </motion.div>
          ))
        ) : (
          <div className="py-20 flex flex-col items-center justify-center opacity-40">
            <Search size={48} className="text-slate-300 mb-4" />
            <p className="text-sm font-bold text-slate-500">No transactions found</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Transactions;