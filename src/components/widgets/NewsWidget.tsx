import { Newspaper } from 'lucide-react';
import { GlassCard } from '@/components/ui/GlassCard';
import { Badge } from '@/components/ui/Badge';
import { sampleNews } from '@/lib/sampleData';

export function NewsWidget() {
  return (
    <GlassCard hover className="h-full">
      <div className="flex items-center gap-2 mb-4">
        <Newspaper className="w-4 h-4 text-purple-400" />
        <h3 className="text-sm font-semibold text-gray-300">Tech News</h3>
      </div>
      <div className="space-y-3">
        {sampleNews.map((item) => (
          <div key={item.id} className="group cursor-pointer">
            <div className="flex items-start gap-2">
              <div className="w-1 h-full min-h-[40px] rounded-full bg-gradient-to-b from-cyan-500 to-purple-500 opacity-50 group-hover:opacity-100 transition-opacity" />
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-200 group-hover:text-cyan-400 transition-colors line-clamp-2">
                  {item.title}
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-[10px] text-gray-500">{item.source}</span>
                  <span className="text-[10px] text-gray-600">•</span>
                  <span className="text-[10px] text-gray-500">{item.time}</span>
                  <Badge variant="purple" className="text-[9px] py-0">
                    {item.category}
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}
