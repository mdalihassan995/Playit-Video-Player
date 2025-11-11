
import React, { useState, useCallback, useEffect } from 'react';
import type { PlaylistItem } from './types';
import { Header } from './components/Header';
import { FileSelector } from './components/FileSelector';
import { Playlist } from './components/Playlist';
import { Player } from './components/Player';
import { PlayItLogo } from './components/Icons';

const App: React.FC = () => {
  const [playlist, setPlaylist] = useState<PlaylistItem[]>([]);
  const [currentMediaIndex, setCurrentMediaIndex] = useState<number | null>(null);

  const handleFilesSelected = useCallback((files: FileList) => {
    const newItems: PlaylistItem[] = Array.from(files).map(file => ({
      file,
      url: URL.createObjectURL(file),
    }));
    
    // Revoke old URLs before setting new ones to prevent memory leaks if re-uploading
    playlist.forEach(item => URL.revokeObjectURL(item.url));

    setPlaylist(newItems);
    if (newItems.length > 0) {
      setCurrentMediaIndex(0);
    } else {
      setCurrentMediaIndex(null);
    }
  }, [playlist]);

  const handleSelectItem = useCallback((index: number) => {
    setCurrentMediaIndex(index);
  }, []);

  const handleMediaEnded = useCallback(() => {
    if (currentMediaIndex !== null && currentMediaIndex < playlist.length - 1) {
      setCurrentMediaIndex(currentMediaIndex + 1);
    }
  }, [currentMediaIndex, playlist.length]);
  
  // Cleanup object URLs on component unmount
  useEffect(() => {
    return () => {
      playlist.forEach(item => URL.revokeObjectURL(item.url));
    };
  }, [playlist]);

  const currentMedia = currentMediaIndex !== null ? playlist[currentMediaIndex] : null;

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 flex flex-col">
      <Header />
      <main className="flex-grow flex flex-col lg:flex-row overflow-hidden">
        <div className="w-full lg:w-1/3 xl:w-1/4 flex flex-col p-4 bg-slate-800/50 overflow-y-auto">
          <FileSelector onFilesSelected={handleFilesSelected} />
          <Playlist 
            items={playlist} 
            currentIndex={currentMediaIndex} 
            onSelectItem={handleSelectItem} 
          />
        </div>
        <div className="w-full lg:w-2/3 xl:w-3/4 p-4 flex items-center justify-center bg-black/20">
          {currentMedia ? (
            <Player 
              key={currentMedia.url}
              url={currentMedia.url} 
              type={currentMedia.file.type}
              onEnded={handleMediaEnded}
            />
          ) : (
            <div className="text-center text-slate-500 flex flex-col items-center">
              <PlayItLogo className="w-24 h-24 opacity-20 mb-4" />
              <h2 className="text-2xl font-bold">Welcome to PlayIt</h2>
              <p>Select your video or audio files to begin.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
