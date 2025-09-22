
import React, { useState, useEffect, useCallback } from 'react';
import { HashRouter, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { Player, Match } from './types';
import MatchLogger from './components/MatchLogger';
import Ranking from './components/Ranking';
import Scheduler from './components/Scheduler';
import BottomNav from './components/BottomNav';
import { Trophy, GameController, Calendar } from './components/Icons';

const App: React.FC = () => {
    const [players, setPlayers] = useState<Player[]>([]);
    const [matches, setMatches] = useState<Match[]>([]);

    useEffect(() => {
        try {
            const storedPlayers = localStorage.getItem('pingpong_players');
            const storedMatches = localStorage.getItem('pingpong_matches');

            if (storedPlayers) {
                setPlayers(JSON.parse(storedPlayers));
            } else {
                // Seed with initial data if none exists
                const initialPlayers: Player[] = [
                    { id: '1', name: 'Alice', wins: 2, losses: 1 },
                    { id: '2', name: 'Bob', wins: 1, losses: 2 },
                    { id: '3', name: 'Charlie', wins: 0, losses: 0 },
                ];
                setPlayers(initialPlayers);
            }

            if (storedMatches) {
                setMatches(JSON.parse(storedMatches));
            } else {
                 const initialMatches: Match[] = [
                    { id: 'm1', player1Id: '1', player2Id: '2', player1Score: 11, player2Score: 8, winnerId: '1', date: new Date().toISOString() },
                    { id: 'm2', player1Id: '1', player2Id: '2', player1Score: 5, player2Score: 11, winnerId: '2', date: new Date().toISOString() },
                    { id: 'm3', player1Id: '1', player2Id: '2', player1Score: 11, player2Score: 9, winnerId: '1', date: new Date().toISOString() },
                 ];
                 setMatches(initialMatches);
            }
        } catch (error) {
            console.error("Failed to parse from localStorage", error);
        }
    }, []);

    useEffect(() => {
        localStorage.setItem('pingpong_players', JSON.stringify(players));
    }, [players]);

    useEffect(() => {
        localStorage.setItem('pingpong_matches', JSON.stringify(matches));
    }, [matches]);

    const addPlayer = (name: string): Player => {
        const newPlayer: Player = { id: crypto.randomUUID(), name, wins: 0, losses: 0 };
        setPlayers(prev => [...prev, newPlayer]);
        return newPlayer;
    };

    const addMatch = useCallback((match: Omit<Match, 'id' | 'date'>) => {
        const newMatch: Match = { ...match, id: crypto.randomUUID(), date: new Date().toISOString() };
        setMatches(prev => [newMatch, ...prev]);

        setPlayers(prevPlayers => prevPlayers.map(p => {
            if (p.id === newMatch.winnerId) {
                return { ...p, wins: p.wins + 1 };
            }
            if (p.id === newMatch.player1Id || p.id === newMatch.player2Id) {
                if(p.id !== newMatch.winnerId) {
                     return { ...p, losses: p.losses + 1 };
                }
            }
            return p;
        }));
    }, []);
    
    return (
        <HashRouter>
            <div className="min-h-screen bg-slate-900 font-sans flex flex-col">
                <main className="flex-grow container mx-auto p-4 pb-24 max-w-lg">
                    <Routes>
                        <Route path="/" element={<MatchLogger players={players} addPlayer={addPlayer} addMatch={addMatch} />} />
                        <Route path="/ranking" element={<Ranking players={players} />} />
                        <Route path="/schedule" element={<Scheduler players={players} />} />
                    </Routes>
                </main>
                <BottomNav />
            </div>
        </HashRouter>
    );
};

export default App;
