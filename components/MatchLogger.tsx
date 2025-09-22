
import React, { useState } from 'react';
import { Player, Match } from '../types';
import { generateMatchSummary } from '../services/geminiService';
// FIX: Import `GameController` icon.
import { GameController, Sparkle } from './Icons';

interface MatchLoggerProps {
    players: Player[];
    addPlayer: (name: string) => Player;
    addMatch: (match: Omit<Match, 'id' | 'date'>) => void;
}

const MatchLogger: React.FC<MatchLoggerProps> = ({ players, addPlayer, addMatch }) => {
    const [player1Id, setPlayer1Id] = useState<string>('');
    const [player2Id, setPlayer2Id] = useState<string>('');
    const [player1Score, setPlayer1Score] = useState<number>(0);
    const [player2Score, setPlayer2Score] = useState<number>(0);
    const [newPlayerName, setNewPlayerName] = useState('');
    const [showNewPlayerInput, setShowNewPlayerInput] = useState(false);
    const [error, setError] = useState<string>('');
    const [summary, setSummary] = useState<string>('');
    const [isLoadingSummary, setIsLoadingSummary] = useState(false);
    
    const handleAddPlayer = () => {
        if (newPlayerName.trim() === '') {
            setError('O nome do jogador não pode estar vazio.');
            return;
        }
        if (players.some(p => p.name.toLowerCase() === newPlayerName.trim().toLowerCase())) {
            setError('Já existe um jogador com este nome.');
            return;
        }
        const newPlayer = addPlayer(newPlayerName.trim());
        if (!player1Id) {
            setPlayer1Id(newPlayer.id);
        } else if (!player2Id) {
            setPlayer2Id(newPlayer.id);
        }
        setNewPlayerName('');
        setShowNewPlayerInput(false);
        setError('');
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setSummary('');

        if (!player1Id || !player2Id) {
            setError('Por favor, selecione dois jogadores.');
            return;
        }
        if (player1Id === player2Id) {
            setError('Os jogadores não podem ser os mesmos.');
            return;
        }
        if (player1Score < 0 || player2Score < 0) {
             setError('A pontuação não pode ser negativa.');
             return;
        }
        if (player1Score === player2Score) {
            setError('A pontuação não pode ser um empate. Jogue uma partida de desempate!');
            return;
        }

        const winnerId = player1Score > player2Score ? player1Id : player2Id;
        addMatch({ player1Id, player2Id, player1Score, player2Score, winnerId });

        setIsLoadingSummary(true);
        const player1 = players.find(p => p.id === player1Id)!;
        const player2 = players.find(p => p.id === player2Id)!;
        const generatedSummary = await generateMatchSummary(player1, player2, player1Score, player2Score);
        setSummary(generatedSummary);
        setIsLoadingSummary(false);

        // Reset form
        setPlayer1Id('');
        setPlayer2Id('');
        setPlayer1Score(0);
        setPlayer2Score(0);
    };

    const availablePlayersForP2 = players.filter(p => p.id !== player1Id);
    const availablePlayersForP1 = players.filter(p => p.id !== player2Id);

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-center text-cyan-400">Registrar Partida</h1>
            <form onSubmit={handleSubmit} className="bg-slate-800 p-6 rounded-lg shadow-lg space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Player 1 */}
                    <div>
                        <label htmlFor="player1" className="block text-sm font-medium text-slate-300">Jogador 1</label>
                        <select id="player1" value={player1Id} onChange={e => setPlayer1Id(e.target.value)} className="mt-1 block w-full bg-slate-700 border border-slate-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-cyan-500 focus:border-cyan-500">
                            <option value="">Selecione o Jogador</option>
                            {availablePlayersForP1.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                        </select>
                    </div>
                    {/* Player 2 */}
                     <div>
                        <label htmlFor="player2" className="block text-sm font-medium text-slate-300">Jogador 2</label>
                        <select id="player2" value={player2Id} onChange={e => setPlayer2Id(e.target.value)} className="mt-1 block w-full bg-slate-700 border border-slate-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-cyan-500 focus:border-cyan-500">
                            <option value="">Selecione o Jogador</option>
                            {availablePlayersForP2.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                        </select>
                    </div>
                </div>

                {/* Add New Player */}
                {showNewPlayerInput ? (
                    <div className="flex gap-2">
                        <input type="text" value={newPlayerName} onChange={e => setNewPlayerName(e.target.value)} placeholder="Nome do novo jogador" className="flex-grow bg-slate-700 border border-slate-600 rounded-md py-2 px-3" />
                        <button type="button" onClick={handleAddPlayer} className="bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-2 px-4 rounded-md">Adicionar</button>
                        <button type="button" onClick={() => setShowNewPlayerInput(false)} className="bg-slate-600 hover:bg-slate-700 text-white font-bold py-2 px-4 rounded-md">Cancelar</button>
                    </div>
                ) : (
                    <button type="button" onClick={() => setShowNewPlayerInput(true)} className="w-full text-cyan-400 hover:text-cyan-300 text-sm">
                        + Adicionar Novo Jogador
                    </button>
                )}

                {/* Scores */}
                <div className="grid grid-cols-2 gap-4 items-center">
                    <div>
                         <label htmlFor="score1" className="block text-sm font-medium text-slate-300 text-center">Pontuação</label>
                        <input id="score1" type="number" value={player1Score} onChange={e => setPlayer1Score(parseInt(e.target.value, 10))} className="mt-1 block w-full bg-slate-700 border border-slate-600 rounded-md py-2 px-3 text-center"/>
                    </div>
                    <div>
                         <label htmlFor="score2" className="block text-sm font-medium text-slate-300 text-center">Pontuação</label>
                        <input id="score2" type="number" value={player2Score} onChange={e => setPlayer2Score(parseInt(e.target.value, 10))} className="mt-1 block w-full bg-slate-700 border border-slate-600 rounded-md py-2 px-3 text-center"/>
                    </div>
                </div>

                {error && <p className="text-red-400 text-sm">{error}</p>}

                <button type="submit" className="w-full flex items-center justify-center gap-2 bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 px-4 rounded-md transition duration-300 shadow-lg">
                    <GameController />
                    Salvar Partida e Obter Resumo
                </button>
            </form>

            {isLoadingSummary && (
                <div className="bg-slate-800 p-4 rounded-lg animate-pulse">
                    <div className="h-4 bg-slate-700 rounded w-3/4 mb-2"></div>
                    <div className="h-4 bg-slate-700 rounded w-1/2"></div>
                </div>
            )}

            {summary && !isLoadingSummary &&(
                <div className="bg-slate-800 p-4 rounded-lg shadow-inner border border-cyan-500/30">
                    <h3 className="text-lg font-semibold text-cyan-400 flex items-center gap-2 mb-2"><Sparkle /> Resumo da Partida</h3>
                    <p className="text-slate-300 italic">"{summary}"</p>
                </div>
            )}
        </div>
    );
};

export default MatchLogger;