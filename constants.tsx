
import React from 'react';

export const CATEGORIES = {
  INCOME: [
    { id: 'salario', name: 'Salário', icon: <i className="fas fa-wallet"></i>, color: '#10b981' },
    { id: 'investimento', name: 'Investimento', icon: <i className="fas fa-chart-line"></i>, color: '#3b82f6' },
    { id: 'venda', name: 'Venda', icon: <i className="fas fa-tags"></i>, color: '#f59e0b' },
    { id: 'outros_inc', name: 'Outros', icon: <i className="fas fa-plus"></i>, color: '#6b7280' },
  ],
  EXPENSE: [
    { id: 'alimentacao', name: 'Alimentação', icon: <i className="fas fa-utensils"></i>, color: '#ef4444' },
    { id: 'moradia', name: 'Moradia', icon: <i className="fas fa-home"></i>, color: '#8b5cf6' },
    { id: 'transporte', name: 'Transporte', icon: <i className="fas fa-car"></i>, color: '#f97316' },
    { id: 'lazer', name: 'Lazer', icon: <i className="fas fa-gamepad"></i>, color: '#ec4899' },
    { id: 'saude', name: 'Saúde', icon: <i className="fas fa-heartbeat"></i>, color: '#06b6d4' },
    { id: 'educacao', name: 'Educação', icon: <i className="fas fa-graduation-cap"></i>, color: '#6366f1' },
    { id: 'outros_exp', name: 'Outros', icon: <i className="fas fa-shopping-bag"></i>, color: '#6b7280' },
  ]
};

export const INITIAL_TRANSACTIONS = [
  { id: '1', description: 'Salário Mensal', amount: 5000, category: 'Salário', type: 'INCOME', date: '2023-10-01' },
  { id: '2', description: 'Aluguel', amount: 1500, category: 'Moradia', type: 'EXPENSE', date: '2023-10-05' },
  { id: '3', description: 'Supermercado', amount: 800, category: 'Alimentação', type: 'EXPENSE', date: '2023-10-10' },
] as const;
