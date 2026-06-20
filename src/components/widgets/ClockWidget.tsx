import { useState, useEffect } from 'react';
import { Clock, Calendar } from 'lucide-react';
import { format } from 'date-fns';
import { GlassCard } from '@/components/ui/GlassCard';

export function ClockWidget() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <GlassCard hover glow className="h-full">
      <div className="flex items-center gap-2 mb-3">
        <Clock className="w-4 h-4 text-cyan-400" />
        <h3 className="text-sm font-semibold text-gray-300">System Time</h3>
      </div>
      <p className="text-4xl font-display font-bold text-white tracking-wider">
        {format(now, 'HH:mm:ss')}
      </p>
      <div className="flex items-center gap-2 mt-2 text-sm text-gray-400">
        <Calendar className="w-3.5 h-3.5" />
        <span>{format(now, 'EEEE, MMMM d, yyyy')}</span>
      </div>
    </GlassCard>
  );
}
