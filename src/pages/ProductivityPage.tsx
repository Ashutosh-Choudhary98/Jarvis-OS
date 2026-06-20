import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckSquare,
  StickyNote,
  Calendar,
  Plus,
  Trash2,
  Pin,
  Check,
  ListTodo,
} from 'lucide-react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, isToday } from 'date-fns';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/Button';
import { Input, Textarea, Select } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { useApp, type Priority } from '@/store/AppContext';
import { priorityColors } from '@/lib/sampleData';
import { cn } from '@/lib/utils';

type Tab = 'tasks' | 'notes' | 'calendar';

export function ProductivityPage() {
  const [tab, setTab] = useState<Tab>('tasks');
  const { state, addTask, toggleTask, deleteTask, addNote, updateNote, deleteNote, addEvent, deleteEvent } = useApp();

  const [showTaskForm, setShowTaskForm] = useState(false);
  const [taskForm, setTaskForm] = useState({ title: '', description: '', priority: 'medium' as Priority, dueDate: '' });

  const [showNoteForm, setShowNoteForm] = useState(false);
  const [noteForm, setNoteForm] = useState({ title: '', content: '', color: '#00d4ff' });

  const [selectedNote, setSelectedNote] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed'>('all');

  const [showEventForm, setShowEventForm] = useState(false);
  const [eventForm, setEventForm] = useState({ title: '', date: '', time: '09:00', type: 'meeting' as const });

  const [currentMonth] = useState(new Date());

  const filteredTasks = state.tasks.filter((t) => {
    if (filter === 'pending') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  const handleAddTask = () => {
    if (!taskForm.title.trim()) return;
    addTask({ ...taskForm, completed: false, tags: [] });
    setTaskForm({ title: '', description: '', priority: 'medium', dueDate: '' });
    setShowTaskForm(false);
  };

  const handleAddNote = () => {
    if (!noteForm.title.trim()) return;
    addNote({ ...noteForm, pinned: false, tags: [] });
    setNoteForm({ title: '', content: '', color: '#00d4ff' });
    setShowNoteForm(false);
  };

  const handleAddEvent = () => {
    if (!eventForm.title.trim() || !eventForm.date) return;
    addEvent(eventForm);
    setEventForm({ title: '', date: '', time: '09:00', type: 'meeting' });
    setShowEventForm(false);
  };

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const noteColors = ['#00d4ff', '#a855f7', '#22c55e', '#f59e0b', '#ec4899'];

  const tabs = [
    { id: 'tasks' as const, label: 'Tasks', icon: CheckSquare, count: state.tasks.filter((t) => !t.completed).length },
    { id: 'notes' as const, label: 'Notes', icon: StickyNote, count: state.notes.length },
    { id: 'calendar' as const, label: 'Calendar', icon: Calendar, count: state.events.length },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-white">Productivity Suite</h1>
        <p className="text-gray-400 text-sm mt-1">Tasks, notes, and calendar — all in one place</p>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={cn(
              'flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all whitespace-nowrap',
              tab === t.id
                ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/10 text-cyan-400 border border-cyan-500/20'
                : 'glass text-gray-400 hover:text-gray-200',
            )}
          >
            <t.icon className="w-4 h-4" />
            {t.label}
            <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-white/10">{t.count}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {tab === 'tasks' && (
          <motion.div key="tasks" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex gap-2">
                {(['all', 'pending', 'completed'] as const).map((f) => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={cn(
                      'px-3 py-1 rounded-lg text-xs capitalize transition-all',
                      filter === f ? 'bg-cyan-500/20 text-cyan-400' : 'text-gray-500 hover:text-gray-300',
                    )}
                  >
                    {f}
                  </button>
                ))}
              </div>
              <Button size="sm" onClick={() => setShowTaskForm(!showTaskForm)}>
                <Plus className="w-4 h-4" /> Add Task
              </Button>
            </div>

            {showTaskForm && (
              <GlassCard>
                <div className="grid md:grid-cols-2 gap-4">
                  <Input label="Title" value={taskForm.title} onChange={(e) => setTaskForm({ ...taskForm, title: e.target.value })} placeholder="Task title..." />
                  <Select label="Priority" value={taskForm.priority} onChange={(e) => setTaskForm({ ...taskForm, priority: e.target.value as Priority })}>
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="critical">Critical</option>
                  </Select>
                  <Input label="Due Date" type="date" value={taskForm.dueDate} onChange={(e) => setTaskForm({ ...taskForm, dueDate: e.target.value })} />
                  <Textarea label="Description" value={taskForm.description} onChange={(e) => setTaskForm({ ...taskForm, description: e.target.value })} placeholder="Optional description..." rows={2} />
                </div>
                <div className="flex gap-2 mt-4">
                  <Button size="sm" onClick={handleAddTask}>Create Task</Button>
                  <Button size="sm" variant="ghost" onClick={() => setShowTaskForm(false)}>Cancel</Button>
                </div>
              </GlassCard>
            )}

            <div className="space-y-2">
              {filteredTasks.map((task) => {
                const colors = priorityColors[task.priority];
                return (
                  <GlassCard key={task.id} hover className="!p-4">
                    <div className="flex items-start gap-3">
                      <button
                        onClick={() => toggleTask(task.id)}
                        className={cn(
                          'w-6 h-6 rounded-lg border flex items-center justify-center flex-shrink-0 mt-0.5 transition-all',
                          task.completed
                            ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400'
                            : 'border-gray-600 hover:border-cyan-500/40',
                        )}
                      >
                        {task.completed && <Check className="w-3.5 h-3.5" />}
                      </button>
                      <div className="flex-1 min-w-0">
                        <p className={cn('text-sm font-medium', task.completed ? 'text-gray-500 line-through' : 'text-gray-200')}>
                          {task.title}
                        </p>
                        {task.description && <p className="text-xs text-gray-500 mt-1">{task.description}</p>}
                        <div className="flex items-center gap-2 mt-2">
                          <Badge className={cn(colors.bg, colors.text, colors.border)}>{task.priority}</Badge>
                          {task.dueDate && <span className="text-[10px] text-gray-500">Due: {task.dueDate}</span>}
                        </div>
                      </div>
                      <button onClick={() => deleteTask(task.id)} className="p-1.5 hover:bg-red-500/20 rounded-lg transition-all">
                        <Trash2 className="w-4 h-4 text-red-400" />
                      </button>
                    </div>
                  </GlassCard>
                );
              })}
              {filteredTasks.length === 0 && (
                <div className="text-center py-12 text-gray-500">
                  <ListTodo className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p>No tasks found</p>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {tab === 'notes' && (
          <motion.div key="notes" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
            <div className="flex justify-end">
              <Button size="sm" onClick={() => setShowNoteForm(!showNoteForm)}>
                <Plus className="w-4 h-4" /> New Note
              </Button>
            </div>

            {showNoteForm && (
              <GlassCard>
                <Input label="Title" value={noteForm.title} onChange={(e) => setNoteForm({ ...noteForm, title: e.target.value })} />
                <div className="mt-3">
                  <Textarea label="Content" value={noteForm.content} onChange={(e) => setNoteForm({ ...noteForm, content: e.target.value })} rows={4} />
                </div>
                <div className="flex gap-2 mt-3">
                  {noteColors.map((c) => (
                    <button
                      key={c}
                      onClick={() => setNoteForm({ ...noteForm, color: c })}
                      className={cn('w-6 h-6 rounded-full border-2 transition-all', noteForm.color === c ? 'border-white scale-110' : 'border-transparent')}
                      style={{ backgroundColor: c }}
                    />
                  ))}
                </div>
                <div className="flex gap-2 mt-4">
                  <Button size="sm" onClick={handleAddNote}>Save Note</Button>
                  <Button size="sm" variant="ghost" onClick={() => setShowNoteForm(false)}>Cancel</Button>
                </div>
              </GlassCard>
            )}

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {state.notes.map((note) => (
                <GlassCard
                  key={note.id}
                  hover
                  className="cursor-pointer relative"
                  onClick={() => setSelectedNote(selectedNote === note.id ? null : note.id)}
                >
                  <div className="absolute top-0 left-0 w-1 h-full rounded-l-2xl" style={{ backgroundColor: note.color }} />
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-sm font-semibold text-gray-200">{note.title}</h3>
                    <div className="flex gap-1">
                      <button
                        onClick={(e) => { e.stopPropagation(); updateNote(note.id, { pinned: !note.pinned }); }}
                        className={cn('p-1 rounded', note.pinned ? 'text-amber-400' : 'text-gray-600 hover:text-gray-400')}
                      >
                        <Pin className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); deleteNote(note.id); }}
                        className="p-1 text-gray-600 hover:text-red-400 rounded"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                  <p className={cn('text-xs text-gray-400 whitespace-pre-wrap', selectedNote !== note.id && 'line-clamp-3')}>
                    {note.content}
                  </p>
                </GlassCard>
              ))}
            </div>
          </motion.div>
        )}

        {tab === 'calendar' && (
          <motion.div key="calendar" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-display text-lg text-white">{format(currentMonth, 'MMMM yyyy')}</h3>
              <Button size="sm" onClick={() => setShowEventForm(!showEventForm)}>
                <Plus className="w-4 h-4" /> Add Event
              </Button>
            </div>

            {showEventForm && (
              <GlassCard>
                <div className="grid md:grid-cols-2 gap-4">
                  <Input label="Title" value={eventForm.title} onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })} />
                  <Input label="Date" type="date" value={eventForm.date} onChange={(e) => setEventForm({ ...eventForm, date: e.target.value })} />
                  <Input label="Time" type="time" value={eventForm.time} onChange={(e) => setEventForm({ ...eventForm, time: e.target.value })} />
                  <Select label="Type" value={eventForm.type} onChange={(e) => setEventForm({ ...eventForm, type: e.target.value as typeof eventForm.type })}>
                    <option value="meeting">Meeting</option>
                    <option value="task">Task</option>
                    <option value="reminder">Reminder</option>
                    <option value="personal">Personal</option>
                  </Select>
                </div>
                <div className="flex gap-2 mt-4">
                  <Button size="sm" onClick={handleAddEvent}>Add Event</Button>
                  <Button size="sm" variant="ghost" onClick={() => setShowEventForm(false)}>Cancel</Button>
                </div>
              </GlassCard>
            )}

            <GlassCard>
              <div className="grid grid-cols-7 gap-1 mb-2">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
                  <div key={d} className="text-center text-[10px] text-gray-500 py-1">{d}</div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1">
                {Array.from({ length: monthStart.getDay() }).map((_, i) => (
                  <div key={`empty-${i}`} />
                ))}
                {days.map((day) => {
                  const dayEvents = state.events.filter((e) => isSameDay(new Date(e.date), day));
                  return (
                    <div
                      key={day.toISOString()}
                      className={cn(
                        'aspect-square rounded-lg p-1 text-center relative',
                        isToday(day) ? 'bg-cyan-500/20 border border-cyan-500/30' : 'hover:bg-white/5',
                      )}
                    >
                      <span className={cn('text-xs', isToday(day) ? 'text-cyan-400 font-bold' : 'text-gray-400')}>
                        {format(day, 'd')}
                      </span>
                      {dayEvents.length > 0 && (
                        <div className="absolute bottom-1 left-1/2 -translate-x-1/2 flex gap-0.5">
                          {dayEvents.slice(0, 3).map((_, i) => (
                            <div key={i} className="w-1 h-1 rounded-full bg-purple-400" />
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </GlassCard>

            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-gray-300">Upcoming Events</h3>
              {state.events.map((event) => (
                <GlassCard key={event.id} hover className="!p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-200">{event.title}</p>
                      <p className="text-xs text-gray-500">{event.date} at {event.time}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="purple">{event.type}</Badge>
                      <button onClick={() => deleteEvent(event.id)} className="p-1 hover:bg-red-500/20 rounded">
                        <Trash2 className="w-3.5 h-3.5 text-red-400" />
                      </button>
                    </div>
                  </div>
                </GlassCard>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
