import { motion, type HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';

interface GlassCardProps extends HTMLMotionProps<'div'> {
  hover?: boolean;
  glow?: boolean;
}

export function GlassCard({ className, hover = false, glow = false, children, ...props }: GlassCardProps) {
  return (
    <motion.div
      className={cn(
        'glass rounded-2xl p-5',
        hover && 'transition-all duration-300 hover:border-cyan-500/30 hover:shadow-lg hover:shadow-cyan-500/5',
        glow && 'glow-cyan',
        className,
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
}
