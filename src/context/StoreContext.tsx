import React, { createContext, useContext, useState, useEffect } from 'react';

export type Transaction = {
  id: string;
  amount: number;
  type: 'credit' | 'debit';
  category: string;
  date: string;
  title: string;
};

export type SavingsGoal = {
  id: string;
  title: string;
  target: number;
  current: number;
  type: 'target' | 'fixed' | 'flex';
  icon: string;
  color: string;
};

export type User = {
  name: string;
  balance: number;
  tier: number;
  avatar: string;
  accountNumber: string;
};

interface StoreContextType {
  user: User;
  goals: SavingsGoal[];
  transactions: Transaction[];
  addTransaction: (tx: Omit<Transaction, 'id' | 'date'>) => void;
  updateBalance: (amount: number) => void;
  addGoal: (goal: Omit<SavingsGoal, 'id'>) => void;
  updateGoal: (id: string, amount: number) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const INITIAL_USER: User = {
  name: 'Alex Johnson',
  balance: 24500.50,
  tier: 3,
  avatar: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/89fb4230-078d-4323-97d1-a41d276ed825/avatar-male-png-c484b329-1780148229293.webp',
  accountNumber: '8123456789',
};

const INITIAL_GOALS: SavingsGoal[] = [
  { id: '1', title: 'Summer Vacation', target: 5000, current: 1250, type: 'target', icon: 'Plane', color: '#6366f1' },
  { id: '2', title: 'Emergency Fund', target: 10000, current: 4000, type: 'flex', icon: 'Shield', color: '#10b981' },
  { id: '3', title: 'New MacBook Pro', target: 2500, current: 2500, type: 'fixed', icon: 'Laptop', color: '#f59e0b' },
];

const INITIAL_TXS: Transaction[] = [
  { id: 't1', amount: 500, type: 'credit', category: 'Transfer', date: new Date().toISOString(), title: 'Transfer from Mom' },
  { id: 't2', amount: 45.99, type: 'debit', category: 'Food', date: new Date(Date.now() - 86400000).toISOString(), title: 'Starbucks Coffee' },
  { id: 't3', amount: 1200, type: 'debit', category: 'Rent', date: new Date(Date.now() - 172800000).toISOString(), title: 'Monthly Rent' },
];

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User>(() => {
    const saved = localStorage.getItem('tedapay_user');
    return saved ? JSON.parse(saved) : INITIAL_USER;
  });

  const [goals, setGoals] = useState<SavingsGoal[]>(() => {
    const saved = localStorage.getItem('tedapay_goals');
    return saved ? JSON.parse(saved) : INITIAL_GOALS;
  });

  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('tedapay_txs');
    return saved ? JSON.parse(saved) : INITIAL_TXS;
  });

  useEffect(() => {
    localStorage.setItem('tedapay_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('tedapay_goals', JSON.stringify(goals));
  }, [goals]);

  useEffect(() => {
    localStorage.setItem('tedapay_txs', JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (tx: Omit<Transaction, 'id' | 'date'>) => {
    const newTx: Transaction = {
      ...tx,
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toISOString(),
    };
    setTransactions([newTx, ...transactions]);
  };

  const updateBalance = (amount: number) => {
    setUser(prev => ({ ...prev, balance: prev.balance + amount }));
  };

  const addGoal = (goal: Omit<SavingsGoal, 'id'>) => {
    const newGoal: SavingsGoal = {
      ...goal,
      id: Math.random().toString(36).substr(2, 9),
    };
    setGoals([...goals, newGoal]);
  };

  const updateGoal = (id: string, amount: number) => {
    setGoals(prev => prev.map(g => g.id === id ? { ...g, current: g.current + amount } : g));
  };

  return (
    <StoreContext.Provider value={{ user, goals, transactions, addTransaction, updateBalance, addGoal, updateGoal }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within StoreProvider');
  return context;
};