
import { GoogleGenAI } from "@google/genai";
import { Transaction } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getFinancialAdvice = async (transactions: Transaction[]) => {
  const summary = transactions.map(t => ({
    tipo: t.type === 'INCOME' ? 'Receita' : 'Despesa',
    valor: t.amount,
    categoria: t.category,
    descricao: t.description
  }));

  const prompt = `
    Atue como um consultor financeiro sênior. 
    Analise a seguinte lista de transações financeiras mensais de um usuário e forneça 3 dicas práticas e curtas para melhorar a saúde financeira dele.
    Considere o equilíbrio entre receitas e despesas. Responda de forma motivadora em português.
    
    Transações: ${JSON.stringify(summary)}
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Erro ao obter conselhos da IA:", error);
    return "Não foi possível carregar as dicas da IA no momento. Tente novamente mais tarde.";
  }
};
