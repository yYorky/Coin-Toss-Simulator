
import React from 'react';
import type { ParticipantStatus } from '../types';

interface ParticipantProps {
  id: number;
  status: ParticipantStatus;
  isWinner: boolean;
  size: number;
}

const Participant: React.FC<ParticipantProps> = ({ id, status, isWinner, size }) => {
  const baseClasses = 'flex items-center justify-center rounded-full font-bold transition-all duration-300 ease-in-out shadow-lg';

  const statusClasses = isWinner
    ? 'bg-amber-400 text-slate-900 ring-4 ring-amber-300 scale-110 z-10'
    : status === 'active'
    ? 'bg-sky-500 text-white'
    : 'bg-slate-700 text-slate-500 opacity-50';
  
  const styles: React.CSSProperties = {
    width: `${size}px`,
    height: `${size}px`,
    fontSize: `${Math.max(6, size * 0.35)}px`,
    lineHeight: 1,
  };

  return (
    <div className={`${baseClasses} ${statusClasses}`} style={styles}>
      {id}
    </div>
  );
};

export default React.memo(Participant);
