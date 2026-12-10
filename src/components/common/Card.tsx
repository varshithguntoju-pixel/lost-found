import React from 'react';
import { cn } from '../../lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverEffect?: boolean;
  glow?: 'none' | 'violet' | 'cyan' | 'amber';
  children: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({
  hoverEffect = false,
  glow = 'none',
  className,
  children,
  ...props
}) => {
  const glowStyles = {
    none: '',
    violet: 'hover:border-violet-500/40 hover:shadow-glow-violet',
    cyan: 'hover:border-cyan-500/40 hover:shadow-glow-cyan',
    amber: 'hover:border-amber-500/40 hover:shadow-glow-cyan',
  };

  return (
    <div
      className={cn(
        'bg-[#151A24] border border-slate-800/80 rounded-2xl p-6 transition-all duration-300 shadow-card',
        hoverEffect && 'hover:-translate-y-1 hover:bg-[#181F2C]',
        glowStyles[glow],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
