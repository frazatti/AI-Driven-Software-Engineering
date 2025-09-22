
import { GoogleGenAI } from "@google/genai";
import { Player } from '../types';

if (!process.env.API_KEY) {
  console.warn("A variável de ambiente API_KEY não está definida. As funcionalidades da API Gemini não funcionarão.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

export const generateMatchSummary = async (player1: Player, player2: Player, score1: number, score2: number): Promise<string> => {
  if (!process.env.API_KEY) {
    return "Chave de API não configurada. O resumo da partida está indisponível.";
  }
  
  const winner = score1 > score2 ? player1 : player2;
  const prompt = `Você é um comentarista esportivo espirituoso e um pouco dramático. Escreva um resumo curto e divertido de uma partida de pingue-pongue entre ${player1.name} e ${player2.name}, onde o placar final foi ${score1} a ${score2}. Anuncie ${winner.name} como o(a) glorioso(a) vencedor(a). Mantenha em menos de 70 palavras.`;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            temperature: 0.8,
        }
    });
    return response.text;
  } catch (error) {
    console.error("Error generating match summary:", error);
    return "O comentarista está fazendo uma pausa para o café. Por favor, tente novamente mais tarde.";
  }
};

export const generateEventDescription = async (player1: Player, player2: Player): Promise<string> => {
    if (!process.env.API_KEY) {
        return `Um confronto lendário de pingue-pongue entre ${player1.name} e ${player2.name}.`;
    }

    const prompt = `Gere uma descrição curta, empolgante e divertida para um evento do Google Agenda sobre uma próxima partida de pingue-pongue entre ${player1.name} e ${player2.name}. Mencione a rivalidade épica. Mantenha em menos de 50 palavras.`;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                temperature: 0.7
            }
        });
        return response.text;
    } catch (error) {
        console.error("Error generating event description:", error);
        return `Uma partida de pingue-pongue entre ${player1.name} e ${player2.name}.`;
    }
};