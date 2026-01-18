import React from 'react';

interface NeonButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'cyan' | 'magenta' | 'green';
  active?: boolean;
}

const NeonButton: React.FC<NeonButtonProps> = ({ 
  children, 
  variant = 'cyan', 
  active = false,
  className = '', 
  ...props 
}) => {
  const baseStyle = "relative px-8 py-3 font-bold uppercase tracking-widest transition-all duration-75 border-2 focus:outline-none group overflow-hidden";
  
  const variants = {
    cyan: `
      border-cyan-500 text-cyan-500 
      hover:bg-cyan-500 hover:text-black 
      hover:shadow-[2px_2px_0px_#fff]
      active:translate-y-1 active:shadow-none
    `,
    magenta: `
      border-fuchsia-500 text-fuchsia-500 
      hover:bg-fuchsia-500 hover:text-black 
      hover:shadow-[2px_2px_0px_#fff]
      active:translate-y-1 active:shadow-none
    `,
    green: `
      border-green-500 text-green-500 
      hover:bg-green-500 hover:text-black 
      hover:shadow-[2px_2px_0px_#fff]
      active:translate-y-1 active:shadow-none
    `,
  };

  return (
    <button 
      className={`${baseStyle} ${variants[variant]} ${className}`}
      {...props}
    >
      {/* Glitch Overlay on Hover */}
      <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 pointer-events-none animate-pulse"></span>
      <span className="relative z-10">{children}</span>
    </button>
  );
};

export default NeonButton;