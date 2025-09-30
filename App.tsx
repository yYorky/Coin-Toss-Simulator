
import React, { useState, useCallback, useMemo, useRef, useLayoutEffect } from 'react';
import { GameState, type RoundHistoryEntry, type Participant } from './types';
import SetupScreen from './components/SetupScreen';
import ParticipantComponent from './components/Participant';
import Controls from './components/Controls';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.SETUP);
  const [roundHistory, setRoundHistory] = useState<RoundHistoryEntry[]>([]);
  const [currentRoundIndex, setCurrentRoundIndex] = useState<number>(0);
  const [winnerId, setWinnerId] = useState<number | null>(null);
  const [participantSize, setParticipantSize] = useState<number>(40);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleStart = useCallback((count: number) => {
    if (count < 2) return;
    const initialParticipants: Participant[] = Array.from({ length: count }, (_, i) => ({
      id: i + 1,
      status: 'active',
    }));
    const initialHistoryEntry: RoundHistoryEntry = {
      participants: initialParticipants,
      stats: { heads: 0, tails: 0 },
    };
    setRoundHistory([initialHistoryEntry]);
    setCurrentRoundIndex(0);
    setWinnerId(null);
    setGameState(GameState.IN_PROGRESS);
  }, []);

  const handleNextRound = useCallback(() => {
    if (gameState !== GameState.IN_PROGRESS) return;
    const lastRound = roundHistory[roundHistory.length - 1];
    if (lastRound.participants.filter(p => p.status === 'active').length <= 1) return;

    let heads = 0;
    let tails = 0;
    const nextParticipants = lastRound.participants.map(p => {
      if (p.status === 'eliminated') {
        return p;
      }
      const isHeads = Math.random() < 0.5;
      if (isHeads) {
        heads++;
        return { ...p, status: 'active' as const };
      } else {
        tails++;
        return { ...p, status: 'eliminated' as const };
      }
    });

    const newHistoryEntry: RoundHistoryEntry = {
      participants: nextParticipants,
      stats: { heads, tails },
    };
    setRoundHistory(prev => [...prev, newHistoryEntry]);
    setCurrentRoundIndex(prev => prev + 1);

    const activeParticipants = nextParticipants.filter(p => p.status === 'active');
    if (activeParticipants.length <= 1) {
      setGameState(GameState.FINISHED);
      if (activeParticipants.length === 1) {
        setWinnerId(activeParticipants[0].id);
      }
    }
  }, [gameState, roundHistory]);

  const handleHistoryChange = useCallback((direction: 'prev' | 'next') => {
    if (direction === 'prev') {
      setCurrentRoundIndex(i => Math.max(0, i - 1));
    } else {
      setCurrentRoundIndex(i => Math.min(roundHistory.length - 1, i + 1));
    }
  }, [roundHistory.length]);

  const handleReset = useCallback(() => {
    setGameState(GameState.SETUP);
    setRoundHistory([]);
    setCurrentRoundIndex(0);
    setWinnerId(null);
  }, []);

  const currentRoundData = useMemo(() => roundHistory[currentRoundIndex], [roundHistory, currentRoundIndex]);
  const activeParticipantCount = useMemo(() => {
    return currentRoundData?.participants.filter(p => p.status === 'active').length || 0;
  }, [currentRoundData]);

  const participantCount = currentRoundData?.participants.length;

  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container || !participantCount) return;

    const observer = new ResizeObserver(() => {
      const { width, height } = container.getBoundingClientRect();
      if (width === 0 || height === 0 || participantCount === 0) return;

      const aspectRatio = width / height;
      const cols = Math.ceil(Math.sqrt(participantCount * aspectRatio));
      const rows = Math.ceil(participantCount / cols);
      
      const cellWidth = width / cols;
      const cellHeight = height / rows;

      const size = Math.min(cellWidth, cellHeight);
      const gap = size * 0.15; // 15% gap for spacing
      
      setParticipantSize(Math.max(8, size - gap)); // Set a minimum size of 8px
    });

    observer.observe(container);
    return () => observer.disconnect();
  }, [participantCount]);

  const renderContent = () => {
    if (gameState === GameState.SETUP) {
      return <SetupScreen onStart={handleStart} />;
    }

    if (!currentRoundData) {
        return <div className="text-center text-slate-400">Loading...</div>;
    }

    return (
      <div 
        ref={containerRef}
        className="w-full h-full flex flex-wrap justify-center items-center content-center p-2"
        style={{ gap: `${Math.max(2, participantSize * 0.15)}px` }}
      >
        {currentRoundData.participants.map(p => (
          <ParticipantComponent 
            key={p.id} 
            id={p.id} 
            status={p.status} 
            isWinner={p.id === winnerId}
            size={participantSize}
          />
        ))}
      </div>
    );
  };
  
  const totalRounds = roundHistory.length > 0 ? roundHistory.length - 1 : 0;

  return (
    <div className="bg-slate-900 text-white min-h-screen flex flex-col items-center p-4 font-sans antialiased">
      <header className="w-full max-w-7xl mb-4">
        <div className="flex flex-wrap justify-between items-center gap-4 bg-slate-800/50 rounded-lg p-3 sm:p-4 shadow-lg">
          <h1 className="text-xl sm:text-2xl font-bold text-cyan-400 tracking-wider">
            Coin Toss Eliminator
          </h1>
          <div className="flex items-center flex-wrap justify-end gap-4 sm:gap-6">
            {gameState !== GameState.SETUP && currentRoundData && (
              <div className="text-right">
                  <p className="text-base sm:text-lg font-semibold text-slate-300">
                      Round <span className="text-cyan-400">{currentRoundIndex}</span>
                      {gameState === GameState.FINISHED && ` of ${totalRounds}`}
                  </p>
                  {currentRoundIndex > 0 && (
                      <p className="text-xs sm:text-sm text-slate-400">
                          <span className="text-emerald-400">{currentRoundData.stats.heads} H</span>, 
                          <span className="text-rose-400"> {currentRoundData.stats.tails} T</span>
                      </p>
                  )}
              </div>
            )}
            <Controls
                gameState={gameState}
                onNextRound={handleNextRound}
                onHistoryChange={handleHistoryChange}
                onReset={handleReset}
                isNextDisabled={gameState === GameState.IN_PROGRESS && activeParticipantCount <= 1}
                isPrevHistoryDisabled={currentRoundIndex === 0}
                isNextHistoryDisabled={currentRoundIndex === roundHistory.length - 1}
            />
          </div>
        </div>
      </header>

      <main className="flex-grow flex items-center justify-center w-full overflow-hidden">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;
