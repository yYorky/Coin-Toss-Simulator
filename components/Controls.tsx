
import React from 'react';
import { GameState } from '../types';

interface ControlsProps {
  gameState: GameState;
  onNextRound: () => void;
  onHistoryChange: (direction: 'prev' | 'next') => void;
  onReset: () => void;
  isNextDisabled: boolean;
  isPrevHistoryDisabled: boolean;
  isNextHistoryDisabled: boolean;
}

const Button: React.FC<React.PropsWithChildren<React.ButtonHTMLAttributes<HTMLButtonElement>>> = ({ children, ...props }) => (
    <button
        {...props}
        className="bg-cyan-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-cyan-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-cyan-500 transition-transform transform hover:scale-105 disabled:bg-slate-600 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:opacity-70"
    >
        {children}
    </button>
);


const Controls: React.FC<ControlsProps> = ({
  gameState,
  onNextRound,
  onHistoryChange,
  onReset,
  isNextDisabled,
  isPrevHistoryDisabled,
  isNextHistoryDisabled,
}) => {
  if (gameState === GameState.SETUP) {
    return null;
  }

  return (
    <div className="flex flex-wrap justify-center items-center gap-2">
      {gameState === GameState.IN_PROGRESS && (
        <Button onClick={onNextRound} disabled={isNextDisabled}>
          Next Round
        </Button>
      )}

      {gameState === GameState.FINISHED && (
        <>
          <Button onClick={() => onHistoryChange('prev')} disabled={isPrevHistoryDisabled}>
            &larr; Prev
          </Button>
          <Button onClick={() => onHistoryChange('next')} disabled={isNextHistoryDisabled}>
            Next &rarr;
          </Button>
        </>
      )}
      
      <button
          onClick={onReset}
          className="bg-rose-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-rose-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-rose-500 transition-transform transform hover:scale-105"
      >
          Reset
      </button>
    </div>
  );
};

export default Controls;
