import React, { useRef, useState, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music, Activity } from 'lucide-react';
import { PLAYLIST } from '../constants';
import NeonButton from './NeonButton';

const MusicPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [volume, setVolume] = useState(0.5);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = PLAYLIST[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Audio play failed:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      setProgress((current / duration) * 100);
    }
  };

  const handleTrackEnd = () => {
    handleNext();
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % PLAYLIST.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + PLAYLIST.length) % PLAYLIST.length);
    setIsPlaying(true);
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="w-full bg-black border border-fuchsia-600 p-4 relative group">
      {/* Corner Accents */}
      <div className="absolute top-0 right-0 w-2 h-2 bg-fuchsia-600"></div>
      <div className="absolute bottom-0 left-0 w-2 h-2 bg-fuchsia-600"></div>
      
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleTrackEnd}
      />
      
      {/* Header */}
      <div className="flex items-center gap-3 mb-6 border-b border-fuchsia-900/50 pb-2">
        <Activity className="w-5 h-5 text-fuchsia-500 animate-pulse" />
        <span className="text-fuchsia-500 tracking-widest text-lg">AUDIO_BUFFER</span>
        <div className="flex-1 h-px bg-fuchsia-900/30"></div>
        <span className="text-[10px] text-fuchsia-800">CH_01</span>
      </div>

      {/* Track Info */}
      <div className="mb-6 relative overflow-hidden">
        <div className="text-xs text-cyan-600 mb-1">>> NOW_PLAYING</div>
        <h3 className="text-2xl text-white truncate font-bold drop-shadow-[0_0_5px_rgba(255,255,255,0.5)]">
          {currentTrack.title.toUpperCase()}
        </h3>
        <p className="text-fuchsia-400 text-sm truncate opacity-80">{currentTrack.artist.toUpperCase()}</p>
      </div>

      {/* Retro Progress Bar */}
      <div className="w-full mb-6">
        <div className="flex justify-between text-[10px] text-gray-500 mb-1 font-mono">
           <span>00:00</span>
           <span>{currentTrack.duration}</span>
        </div>
        <div className="h-4 bg-gray-900 border border-gray-700 relative">
          <div 
            className="h-full bg-fuchsia-600 relative overflow-hidden"
            style={{ width: `${progress}%` }}
          >
            {/* Striped pattern overlay */}
            <div className="absolute inset-0 w-full h-full" 
                 style={{backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 5px, rgba(0,0,0,0.5) 5px, rgba(0,0,0,0.5) 10px)'}}>
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-3 gap-2 mb-6">
        <button 
          onClick={handlePrev}
          className="border border-gray-700 hover:border-fuchsia-500 hover:text-fuchsia-500 hover:bg-fuchsia-500/10 text-gray-500 py-3 flex justify-center transition-all"
        >
          <SkipBack size={20} />
        </button>
        
        <button 
          onClick={togglePlay}
          className="border border-fuchsia-500 bg-fuchsia-500/10 text-fuchsia-400 hover:bg-fuchsia-500 hover:text-black py-3 flex justify-center transition-all shadow-[0_0_10px_rgba(217,70,239,0.2)]"
        >
          {isPlaying ? <Pause size={20} /> : <Play size={20} />}
        </button>

        <button 
          onClick={handleNext}
          className="border border-gray-700 hover:border-fuchsia-500 hover:text-fuchsia-500 hover:bg-fuchsia-500/10 text-gray-500 py-3 flex justify-center transition-all"
        >
          <SkipForward size={20} />
        </button>
      </div>

      {/* Volume */}
      <div className="flex items-center gap-3 border-t border-gray-900 pt-4">
        <Volume2 size={16} className="text-gray-600" />
        <div className="flex-1 flex gap-0.5 h-3">
            {[...Array(10)].map((_, i) => (
                <div 
                    key={i}
                    onClick={() => setVolume((i + 1) / 10)}
                    className={`flex-1 cursor-pointer transition-colors ${
                        (i + 1) / 10 <= volume ? 'bg-cyan-500 shadow-[0_0_5px_#0ff]' : 'bg-gray-800'
                    }`}
                />
            ))}
        </div>
      </div>
    </div>
  );
};

export default MusicPlayer;