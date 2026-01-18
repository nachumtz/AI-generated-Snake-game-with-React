import { Track } from './types';

export const CANVAS_SIZE = 500;
export const GRID_SIZE = 20; // 25x25 grid
export const CELL_SIZE = CANVAS_SIZE / GRID_SIZE;
export const INITIAL_SPEED = 80;

export const INITIAL_SNAKE = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];

export const PLAYLIST: Track[] = [
  {
    id: 1,
    title: "Cyberpunk Drift",
    artist: "AI Composer Alpha",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    duration: "6:12"
  },
  {
    id: 2,
    title: "Neon Horizon",
    artist: "Neural Network Beats",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
    duration: "4:30"
  },
  {
    id: 3,
    title: "Binary Sunset",
    artist: "Deep Learning Orchestra",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    duration: "5:45"
  }
];
