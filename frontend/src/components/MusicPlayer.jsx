import React, { useState, useRef } from 'react';
import { Play, Pause } from 'lucide-react';

const MusicPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(err => {
        console.log('Audio play failed:', err);
      });
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="fixed top-6 right-6 z-40">
      <button
        onClick={togglePlay}
        className="group relative w-14 h-14 bg-[#A8B89F] hover:bg-[#8F9E8A] rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-110 flex items-center justify-center"
        aria-label={isPlaying ? 'Pause music' : 'Play music'}
      >
        {isPlaying ? (
          <Pause className="w-6 h-6 text-white" fill="currentColor" />
        ) : (
          <Play className="w-6 h-6 text-white ml-0.5" fill="currentColor" />
        )}
        
        {/* Animated ripple effect when playing */}
        {isPlaying && (
          <>
            <span className="absolute inset-0 rounded-full bg-[#A8B89F] animate-ping opacity-20"></span>
            <span className="absolute inset-0 rounded-full bg-[#A8B89F] animate-pulse opacity-30"></span>
          </>
        )}
      </button>

      {/* Tooltip */}
      <div className="absolute top-full right-0 mt-2 px-3 py-1 bg-[#5A6F5C] text-white text-xs rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
        {isPlaying ? 'Pause' : 'Play'} music
      </div>

      {/* Audio element with placeholder path */}
      <audio
        ref={audioRef}
        src="/music/wedding-song.mp3"
        loop
        onEnded={() => setIsPlaying(false)}
        onError={() => console.log('Audio file not found - using placeholder path')}
      />
    </div>
  );
};

export default MusicPlayer;
