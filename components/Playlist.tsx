
import React from 'react';
import type { PlaylistItem } from '../types';
import { VideoIcon, AudioIcon, PlayIcon } from './Icons';

interface PlaylistProps {
  items: PlaylistItem[];
  currentIndex: number | null;
  onSelectItem: (index: number) => void;
}

export const Playlist: React.FC<PlaylistProps> = ({ items, currentIndex, onSelectItem }) => {
  if (items.length === 0) {
    return (
        <div className="flex-grow flex items-center justify-center text-center text-slate-500">
            <p>Your playlist is empty.</p>
        </div>
    );
  }

  return (
    <div className="flex-grow overflow-y-auto -mr-2 pr-2">
      <ul className="space-y-2">
        {items.map((item, index) => {
          const isVideo = item.file.type.startsWith('video/');
          const isActive = index === currentIndex;
          return (
            <li key={item.file.name + item.file.lastModified}>
              <button
                onClick={() => onSelectItem(index)}
                className={`w-full text-left p-3 rounded-lg flex items-center transition-all duration-200 ${
                  isActive
                    ? 'bg-purple-600/30 text-white shadow-md'
                    : 'bg-slate-700/50 hover:bg-slate-600/70'
                }`}
              >
                <div className="flex-shrink-0 w-8 text-center mr-3">
                    {isActive ? (
                        <PlayIcon className="w-6 h-6 text-purple-400" />
                    ) : isVideo ? (
                        <VideoIcon className="w-6 h-6 text-slate-400" />
                    ) : (
                        <AudioIcon className="w-6 h-6 text-slate-400" />
                    )}
                </div>

                <div className="flex-grow truncate">
                  <p className={`font-medium truncate ${isActive ? 'text-purple-300' : 'text-slate-200'}`}>{item.file.name}</p>
                  <p className="text-xs text-slate-400">{Math.round(item.file.size / 1024 / 1024 * 10) / 10} MB</p>
                </div>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
