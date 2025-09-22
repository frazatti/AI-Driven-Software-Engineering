
import React, { useMemo } from 'react';
import { Player } from '../types';
import { Trophy } from './Icons';

interface RankingProps {
    players: Player[];
}

const Ranking: React.FC<RankingProps> = ({ players }) => {
    
    const sortedPlayers = useMemo(() => {
        return [...players].sort((a, b) => {
            // Sort by wins descending
            if (b.wins !== a.wins) {
                return b.wins - a.wins;
            }
            // If wins are equal, sort by losses ascending
            if (a.losses !== b.losses) {
                return a.losses - b.losses;
            }
            // If both are equal, sort by name
            return a.name.localeCompare(b.name);
        });
    }, [players]);

    const getRankColor = (index: number) => {
        switch (index) {
            case 0: return 'text-yellow-400';
            case 1: return 'text-slate-300';
            case 2: return 'text-yellow-600';
            default: return 'text-slate-400';
        }
    };

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-center text-cyan-400">Ranking de Jogadores</h1>
            {players.length === 0 ? (
                <p className="text-center text-slate-400">Ainda não há jogadores. Registre uma partida para começar!</p>
            ) : (
                <ul className="space-y-3">
                    {sortedPlayers.map((player, index) => (
                        <li key={player.id} className="bg-slate-800 p-4 rounded-lg shadow-md flex items-center justify-between transition-transform hover:scale-105">
                            <div className="flex items-center gap-4">
                                <span className={`text-2xl font-bold w-8 text-center ${getRankColor(index)}`}>
                                    {index + 1}
                                </span>
                                <span className="text-lg font-medium text-slate-100">{player.name}</span>
                            </div>
                            <div className="flex items-center gap-4 text-sm">
                                <span className="text-green-400 font-semibold">V: {player.wins}</span>
                                <span className="text-red-400 font-semibold">D: {player.losses}</span>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default Ranking;