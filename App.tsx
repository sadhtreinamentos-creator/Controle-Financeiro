
import React, { useState, useEffect, useMemo } from 'react';
import Dashboard from './components/Dashboard';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import Charts from './components/Charts';
import AIAdvisor from './components/AIAdvisor';
import { Transaction, Summary } from './types';
import { INITIAL_TRANSACTIONS } from './constants';

const App: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('fintrack_transactions');
    return saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS;
  });

  useEffect(() => {
    localStorage.setItem('fintrack_transactions', JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (newTransaction: Omit<Transaction, 'id'>) => {
    const transaction: Transaction = {
      ...newTransaction,
      id: Math.random().toString(36).substr(2, 9)
    };
    setTransactions(prev => [transaction, ...prev]);
  };

  const deleteTransaction = (id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const summary: Summary = useMemo(() => {
    const totalIncome = transactions
      .filter(t => t.type === 'INCOME')
      .reduce((acc, curr) => acc + curr.amount, 0);
    
    const totalExpense = transactions
      .filter(t => t.type === 'EXPENSE')
      .reduce((acc, curr) => acc + curr.amount, 0);

    return {
      totalIncome,
      totalExpense,
      balance: totalIncome - totalExpense
    };
  }, [transactions]);

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 w-8 h-8 rounded-lg flex items-center justify-center text-white">
              <i className="fas fa-coins"></i>
            </div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">FinTrack <span className="text-blue-600">AI</span></h1>
          </div>
          <div className="flex items-center gap-4">
             <span className="hidden md:block text-xs font-medium text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
               Sincronizado Localmente
             </span>
             <img src="https://picsum.photos/seed/user/32/32" className="w-8 h-8 rounded-full border border-slate-200" alt="Avatar" />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="space-y-8">
          {/* Top Section: Dashboard & AI Advisor */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <Dashboard summary={summary} />
              <Charts transactions={transactions} />
            </div>
            <div className="space-y-6">
              <AIAdvisor transactions={transactions} />
              <TransactionForm onAdd={addTransaction} />
            </div>
          </div>

          {/* Bottom Section: Transaction List */}
          <TransactionList transactions={transactions} onDelete={deleteTransaction} />
        </div>
      </main>

      {/* Footer / Branding */}
      <footer className="max-w-7xl mx-auto px-4 py-8 text-center text-slate-400 text-sm">
        <p>&copy; 2024 FinTrack AI. Criado para sua liberdade financeira.</p>
      </footer>
    </div>
  );
};

export default App;
