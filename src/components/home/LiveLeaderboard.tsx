import { useEffect, useState, useRef } from 'react';
import { io } from 'socket.io-client';
import { TrendingUp, TrendingDown, Minus, Flame } from 'lucide-react';
import { universities } from '@/data/universities';
import { GradientAvatar } from '@/components/ui/GradientAvatar';

interface LeaderboardEntry {
  id: string;
  score: number;
}

export function LiveLeaderboard() {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const prevLeaderboardRef = useRef<LeaderboardEntry[]>([]);
  const [trends, setTrends] = useState<Record<string, 'up' | 'down' | 'same'>>({});
  
  // Use a ref to store the socket so it persists
  const socketRef = useRef<any>(null);

  useEffect(() => {
    // Connect to the backend
    socketRef.current = io('http://localhost:3001');

    socketRef.current.on('connect', () => {
      console.log('Connected to live leaderboard server');
    });

    socketRef.current.on('leaderboard_update', (newLeaderboard: LeaderboardEntry[]) => {
      // Calculate trends
      const newTrends: Record<string, 'up' | 'down' | 'same'> = {};
      
      newLeaderboard.forEach((item, newIndex) => {
        const oldIndex = prevLeaderboardRef.current.findIndex(i => i.id === item.id);
        
        if (oldIndex === -1) {
          // New entry to the top 10
          newTrends[item.id] = 'up';
        } else if (newIndex < oldIndex) {
          newTrends[item.id] = 'up'; // Moved up the ranks
        } else if (newIndex > oldIndex) {
          newTrends[item.id] = 'down'; // Moved down
        } else {
          newTrends[item.id] = 'same'; // Stayed the same
        }
      });
      
      setTrends(newTrends);
      setLeaderboard(newLeaderboard);
      prevLeaderboardRef.current = newLeaderboard;
    });

    return () => {
      socketRef.current.disconnect();
    };
  }, []);

  // When a user clicks, simulate a "vote" that we send to the backend
  const handleVote = (id: string) => {
    if (socketRef.current) {
      socketRef.current.emit('vote', id);
    }
  };

  return (
    <div className="w-full rounded-3xl border border-sand-200 bg-white p-6 shadow-card">
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
            <Flame size={22} className="animate-pulse" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-ink">Live Trending</h2>
            <p className="text-sm text-ink-muted">Powered by WebSockets & Redis</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs font-semibold text-emerald-600">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
          </span>
          LIVE UPDATES
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {leaderboard.map((entry, index) => {
          const uni = universities.find((u) => u.id === entry.id);
          if (!uni) return null;
          
          const trend = trends[entry.id] || 'same';
          
          return (
            <div 
              key={entry.id}
              onClick={() => handleVote(entry.id)}
              className="group flex cursor-pointer items-center justify-between rounded-xl border border-sand-100 bg-sand-50 p-3 transition-colors hover:border-brand-300 hover:bg-brand-50"
            >
              <div className="flex items-center gap-4">
                <div className="flex w-6 items-center justify-center font-black text-ink-muted group-hover:text-brand-600">
                  {index + 1}
                </div>
                
                <GradientAvatar name={uni.shortName} gradient={uni.gradient} size="sm" />
                
                <div>
                  <h3 className="font-bold text-ink transition-colors group-hover:text-brand-700">
                    {uni.shortName}
                  </h3>
                  <p className="text-xs text-ink-muted">{uni.country}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-right">
                  <div className="font-bold text-ink">{entry.score}</div>
                  <div className="text-[10px] uppercase text-ink-muted">Score</div>
                </div>
                
                <div className="flex w-6 items-center justify-center">
                  {trend === 'up' && <TrendingUp size={18} className="text-emerald-500" />}
                  {trend === 'down' && <TrendingDown size={18} className="text-red-500" />}
                  {trend === 'same' && <Minus size={18} className="text-sand-400" />}
                </div>
              </div>
            </div>
          );
        })}
        {leaderboard.length === 0 && (
          <div className="py-8 text-center text-sm text-ink-muted">
            Connecting to live leaderboard...
          </div>
        )}
      </div>
    </div>
  );
}
