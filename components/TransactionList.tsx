
import React from 'react';
import { Transaction } from '../types';

interface Props {
  transactions: Transaction[];
  onDelete: (id: string) => void;
}

const TransactionList: React.FC<Props> = ({ transactions, onDelete }) => {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('pt-BR');
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="p-6 border-b border-slate-100 flex justify-between items-center">
        <h3 className="text-lg font-semibold text-slate-800">Histórico de Transações</h3>
        <span className="text-xs bg-slate-100 text-slate-500 px-3 py-1 rounded-full font-medium">
          {transactions.length} lançamentos
        </span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-slate-50 text-left">
              <th className="px-6 py-3 text-xs font-medium text-slate-500 uppercase tracking-wider">Descrição</th>
              <th className="px-6 py-3 text-xs font-medium text-slate-500 uppercase tracking-wider">Categoria</th>
              <th className="px-6 py-3 text-xs font-medium text-slate-500 uppercase tracking-wider">Data</th>
              <th className="px-6 py-3 text-xs font-medium text-slate-500 uppercase tracking-wider text-right">Valor</th>
              <th className="px-6 py-3 text-xs font-medium text-slate-500 uppercase tracking-wider text-center">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {transactions.length > 0 ? (
              transactions.map((t) => (
                <tr key={t.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${t.type === 'INCOME' ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'}`}>
                        <i className={`fas ${t.type === 'INCOME' ? 'fa-plus' : 'fa-minus'} text-xs`}></i>
                      </div>
                      <span className="font-medium text-slate-700">{t.description}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-slate-500 bg-slate-100 px-2 py-1 rounded-md">{t.category}</span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500">
                    {formatDate(t.date)}
                  </td>
                  <td className="px-6 py-4 text-right font-semibold">
                    <span className={t.type === 'INCOME' ? 'text-emerald-600' : 'text-rose-600'}>
                      {t.type === 'INCOME' ? '+' : '-'} {formatCurrency(t.amount)}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button
                      onClick={() => onDelete(t.id)}
                      className="text-slate-400 hover:text-rose-600 transition-colors"
                      title="Excluir"
                    >
                      <i className="fas fa-trash-alt"></i>
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-slate-400">
                  <i className="fas fa-folder-open text-4xl mb-3 block opacity-20"></i>
                  Nenhuma transação encontrada.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionList;
