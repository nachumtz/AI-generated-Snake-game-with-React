import React, { useState } from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Terminal, Cpu } from 'lucide-react';

const App: React.FC = () => {
  const [currentScore, setCurrentScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  const handleScoreUpdate = (score: number) => {
    setCurrentScore(score);
    if (score > highScore) {
      setHighScore(score);
    }
  };

  return (
    <div className="min-h-screen bg-black text-cyan-500 overflow-hidden relative selection:bg-magenta-500 selection:text-white flicker">
      {/* Dynamic Background Noise */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" 
           style={{
             backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E")`
           }}>
      </div>
      
      {/* Grid Overlay */}
      <div 
        className="fixed inset-0 z-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: 'linear-gradient(#0ff 1px, transparent 1px), linear-gradient(90deg, #0ff 1px, transparent 1px)',
          backgroundSize: '30px 30px',
        }}
      />

      {/* Main Container */}
      <div className="relative z-10 container mx-auto h-screen flex flex-col md:flex-row gap-6 p-6 items-center justify-center">
        
        {/* Left Module: Stats & ID */}
        <div className="flex-1 w-full max-w-sm flex flex-col items-center md:items-end space-y-8 order-1">
          <div className="text-right">
             <div className="inline-block border border-cyan-500 p-2 mb-2 bg-black/80">
                <span className="text-xs tracking-widest text-fuchsia-500 animate-pulse">:: SYSTEM_ID_9921 ::</span>
             </div>
             <h1 className="text-6xl md:text-8xl font-black leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500 glitch-text" data-text="SNAKE.EXE">
              SNAKE.EXE
            </h1>
            <p className="text-cyan-600 text-sm mt-1 tracking-[0.5em]">// PROTOCOL_INITIATED</p>
          </div>

          <div className="w-full bg-black/90 border-2 border-cyan-500 p-4 relative shadow-[0_0_20px_rgba(34,211,238,0.2)]">
            <div className="absolute -top-3 -left-3 w-6 h-6 border-t-2 border-l-2 border-fuchsia-500"></div>
            <div className="absolute -bottom-3 -right-3 w-6 h-6 border-b-2 border-r-2 border-fuchsia-500"></div>
            
            <div className="flex justify-between items-end border-b border-cyan-900/50 pb-2 mb-2">
              <span className="text-cyan-700 text-lg">DATA_PACKETS</span>
              <span className="text-4xl text-cyan-400 drop-shadow-[0_0_8px_#0ff]">{currentScore.toString().padStart(4, '0')}</span>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-fuchsia-700 text-sm flex items-center gap-2">
                <Terminal size={14} /> MAX_MEMORY
              </span>
              <span className="text-xl text-fuchsia-500">{highScore.toString().padStart(4, '0')}</span>
            </div>
          </div>
        </div>

        {/* Center Module: Game Terminal */}
        <div className="order-2 border-4 border-gray-800 bg-black shadow-[0_0_50px_rgba(0,0,0,0.8)] relative">
          {/* Decorative connectors */}
          <div className="absolute top-1/2 -left-4 w-4 h-8 bg-gray-800 border-r border-gray-700"></div>
          <div className="absolute top-1/2 -right-4 w-4 h-8 bg-gray-800 border-l border-gray-700"></div>
          
          <SnakeGame onScoreUpdate={handleScoreUpdate} />
        </div>

        {/* Right Module: Audio Control */}
        <div className="flex-1 w-full max-w-sm flex flex-col items-center md:items-start order-3">
          <MusicPlayer />
          
          <div className="mt-6 border-l-2 border-cyan-900 pl-4 py-2 text-cyan-800 text-xs font-mono space-y-1">
            <div className="flex items-center gap-2">
              <Cpu size={12} className="animate-spin-slow" />
              <span>CPU_LOAD: 8%</span>
            </div>
            <p>>> UPLINK_ESTABLISHED</p>
            <p>>> ENCRYPTION: NONE</p>
            <p className="text-fuchsia-800 animate-pulse">>> AWAITING_INPUT...</p>
          </div>
        </div>

      </div>
      
      {/* Footer System Line */}
      <div className="fixed bottom-0 left-0 w-full bg-black border-t border-gray-900 text-gray-600 text-xs px-2 py-1 flex justify-between">
         <span>SYS_OS_V.4.20.9</span>
         <span>MEMORY_FREE: 64KB</span>
      </div>
    </div>
  );
};

export default App;