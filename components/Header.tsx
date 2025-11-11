
import React from 'react';
import { PlayItLogo } from './Icons';

export const Header: React.FC = () => {
  return (
    <header className="flex items-center p-4 bg-slate-900/80 backdrop-blur-sm border-b border-slate-700/50 sticky top-0 z-10">
      <PlayItLogo className="w-8 h-8 mr-3" />
      <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500">
        PlayIt
      </h1>
    </header>
  );
};
