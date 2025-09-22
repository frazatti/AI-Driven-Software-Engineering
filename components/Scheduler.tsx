
import React, { useState } from 'react';
import { Player } from '../types';
import { generateEventDescription } from '../services/geminiService';
import { Sparkle, CalendarPlus } from './Icons';

interface SchedulerProps {
    players: Player[];
}

const Scheduler: React.FC<SchedulerProps> = ({ players }) => {
    const [player1Id, setPlayer1Id] = useState<string>('');
    const [player2Id, setPlayer2Id] = useState<string>('');
    const [matchDate, setMatchDate] = useState(new Date().toISOString().substring(0, 10));
    const [matchTime, setMatchTime] = useState('18:00');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [showConfirmation, setShowConfirmation] = useState(false);
    const [eventDetails, setEventDetails] = useState({ title: '', description: '', dateTime: '' });

    const handleSchedule = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (!player1Id || !player2Id) {
            setError('Por favor, selecione dois jogadores.');
            return;
        }
        if (player1Id === player2Id) {
            setError('Os jogadores não podem ser os mesmos.');
            return;
        }

        setIsLoading(true);
        const player1 = players.find(p => p.id === player1Id)!;
        const player2 = players.find(p => p.id === player2Id)!;

        const description = await generateEventDescription(player1, player2);
        
        const scheduledDateTime = new Date(`${matchDate}T${matchTime}`);

        setEventDetails({
            title: `Ping Pong: ${player1.name} vs ${player2.name}`,
            description,
            dateTime: scheduledDateTime.toLocaleString('pt-BR')
        });
        
        setIsLoading(false);
        setShowConfirmation(true);
    };

    const availablePlayersForP1 = players.filter(p => p.id !== player2Id);
    const availablePlayersForP2 = players.filter(p => p.id !== player1Id);

    if (showConfirmation) {
        return (
            <div className="bg-slate-800 p-6 rounded-lg shadow-lg text-center space-y-4">
                <h2 className="text-2xl font-bold text-cyan-400">Partida Agendada!</h2>
                <p className="text-slate-300">Um evento foi preparado para o Google Agenda.</p>
                <div className="text-left bg-slate-700 p-4 rounded-md space-y-2">
                    <p><strong className="text-slate-100">Título:</strong> {eventDetails.title}</p>
                    <p><strong className="text-slate-100">Quando:</strong> {eventDetails.dateTime}</p>
                    <p><strong className="text-slate-100 flex items-center gap-1"><Sparkle size={16} /> Descrição:</strong> {eventDetails.description}</p>
                </div>
                <p className="text-xs text-slate-400">Em uma aplicação real, você seria redirecionado para o Google Agenda.</p>
                <button
                    onClick={() => setShowConfirmation(false)}
                    className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 px-4 rounded-md transition duration-300"
                >
                    Agendar Outra Partida
                </button>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-center text-cyan-400">Agendar Partida</h1>
            <form onSubmit={handleSchedule} className="bg-slate-800 p-6 rounded-lg shadow-lg space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Player 1 */}
                    <div>
                        <label htmlFor="player1_schedule" className="block text-sm font-medium text-slate-300">Jogador 1</label>
                        <select id="player1_schedule" value={player1Id} onChange={e => setPlayer1Id(e.target.value)} className="mt-1 block w-full bg-slate-700 border border-slate-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-cyan-500 focus:border-cyan-500">
                            <option value="">Selecione o Jogador</option>
                            {availablePlayersForP1.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                        </select>
                    </div>
                    {/* Player 2 */}
                    <div>
                        <label htmlFor="player2_schedule" className="block text-sm font-medium text-slate-300">Jogador 2</label>
                        <select id="player2_schedule" value={player2Id} onChange={e => setPlayer2Id(e.target.value)} className="mt-1 block w-full bg-slate-700 border border-slate-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-cyan-500 focus:border-cyan-500">
                            <option value="">Selecione o Jogador</option>
                            {availablePlayersForP2.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                        </select>
                    </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="match_date" className="block text-sm font-medium text-slate-300">Data</label>
                        <input type="date" id="match_date" value={matchDate} onChange={e => setMatchDate(e.target.value)} className="mt-1 block w-full bg-slate-700 border border-slate-600 rounded-md py-2 px-3"/>
                    </div>
                    <div>
                        <label htmlFor="match_time" className="block text-sm font-medium text-slate-300">Hora</label>
                        <input type="time" id="match_time" value={matchTime} onChange={e => setMatchTime(e.target.value)} className="mt-1 block w-full bg-slate-700 border border-slate-600 rounded-md py-2 px-3"/>
                    </div>
                </div>

                {error && <p className="text-red-400 text-sm">{error}</p>}
                
                <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full flex items-center justify-center gap-2 bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 px-4 rounded-md transition duration-300 disabled:bg-slate-600"
                >
                    {isLoading ? 'Gerando...' : <><CalendarPlus /> Agendar no Google Agenda</>}
                </button>
            </form>
        </div>
    );
};

export default Scheduler;