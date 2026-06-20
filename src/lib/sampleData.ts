import type { AppState } from '@/types';

export const STORAGE_KEY = 'jarvis-web-os-state';

export const sampleTasks = [
  {
    id: 'task-1',
    title: 'Finalize hackathon presentation',
    description: 'Prepare demo script and slides for JARVIS Web OS',
    priority: 'critical' as const,
    completed: false,
    dueDate: new Date().toISOString().split('T')[0],
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    tags: ['hackathon', 'presentation'],
  },
  {
    id: 'task-2',
    title: 'Review AI document summaries',
    description: 'Check generated summaries for uploaded research papers',
    priority: 'high' as const,
    completed: false,
    dueDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    createdAt: new Date(Date.now() - 172800000).toISOString(),
    tags: ['ai', 'documents'],
  },
  {
    id: 'task-3',
    title: 'Team sync meeting prep',
    description: 'Prepare agenda for weekly productivity review',
    priority: 'medium' as const,
    completed: true,
    dueDate: new Date().toISOString().split('T')[0],
    createdAt: new Date(Date.now() - 259200000).toISOString(),
    tags: ['meeting'],
  },
  {
    id: 'task-4',
    title: 'Optimize dashboard widgets',
    description: 'Improve widget performance and animations',
    priority: 'low' as const,
    completed: false,
    createdAt: new Date(Date.now() - 345600000).toISOString(),
    tags: ['dev', 'ui'],
  },
];

export const sampleNotes = [
  {
    id: 'note-1',
    title: 'Hackathon Strategy',
    content:
      'Focus on demo flow:\n1. Landing page wow factor\n2. Voice command demo\n3. AI assistant interaction\n4. Document upload & summary\n5. Dashboard analytics\n\nKey differentiator: Browser-native OS experience with AI at the core.',
    color: '#00d4ff',
    pinned: true,
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    updatedAt: new Date().toISOString(),
    tags: ['hackathon', 'strategy'],
  },
  {
    id: 'note-2',
    title: 'AI Integration Ideas',
    content:
      '• Smart task prioritization based on deadlines\n• Context-aware note suggestions\n• Cross-app search with semantic matching\n• Voice-activated quick actions\n• Productivity insights from activity patterns',
    color: '#a855f7',
    pinned: false,
    createdAt: new Date(Date.now() - 172800000).toISOString(),
    updatedAt: new Date(Date.now() - 86400000).toISOString(),
    tags: ['ai', 'ideas'],
  },
  {
    id: 'note-3',
    title: 'Meeting Notes — Product Review',
    content:
      'Discussed Q2 roadmap priorities. Action items: finalize UI polish, add real-time notifications, improve onboarding flow. Next review scheduled for Friday.',
    color: '#22c55e',
    pinned: false,
    createdAt: new Date(Date.now() - 259200000).toISOString(),
    updatedAt: new Date(Date.now() - 259200000).toISOString(),
    tags: ['meeting'],
  },
];

export const sampleEvents = [
  {
    id: 'event-1',
    title: 'Hackathon Demo Day',
    date: new Date().toISOString().split('T')[0],
    time: '14:00',
    type: 'meeting' as const,
    description: 'Present JARVIS Web OS to judges',
  },
  {
    id: 'event-2',
    title: 'Code Review Session',
    date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    time: '10:00',
    type: 'task' as const,
    description: 'Review final polish and bug fixes',
  },
  {
    id: 'event-3',
    title: 'Team Standup',
    date: new Date(Date.now() + 172800000).toISOString().split('T')[0],
    time: '09:30',
    type: 'meeting' as const,
  },
  {
    id: 'event-4',
    title: 'Focus Block — Deep Work',
    date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    time: '15:00',
    type: 'personal' as const,
    description: '2-hour uninterrupted coding session',
  },
];

export const sampleChatSessions = [
  {
    id: 'chat-1',
    title: 'Productivity Planning',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    updatedAt: new Date().toISOString(),
    messages: [
      {
        id: 'msg-1',
        role: 'user' as const,
        content: 'Help me prioritize my tasks for the hackathon demo',
        timestamp: new Date(Date.now() - 3600000).toISOString(),
      },
      {
        id: 'msg-2',
        role: 'assistant' as const,
        content:
          "Based on your current tasks, I'd recommend this priority order:\n\n1. **Finalize hackathon presentation** (Critical — due today)\n2. **Review AI document summaries** (High — supports demo)\n3. **Optimize dashboard widgets** (Low — nice-to-have polish)\n\nFocus on the presentation first — it's your highest-impact deliverable. Would you like me to generate talking points?",
        timestamp: new Date(Date.now() - 3500000).toISOString(),
      },
    ],
  },
];

export const sampleDocuments = [
  {
    id: 'doc-1',
    name: 'JARVIS_Project_Brief.txt',
    type: 'text/plain',
    size: 2048,
    content:
      'JARVIS Web OS Project Brief\n\nObjective: Build a next-generation AI-powered web operating system that transforms the browser into a productivity command center.\n\nCore Pillars:\n1. AI Assistant with voice control\n2. Integrated productivity suite\n3. Smart document processing\n4. Real-time dashboard analytics\n5. Cross-app intelligent search\n\nTarget: Web Innovation Hackathon 2026\nTimeline: Demo-ready MVP with premium UX\n\nSuccess Metrics:\n- Judge wow-factor score\n- Feature completeness\n- Performance and responsiveness\n- Innovation in AI integration',
    summary:
      'Project brief for JARVIS Web OS — an AI-powered browser-based operating system targeting the Web Innovation Hackathon 2026. Focuses on voice-controlled AI assistant, productivity tools, document intelligence, and real-time analytics.',
    keyPoints: [
      'Browser-based OS with AI at the core',
      'Voice control and smart assistant integration',
      'Productivity suite with cross-app search',
      'Document upload with AI summarization',
      'Demo-ready MVP for hackathon judges',
    ],
    uploadedAt: new Date(Date.now() - 172800000).toISOString(),
  },
];

export const sampleNotifications = [
  {
    id: 'notif-1',
    title: 'AI Insight Ready',
    message: 'Your productivity score increased by 12% this week. Great momentum!',
    type: 'ai' as const,
    read: false,
    timestamp: new Date(Date.now() - 1800000).toISOString(),
  },
  {
    id: 'notif-2',
    title: 'Task Reminder',
    message: 'Hackathon presentation is due today. Priority: Critical.',
    type: 'warning' as const,
    read: false,
    timestamp: new Date(Date.now() - 3600000).toISOString(),
  },
  {
    id: 'notif-3',
    title: 'Document Processed',
    message: 'JARVIS_Project_Brief.txt has been analyzed. Summary available.',
    type: 'success' as const,
    read: true,
    timestamp: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: 'notif-4',
    title: 'System Update',
    message: 'JARVIS Web OS v1.0 is running optimally. All systems nominal.',
    type: 'info' as const,
    read: true,
    timestamp: new Date(Date.now() - 172800000).toISOString(),
  },
];

export const sampleProfile = {
  name: 'Alex Chen',
  email: 'alex.chen@jarvis.os',
  avatar: 'AC',
  role: 'Product Engineer',
  joinedAt: '2026-01-15',
  preferences: {
    theme: 'dark' as const,
    voiceEnabled: true,
    notifications: true,
  },
};

export const sampleActivities = [
  {
    id: 'act-1',
    action: 'Completed task',
    target: 'Team sync meeting prep',
    timestamp: new Date(Date.now() - 7200000).toISOString(),
    icon: 'check',
  },
  {
    id: 'act-2',
    action: 'Uploaded document',
    target: 'JARVIS_Project_Brief.txt',
    timestamp: new Date(Date.now() - 86400000).toISOString(),
    icon: 'file',
  },
  {
    id: 'act-3',
    action: 'Created note',
    target: 'Hackathon Strategy',
    timestamp: new Date(Date.now() - 86400000).toISOString(),
    icon: 'note',
  },
  {
    id: 'act-4',
    action: 'AI chat session',
    target: 'Productivity Planning',
    timestamp: new Date(Date.now() - 3600000).toISOString(),
    icon: 'message',
  },
  {
    id: 'act-5',
    action: 'Added task',
    target: 'Optimize dashboard widgets',
    timestamp: new Date(Date.now() - 345600000).toISOString(),
    icon: 'plus',
  },
];

export const sampleNews = [
  {
    id: 'news-1',
    title: 'AI Agents Transform Browser Productivity',
    source: 'TechPulse',
    time: '2h ago',
    category: 'AI',
  },
  {
    id: 'news-2',
    title: 'Web OS Platforms Gain Traction in Enterprise',
    source: 'DevWeekly',
    time: '4h ago',
    category: 'Tech',
  },
  {
    id: 'news-3',
    title: 'Voice Control Becomes Standard in Productivity Apps',
    source: 'FutureLab',
    time: '6h ago',
    category: 'Innovation',
  },
  {
    id: 'news-4',
    title: 'Hackathon Season: Top Trends for 2026',
    source: 'CodeMag',
    time: '8h ago',
    category: 'Events',
  },
];

export function getInitialState(): AppState {
  return {
    tasks: sampleTasks,
    notes: sampleNotes,
    events: sampleEvents,
    chatSessions: sampleChatSessions,
    activeChatId: 'chat-1',
    documents: sampleDocuments,
    notifications: sampleNotifications,
    profile: sampleProfile,
    activities: sampleActivities,
    onboardingComplete: false,
  };
}

export const priorityColors = {
  low: { bg: 'bg-emerald-500/20', text: 'text-emerald-400', border: 'border-emerald-500/30' },
  medium: { bg: 'bg-amber-500/20', text: 'text-amber-400', border: 'border-amber-500/30' },
  high: { bg: 'bg-orange-500/20', text: 'text-orange-400', border: 'border-orange-500/30' },
  critical: { bg: 'bg-red-500/20', text: 'text-red-400', border: 'border-red-500/30' },
};

export const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: 'LayoutDashboard', path: '/os/dashboard' },
  { id: 'assistant', label: 'AI Assistant', icon: 'Bot', path: '/os/assistant' },
  { id: 'productivity', label: 'Productivity', icon: 'CheckSquare', path: '/os/productivity' },
  { id: 'documents', label: 'Documents', icon: 'FileText', path: '/os/documents' },
  { id: 'utilities', label: 'Utilities', icon: 'Wrench', path: '/os/utilities' },
  { id: 'profile', label: 'Profile', icon: 'User', path: '/os/profile' },
] as const;
