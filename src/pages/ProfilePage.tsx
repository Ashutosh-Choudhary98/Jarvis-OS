import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  User,
  Mail,
  Calendar,
  TrendingUp,
  Activity,
  Sparkles,
  Settings,
  RotateCcw,
  BarChart3,
  Target,
  Zap,
} from 'lucide-react';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { useApp } from '@/store/AppContext';
import { generateProductivityInsight } from '@/lib/ai';
import { formatRelativeTime } from '@/lib/utils';

export function ProfilePage() {
  const { state, updateProfile, resetDemoData } = useApp();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: state.profile.name, email: state.profile.email, role: state.profile.role });

  const completed = state.tasks.filter((t) => t.completed).length;
  const total = state.tasks.length;
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;
  const focusScore = Math.min(100, completionRate + state.notes.length * 5 + state.documents.length * 8);
  const insight = generateProductivityInsight(state);

  const weeklyActivity = [65, 78, 82, 71, 88, 92, focusScore];

  const recommendations = [
    completionRate < 50
      ? 'Focus on completing high-priority tasks to boost your score'
      : 'Great task completion rate! Consider adding new objectives',
    state.documents.length < 3
      ? 'Upload more documents to leverage AI analysis capabilities'
      : 'Your document library is well-stocked for AI insights',
    'Try voice commands for faster task creation and navigation',
  ];

  const handleSave = () => {
    updateProfile(form);
    setEditing(false);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-white">Personal Dashboard</h1>
        <p className="text-gray-400 text-sm mt-1">Profile, analytics, and personalized recommendations</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <GlassCard glow className="lg:col-span-1">
          <div className="text-center">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center mx-auto mb-4 text-2xl font-display font-bold text-white glow-cyan">
              {state.profile.avatar}
            </div>
            {!editing ? (
              <>
                <h2 className="text-xl font-bold text-white">{state.profile.name}</h2>
                <p className="text-sm text-gray-400 mt-1">{state.profile.role}</p>
                <p className="text-xs text-gray-500 mt-1 flex items-center justify-center gap-1">
                  <Mail className="w-3 h-3" /> {state.profile.email}
                </p>
                <p className="text-xs text-gray-500 mt-1 flex items-center justify-center gap-1">
                  <Calendar className="w-3 h-3" /> Joined {state.profile.joinedAt}
                </p>
                <Button size="sm" variant="secondary" className="mt-4" onClick={() => setEditing(true)}>
                  <Settings className="w-4 h-4" /> Edit Profile
                </Button>
              </>
            ) : (
              <div className="space-y-3 text-left mt-4">
                <Input label="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                <Input label="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                <Input label="Role" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} />
                <div className="flex gap-2">
                  <Button size="sm" onClick={handleSave}>Save</Button>
                  <Button size="sm" variant="ghost" onClick={() => setEditing(false)}>Cancel</Button>
                </div>
              </div>
            )}
          </div>

          <div className="mt-6 pt-6 border-t border-cyan-500/10 space-y-3">
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Preferences</h3>
            {[
              { label: 'Voice Control', enabled: state.profile.preferences.voiceEnabled },
              { label: 'Notifications', enabled: state.profile.preferences.notifications },
            ].map((pref) => (
              <div key={pref.label} className="flex items-center justify-between">
                <span className="text-sm text-gray-300">{pref.label}</span>
                <Badge variant={pref.enabled ? 'green' : 'default'}>{pref.enabled ? 'On' : 'Off'}</Badge>
              </div>
            ))}
          </div>
        </GlassCard>

        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Focus Score', value: `${focusScore}%`, icon: Target, color: 'text-cyan-400' },
              { label: 'Tasks Done', value: `${completed}/${total}`, icon: TrendingUp, color: 'text-emerald-400' },
              { label: 'AI Sessions', value: state.chatSessions.length, icon: Zap, color: 'text-purple-400' },
              { label: 'Activities', value: state.activities.length, icon: Activity, color: 'text-amber-400' },
            ].map((stat, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                <GlassCard hover className="text-center !p-4">
                  <stat.icon className={`w-5 h-5 ${stat.color} mx-auto mb-2`} />
                  <p className="text-xl font-display font-bold text-white">{stat.value}</p>
                  <p className="text-[10px] text-gray-500 mt-1">{stat.label}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>

          <GlassCard>
            <div className="flex items-center gap-2 mb-4">
              <BarChart3 className="w-5 h-5 text-cyan-400" />
              <h3 className="text-sm font-semibold text-gray-300">Weekly Activity</h3>
            </div>
            <div className="flex items-end gap-2 h-32">
              {weeklyActivity.map((val, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <motion.div
                    className="w-full rounded-t-lg bg-gradient-to-t from-cyan-500/40 to-purple-500/40"
                    initial={{ height: 0 }}
                    animate={{ height: `${val}%` }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                  />
                  <span className="text-[10px] text-gray-500">
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i]}
                  </span>
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard glow>
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-5 h-5 text-cyan-400" />
              <h3 className="text-sm font-semibold text-cyan-400">AI Recommendations</h3>
            </div>
            <p className="text-sm text-gray-300 mb-4">{insight}</p>
            <ul className="space-y-2">
              {recommendations.map((rec, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-400">
                  <Badge variant="purple" className="mt-0.5 flex-shrink-0">{i + 1}</Badge>
                  {rec}
                </li>
              ))}
            </ul>
          </GlassCard>

          <GlassCard>
            <h3 className="text-sm font-semibold text-gray-300 mb-4">Recent Activity</h3>
            <div className="space-y-3">
              {state.activities.slice(0, 8).map((activity) => (
                <div key={activity.id} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center">
                    <User className="w-3.5 h-3.5 text-gray-400" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-300">
                      <span className="text-gray-500">{activity.action}</span> — {activity.target}
                    </p>
                  </div>
                  <span className="text-[10px] text-gray-600">{formatRelativeTime(activity.timestamp)}</span>
                </div>
              ))}
            </div>
          </GlassCard>

          <div className="flex justify-end">
            <Button variant="secondary" size="sm" onClick={resetDemoData}>
              <RotateCcw className="w-4 h-4" /> Reset Demo Data
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
