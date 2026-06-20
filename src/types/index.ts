export type Priority = 'low' | 'medium' | 'high' | 'critical';

export interface Task {
  id: string;
  title: string;
  description?: string;
  priority: Priority;
  completed: boolean;
  dueDate?: string;
  createdAt: string;
  tags: string[];
}

export interface Note {
  id: string;
  title: string;
  content: string;
  color: string;
  pinned: boolean;
  createdAt: string;
  updatedAt: string;
  tags: string[];
}

export interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  type: 'meeting' | 'task' | 'reminder' | 'personal';
  description?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface ChatSession {
  id: string;
  title: string;
  messages: ChatMessage[];
  createdAt: string;
  updatedAt: string;
}

export interface Document {
  id: string;
  name: string;
  type: string;
  size: number;
  content: string;
  summary: string;
  keyPoints: string[];
  uploadedAt: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'ai';
  read: boolean;
  timestamp: string;
}

export interface UserProfile {
  name: string;
  email: string;
  avatar: string;
  role: string;
  joinedAt: string;
  preferences: {
    theme: 'dark';
    voiceEnabled: boolean;
    notifications: boolean;
  };
}

export interface ActivityItem {
  id: string;
  action: string;
  target: string;
  timestamp: string;
  icon: string;
}

export interface SearchResult {
  id: string;
  type: 'task' | 'note' | 'document' | 'chat';
  title: string;
  snippet: string;
  path: string;
}

export interface ProductivityStats {
  tasksCompleted: number;
  tasksTotal: number;
  notesCount: number;
  documentsCount: number;
  chatSessions: number;
  focusScore: number;
  weeklyActivity: number[];
}

export type AppView =
  | 'dashboard'
  | 'assistant'
  | 'productivity'
  | 'documents'
  | 'utilities'
  | 'profile';

export interface AppState {
  tasks: Task[];
  notes: Note[];
  events: CalendarEvent[];
  chatSessions: ChatSession[];
  activeChatId: string | null;
  documents: Document[];
  notifications: Notification[];
  profile: UserProfile;
  activities: ActivityItem[];
  onboardingComplete: boolean;
}
