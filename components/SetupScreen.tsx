
import React, { useState } from 'react';

interface SetupScreenProps {
  onStart: (count: number) => void;
}

const SetupScreen: React.FC<SetupScreenProps> = ({ onStart }) => {
  const [count, setCount] = useState<number>(16);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (count >= 2) {
      onStart(count);
    }
  };

  return (
    <div className="bg-slate-800 p-8 rounded-xl shadow-2xl border border-slate-700 w-full max-w-md text-center">
      <h2 className="text-3xl font-bold text-cyan-400 mb-6">Welcome!</h2>
      <p className="text-slate-400 mb-8">Enter the number of participants to begin the coin toss elimination tournament.</p>
      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <input
          type="number"
          value={count}
          onChange={(e) => setCount(parseInt(e.target.value, 10) || 0)}
          min="2"
          max="1000"
          className="bg-slate-900 border-2 border-slate-700 text-white text-center text-2xl font-bold p-4 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 focus:outline-none transition"
          aria-label="Number of participants"
        />
        <button
          type="submit"
          disabled={count < 2}
          className="w-full bg-cyan-600 text-white font-bold text-lg py-4 px-6 rounded-lg hover:bg-cyan-500 focus:outline-none focus:ring-4 focus:ring-cyan-500/50 transition-transform transform hover:scale-105 disabled:bg-slate-600 disabled:cursor-not-allowed disabled:hover:scale-100"
        >
          Start Tournament
        </button>
      </form>
    </div>
  );
};

export default SetupScreen;
