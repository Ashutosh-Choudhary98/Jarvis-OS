import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CheckSquare,
  FileText,
  Bot,
  TrendingUp,
  ArrowRight,
  Sparkles,
  Activity,
  Clock,
} from 'lucide-react';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { ClockWidget } from '@/components/widgets/ClockWidget';
import { WeatherWidget } from '@/components/widgets/WeatherWidget';
import { NewsWidget } from '@/components/widgets/NewsWidget';
import { useApp } from '@/store/AppContext';
import { generateProductivityInsight } from '@/lib/ai';
import { priorityColors } from '@/lib/sampleData';
import { formatRelativeTime } from '@/lib/utils';

export function DashboardPage() {
  const { state } = useApp();
  const pendingTasks = state.tasks.filter((t) => !t.completed);
  const completedTasks = state.tasks.filter((t) => t.completed);
  const completionRate = state.tasks.length > 0 ? Math.round((completedTasks.length / state.tasks.length) * 100) : 0;
  const insight = generateProductivityInsight(state);
  const upcomingEvents = state.events.slice(0, 3);
  const recentActivity = state.activities.slice(0, 5);

  const quickActions = [
    { icon: Bot, label: 'Ask JARVIS', path: '/os/assistant', color: 'from-cyan-500 to-blue-600' },
    { icon: CheckSquare, label: 'Add Task', path: '/os/productivity', color: 'from-purple-500 to-pink-600' },
    { icon: FileText, label: 'Upload Doc', path: '/os/documents', color: 'from-amber-500 to-orange-600' },
  ];

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display text-2xl md:text-3xl font-bold text-white">
          Welcome back, <span className="gradient-text">{state.profile.name.split(' ')[0]}</span>
        </h1>
        <p className="text-gray-400 mt-1">Your AI-powered command center is online and ready.</p>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Tasks Done', value: `${completedTasks.length}/${state.tasks.length}`, icon: CheckSquare, color: 'text-emerald-400' },
          { label: 'Focus Score', value: `${completionRate}%`, icon: TrendingUp, color: 'text-cyan-400' },
          { label: 'Notes', value: state.notes.length, icon: FileText, color: 'text-purple-400' },
          { label: 'Documents', value: state.documents.length, icon: Activity, color: 'text-amber-400' },
        ].map((stat, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
            <GlassCard hover className="text-center">
              <stat.icon className={`w-5 h-5 ${stat.color} mx-auto mb-2`} />
              <p className="text-2xl font-display font-bold text-white">{stat.value}</p>
              <p className="text-xs text-gray-500 mt-1">{stat.label}</p>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      <GlassCard glow className="border-cyan-500/20">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/20 flex items-center justify-center flex-shrink-0">
            <Sparkles className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-cyan-400 mb-1">AI Productivity Insight</h3>
            <p className="text-sm text-gray-300 leading-relaxed">{insight}</p>
          </div>
        </div>
      </GlassCard>

      <div className="flex flex-wrap gap-3">
        {quickActions.map((action) => (
          <Link key={action.label} to={action.path}>
            <Button variant="secondary" size="sm">
              <div className={`w-6 h-6 rounded-lg bg-gradient-to-br ${action.color} flex items-center justify-center`}>
                <action.icon className="w-3.5 h-3.5 text-white" />
              </div>
              {action.label}
            </Button>
          </Link>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <GlassCard>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-gray-300">Priority Tasks</h3>
              <Link to="/os/productivity" className="text-xs text-cyan-400 hover:underline flex items-center gap-1">
                View all <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="space-y-2">
              {pendingTasks.slice(0, 4).map((task) => {
                const colors = priorityColors[task.priority];
                return (
                  <div key={task.id} className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/[0.07] transition-all">
                    <div className={`w-2 h-2 rounded-full ${colors.bg.replace('/20', '')}`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-200 truncate">{task.title}</p>
                      {task.dueDate && (
                        <p className="text-[10px] text-gray-500 flex items-center gap-1 mt-0.5">
                          <Clock className="w-3 h-3" /> Due {task.dueDate}
                        </p>
                      )}
                    </div>
                    <Badge variant={task.priority === 'critical' ? 'red' : task.priority === 'high' ? 'amber' : 'cyan'}>
                      {task.priority}
                    </Badge>
                  </div>
                );
              })}
              {pendingTasks.length === 0 && (
                <p className="text-sm text-gray-500 text-center py-4">All tasks completed! 🎉</p>
              )}
            </div>
          </GlassCard>

          <GlassCard>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-gray-300">Recent Activity</h3>
            </div>
            <div className="space-y-3">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center">
                    <Activity className="w-3.5 h-3.5 text-gray-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-300">
                      <span className="text-gray-500">{activity.action}</span> — {activity.target}
                    </p>
                  </div>
                  <span className="text-[10px] text-gray-600">{formatRelativeTime(activity.timestamp)}</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        <div className="space-y-6">
          <ClockWidget />
          <WeatherWidget />

          <GlassCard>
            <h3 className="text-sm font-semibold text-gray-300 mb-3">Upcoming Events</h3>
            <div className="space-y-2">
              {upcomingEvents.map((event) => (
                <div key={event.id} className="p-3 rounded-xl bg-white/5">
                  <p className="text-sm text-gray-200">{event.title}</p>
                  <p className="text-[10px] text-gray-500 mt-1">{event.date} at {event.time}</p>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>

      <NewsWidget />
    </div>
  );
}
