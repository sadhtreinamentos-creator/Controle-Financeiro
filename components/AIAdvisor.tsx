
import React, { useState } from 'react';
import { getFinancialAdvice } from '../services/geminiService';
import { Transaction } from '../types';

interface Props {
  transactions: Transaction[];
}

const AIAdvisor: React.FC<Props> = ({ transactions }) => {
  const [advice, setAdvice] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGetAdvice = async () => {
    setLoading(true);
    const result = await getFinancialAdvice(transactions);
    setAdvice(result || "Nenhum conselho disponível.");
    setLoading(false);
  };

  return (
    <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-6 rounded-2xl shadow-lg text-white">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
            <i className="fas fa-robot text-xl"></i>
          </div>
          <div>
            <h3 className="font-bold text-lg">FinTrack AI Advisor</h3>
            <p className="text-blue-100 text-xs">Inteligência Artificial aplicada às suas finanças</p>
          </div>
        </div>
        {!advice && !loading && (
          <button
            onClick={handleGetAdvice}
            className="px-4 py-2 bg-white text-blue-600 rounded-xl text-sm font-bold hover:bg-blue-50 transition-colors shadow-sm"
          >
            Analisar Agora
          </button>
        )}
      </div>

      {loading && (
        <div className="flex flex-col items-center py-6 animate-pulse">
          <i className="fas fa-circle-notch fa-spin text-3xl mb-2"></i>
          <p className="text-sm">Analisando seus dados financeiros...</p>
        </div>
      )}

      {advice && !loading && (
        <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl text-sm leading-relaxed border border-white/20">
          <p className="whitespace-pre-wrap">{advice}</p>
          <button 
            onClick={() => setAdvice(null)}
            className="mt-4 text-xs font-bold underline text-blue-100 hover:text-white"
          >
            Limpar Análise
          </button>
        </div>
      )}

      {!advice && !loading && (
        <p className="text-sm text-blue-100 italic">
          Clique em analisar para receber dicas personalizadas baseadas nos seus lançamentos deste mês.
        </p>
      )}
    </div>
  );
};

export default AIAdvisor;
