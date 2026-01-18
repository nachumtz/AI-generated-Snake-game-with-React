import React, { useEffect, useRef, useState, useCallback } from 'react';
import { CANVAS_SIZE, CELL_SIZE, GRID_SIZE, INITIAL_SNAKE, INITIAL_SPEED } from '../constants';
import { Direction, GameStatus, Position } from '../types';
import NeonButton from './NeonButton';
import { Play, RotateCcw, AlertTriangle, Terminal } from 'lucide-react';

interface SnakeGameProps {
  onScoreUpdate: (score: number) => void;
}

const SnakeGame: React.FC<SnakeGameProps> = ({ onScoreUpdate }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // Game State
  const [snake, setSnake] = useState<Position[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Position>({ x: 15, y: 15 });
  const [direction, setDirection] = useState<Direction>(Direction.RIGHT);
  const [status, setStatus] = useState<GameStatus>('IDLE');
  const [score, setScore] = useState(0);
  
  // Refs
  const directionRef = useRef<Direction>(Direction.RIGHT);
  const nextDirectionRef = useRef<Direction>(Direction.RIGHT);
  const gameLoopRef = useRef<number | null>(null);

  // Initialize/Reset Game
  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(Direction.RIGHT);
    directionRef.current = Direction.RIGHT;
    nextDirectionRef.current = Direction.RIGHT;
    setScore(0);
    onScoreUpdate(0);
    setStatus('PLAYING');
    spawnFood(INITIAL_SNAKE);
  };

  const spawnFood = (currentSnake: Position[]) => {
    let newFood: Position;
    let isColliding;
    do {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // eslint-disable-next-line no-loop-func
      isColliding = currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
    } while (isColliding);
    setFood(newFood);
  };

  const gameOver = () => {
    setStatus('GAME_OVER');
    if (gameLoopRef.current) clearInterval(gameLoopRef.current);
  };

  const moveSnake = useCallback(() => {
    setSnake((prevSnake) => {
      const currentDir = nextDirectionRef.current;
      directionRef.current = currentDir;
      setDirection(currentDir);

      const head = prevSnake[0];
      const newHead = { ...head };

      switch (currentDir) {
        case Direction.UP: newHead.y -= 1; break;
        case Direction.DOWN: newHead.y += 1; break;
        case Direction.LEFT: newHead.x -= 1; break;
        case Direction.RIGHT: newHead.x += 1; break;
      }

      // Check Walls
      if (
        newHead.x < 0 || 
        newHead.x >= GRID_SIZE || 
        newHead.y < 0 || 
        newHead.y >= GRID_SIZE
      ) {
        gameOver();
        return prevSnake;
      }

      // Check Self Collision
      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        gameOver();
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check Food
      if (newHead.x === food.x && newHead.y === food.y) {
        const newScore = score + 10;
        setScore(newScore);
        onScoreUpdate(newScore);
        spawnFood(newSnake);
      } else {
        newSnake.pop(); 
      }

      return newSnake;
    });
  }, [food, score, onScoreUpdate]);

  // Input
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }

      const currentDir = directionRef.current;

      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (currentDir !== Direction.DOWN) nextDirectionRef.current = Direction.UP;
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (currentDir !== Direction.UP) nextDirectionRef.current = Direction.DOWN;
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (currentDir !== Direction.RIGHT) nextDirectionRef.current = Direction.LEFT;
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (currentDir !== Direction.LEFT) nextDirectionRef.current = Direction.RIGHT;
          break;
        case ' ':
          if (status === 'PLAYING') setStatus('PAUSED');
          else if (status === 'PAUSED') setStatus('PLAYING');
          else if (status === 'IDLE' || status === 'GAME_OVER') resetGame();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [status]);

  // Loop
  useEffect(() => {
    if (status === 'PLAYING') {
      gameLoopRef.current = window.setInterval(moveSnake, INITIAL_SPEED);
    } else {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    }
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [status, moveSnake]);

  // Render
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear with Darker Black
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

    // Draw Grid (Very subtle digital lines)
    ctx.strokeStyle = '#051a1a';
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * CELL_SIZE, 0);
      ctx.lineTo(i * CELL_SIZE, CANVAS_SIZE);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * CELL_SIZE);
      ctx.lineTo(CANVAS_SIZE, i * CELL_SIZE);
      ctx.stroke();
    }

    // Snake
    snake.forEach((segment, index) => {
      const isHead = index === 0;
      const alpha = Math.max(0.2, 1 - (index / (snake.length + 5)));
      
      // Raw Cyan Color
      ctx.fillStyle = isHead ? '#ffffff' : `rgba(0, 255, 255, ${alpha})`; 
      
      // Hard Glitch Shadow (No Soft blur)
      if (isHead) {
          ctx.shadowColor = '#0ff';
          ctx.shadowBlur = 15;
      } else {
          ctx.shadowBlur = 0;
      }
      
      // Pixel-perfect rectangle
      ctx.fillRect(
        segment.x * CELL_SIZE, 
        segment.y * CELL_SIZE, 
        CELL_SIZE - 1, 
        CELL_SIZE - 1
      );
      
      ctx.shadowBlur = 0;
    });

    // Food
    ctx.fillStyle = '#ff00ff'; // Pure Magenta
    ctx.shadowBlur = 10;
    ctx.shadowColor = '#ff00ff';
    ctx.fillRect(
      food.x * CELL_SIZE + 4,
      food.y * CELL_SIZE + 4,
      CELL_SIZE - 8,
      CELL_SIZE - 8
    );
    ctx.shadowBlur = 0;

  }, [snake, food]);

  return (
    <div className="relative flex flex-col items-center justify-center bg-black">
      <div className="relative">
        <canvas
          ref={canvasRef}
          width={CANVAS_SIZE}
          height={CANVAS_SIZE}
          className="block border-2 border-gray-900 bg-black"
        />

        {/* Status Overlays */}
        {status !== 'PLAYING' && (
          <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center z-20">
            {status === 'IDLE' && (
              <div className="text-center p-8 border border-cyan-500 bg-black shadow-[0_0_30px_rgba(0,255,255,0.2)]">
                <div className="text-6xl mb-4 text-cyan-400 glitch-text font-bold" data-text="READY?">READY?</div>
                <div className="text-xs text-cyan-800 mb-8 tracking-widest">INSERT_COIN_OR_PRESS_START</div>
                <NeonButton variant="cyan" onClick={resetGame} className="w-full flex justify-center items-center gap-2">
                  <Play size={18} /> INITIALIZE
                </NeonButton>
              </div>
            )}
            
            {status === 'PAUSED' && (
              <div className="text-center border-t-4 border-b-4 border-yellow-400 py-8 w-full bg-black/50 backdrop-blur">
                 <h2 className="text-4xl font-bold text-yellow-400 mb-2 animate-pulse tracking-widest">SYSTEM_HALTED</h2>
                 <p className="text-yellow-700 text-xs mb-6">WAITING_FOR_USER_RESUME_SIGNAL...</p>
                 <NeonButton variant="cyan" onClick={() => setStatus('PLAYING')}>
                  RESUME_PROCESS
                </NeonButton>
              </div>
            )}

            {status === 'GAME_OVER' && (
              <div className="text-center p-8 border-2 border-red-600 bg-red-900/10">
                <AlertTriangle size={48} className="mx-auto text-red-500 mb-4 animate-bounce" />
                <h2 className="text-5xl font-black text-red-500 mb-1 glitch-text" data-text="FATAL_ERROR">FATAL_ERROR</h2>
                <p className="text-red-400 text-lg mb-6 font-mono border-b border-red-800 pb-2">SEGMENTATION_FAULT</p>
                
                <div className="flex justify-between text-xs text-red-300 font-mono mb-8 w-64 mx-auto">
                    <span>FINAL_DATA:</span>
                    <span>{score}</span>
                </div>

                <NeonButton variant="magenta" onClick={resetGame} className="w-full flex justify-center gap-2">
                  <RotateCcw size={18} /> REBOOT_SYSTEM
                </NeonButton>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Footer Instructions */}
      <div className="w-full flex justify-between px-2 py-1 bg-gray-900 text-[10px] text-gray-500 font-mono mt-1 border border-gray-800">
        <span>INPUT: [WASD] / [ARROWS]</span>
        <span>INTERRUPT: [SPACE]</span>
      </div>
    </div>
  );
};

export default SnakeGame;