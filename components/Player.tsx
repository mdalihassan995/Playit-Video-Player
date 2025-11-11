
import React from 'react';

interface PlayerProps {
  url: string;
  type: string;
  onEnded: () => void;
}

export const Player: React.FC<PlayerProps> = ({ url, type, onEnded }) => {
  const isVideo = type.startsWith('video/');

  if (isVideo) {
    return (
      <video
        src={url}
        controls
        autoPlay
        onEnded={onEnded}
        className="max-w-full max-h-full rounded-lg shadow-2xl shadow-black/50 outline-none"
      />
    );
  }

  return (
    <div className="w-full max-w-2xl p-8 bg-slate-800 rounded-lg shadow-2xl shadow-black/50 flex flex-col items-center">
        <p className="text-lg text-slate-300 mb-6 truncate w-full text-center">Now Playing Audio</p>
        <audio
          src={url}
          controls
          autoPlay
          onEnded={onEnded}
          className="w-full outline-none"
        />
    </div>
  );
};
