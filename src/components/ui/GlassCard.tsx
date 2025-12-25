import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glow?: 'cyan' | 'pink' | 'purple' | 'none';
  gradient?: boolean;
}

export function GlassCard({
  children,
  className,
  hover = false,
  glow = 'none',
  gradient = false,
}: GlassCardProps) {
  const glowClasses = {
    cyan: 'glow-cyan',
    pink: 'glow-pink',
    purple: 'glow-purple',
    none: '',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={cn(
        hover ? 'glass-card-hover' : 'glass-card',
        gradient && 'gradient-border',
        glow !== 'none' && glowClasses[glow],
        className
      )}
    >
      {children}
    </motion.div>
  );
}

interface StatCardProps {
  title: string;
  value: string | number;
  change?: number;
  icon: React.ReactNode;
  prefix?: string;
  onClick?: () => void;
}

export function StatCard({ title, value, change, icon, prefix = '', onClick }: StatCardProps) {
  return (
    <GlassCard 
      hover 
      className={cn("p-6 relative overflow-hidden", onClick && "cursor-pointer")}
    >
      <div className="flex items-start justify-between" onClick={onClick}>
        <div>
          <p className="text-sm text-muted-foreground mb-1">{title}</p>
          <p className="text-2xl md:text-3xl font-bold font-display">
            {prefix}{value}
          </p>
          {change !== undefined && (
            <div className={cn(
              'metric-badge mt-2',
              change >= 0 ? 'positive' : 'negative'
            )}>
              {change >= 0 ? '↑' : '↓'} {Math.abs(change)}%
            </div>
          )}
        </div>
        <div className="p-3 rounded-lg bg-primary/10 text-primary">
          {icon}
        </div>
      </div>
      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-radial from-primary/10 to-transparent pointer-events-none" />
    </GlassCard>
  );
}
