
import React from 'react';
import { Summary } from '../types';

interface Props {
  summary: Summary;
}

const Dashboard: React.FC<Props> = ({ summary }) => {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 transition-transform hover:scale-[1.02]">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-xl">
            <i className="fas fa-arrow-up"></i>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Total Receitas</p>
            <p className="text-2xl font-bold text-emerald-600">{formatCurrency(summary.totalIncome)}</p>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 transition-transform hover:scale-[1.02]">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center text-xl">
            <i className="fas fa-arrow-down"></i>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Total Despesas</p>
            <p className="text-2xl font-bold text-rose-600">{formatCurrency(summary.totalExpense)}</p>
          </div>
        </div>
      </div>

      <div className={`bg-white p-6 rounded-2xl shadow-sm border border-slate-200 transition-transform hover:scale-[1.02] ${summary.balance < 0 ? 'border-rose-300' : 'border-emerald-300'}`}>
        <div className="flex items-center gap-4">
          <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl ${summary.balance >= 0 ? 'bg-blue-100 text-blue-600' : 'bg-rose-100 text-rose-600'}`}>
            <i className="fas fa-balance-scale"></i>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Saldo Atual</p>
            <p className={`text-2xl font-bold ${summary.balance >= 0 ? 'text-blue-600' : 'text-rose-600'}`}>
              {formatCurrency(summary.balance)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
