import { createContext, useContext, useCallback, type ReactNode } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { getInitialState, STORAGE_KEY } from '@/lib/sampleData';
import { generateAIResponse, processDocument, readFileContent } from '@/lib/ai';
import type {
  AppState,
  Task,
  Note,
  CalendarEvent,
  Notification,
  ActivityItem,
  Priority,
} from '@/types';

interface AppContextType {
  state: AppState;
  addTask: (task: Omit<Task, 'id' | 'createdAt'>) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  toggleTask: (id: string) => void;
  addNote: (note: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateNote: (id: string, updates: Partial<Note>) => void;
  deleteNote: (id: string) => void;
  addEvent: (event: Omit<CalendarEvent, 'id'>) => void;
  deleteEvent: (id: string) => void;
  sendMessage: (content: string) => Promise<string>;
  createChatSession: () => string;
  setActiveChat: (id: string) => void;
  deleteChatSession: (id: string) => void;
  uploadDocument: (file: File) => Promise<void>;
  deleteDocument: (id: string) => void;
  addNotification: (notif: Omit<Notification, 'id' | 'timestamp' | 'read'>) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  addActivity: (activity: Omit<ActivityItem, 'id' | 'timestamp'>) => void;
  updateProfile: (updates: Partial<AppState['profile']>) => void;
  completeOnboarding: () => void;
  resetDemoData: () => void;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useLocalStorage<AppState>(STORAGE_KEY, getInitialState());

  const addActivity = useCallback(
    (activity: Omit<ActivityItem, 'id' | 'timestamp'>) => {
      setState((prev) => ({
        ...prev,
        activities: [
          { ...activity, id: uuidv4(), timestamp: new Date().toISOString() },
          ...prev.activities.slice(0, 49),
        ],
      }));
    },
    [setState],
  );

  const addNotification = useCallback(
    (notif: Omit<Notification, 'id' | 'timestamp' | 'read'>) => {
      setState((prev) => ({
        ...prev,
        notifications: [
          { ...notif, id: uuidv4(), timestamp: new Date().toISOString(), read: false },
          ...prev.notifications,
        ],
      }));
    },
    [setState],
  );

  const addTask = useCallback(
    (task: Omit<Task, 'id' | 'createdAt'>) => {
      const newTask: Task = { ...task, id: uuidv4(), createdAt: new Date().toISOString() };
      setState((prev) => ({ ...prev, tasks: [newTask, ...prev.tasks] }));
      addActivity({ action: 'Added task', target: task.title, icon: 'plus' });
      addNotification({ title: 'Task Created', message: `"${task.title}" added to your list`, type: 'success' });
    },
    [setState, addActivity, addNotification],
  );

  const updateTask = useCallback(
    (id: string, updates: Partial<Task>) => {
      setState((prev) => ({
        ...prev,
        tasks: prev.tasks.map((t) => (t.id === id ? { ...t, ...updates } : t)),
      }));
    },
    [setState],
  );

  const deleteTask = useCallback(
    (id: string) => {
      setState((prev) => ({ ...prev, tasks: prev.tasks.filter((t) => t.id !== id) }));
    },
    [setState],
  );

  const toggleTask = useCallback(
    (id: string) => {
      setState((prev) => ({
        ...prev,
        tasks: prev.tasks.map((t) => {
          if (t.id !== id) return t;
          const completed = !t.completed;
          if (completed) {
            addActivity({ action: 'Completed task', target: t.title, icon: 'check' });
          }
          return { ...t, completed };
        }),
      }));
    },
    [setState, addActivity],
  );

  const addNote = useCallback(
    (note: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>) => {
      const now = new Date().toISOString();
      const newNote: Note = { ...note, id: uuidv4(), createdAt: now, updatedAt: now };
      setState((prev) => ({ ...prev, notes: [newNote, ...prev.notes] }));
      addActivity({ action: 'Created note', target: note.title, icon: 'note' });
    },
    [setState, addActivity],
  );

  const updateNote = useCallback(
    (id: string, updates: Partial<Note>) => {
      setState((prev) => ({
        ...prev,
        notes: prev.notes.map((n) =>
          n.id === id ? { ...n, ...updates, updatedAt: new Date().toISOString() } : n,
        ),
      }));
    },
    [setState],
  );

  const deleteNote = useCallback(
    (id: string) => {
      setState((prev) => ({ ...prev, notes: prev.notes.filter((n) => n.id !== id) }));
    },
    [setState],
  );

  const addEvent = useCallback(
    (event: Omit<CalendarEvent, 'id'>) => {
      setState((prev) => ({
        ...prev,
        events: [...prev.events, { ...event, id: uuidv4() }].sort((a, b) =>
          `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`),
        ),
      }));
      addActivity({ action: 'Added event', target: event.title, icon: 'calendar' });
    },
    [setState, addActivity],
  );

  const deleteEvent = useCallback(
    (id: string) => {
      setState((prev) => ({ ...prev, events: prev.events.filter((e) => e.id !== id) }));
    },
    [setState],
  );

  const sendMessage = useCallback(
    async (content: string): Promise<string> => {
      const userMsg = {
        id: uuidv4(),
        role: 'user' as const,
        content,
        timestamp: new Date().toISOString(),
      };

      let chatId = state.activeChatId;
      if (!chatId) {
        chatId = uuidv4();
        setState((prev) => ({
          ...prev,
          activeChatId: chatId,
          chatSessions: [
            {
              id: chatId!,
              title: content.slice(0, 40) + (content.length > 40 ? '...' : ''),
              messages: [],
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            },
            ...prev.chatSessions,
          ],
        }));
      }

      setState((prev) => ({
        ...prev,
        chatSessions: prev.chatSessions.map((s) =>
          s.id === chatId
            ? { ...s, messages: [...s.messages, userMsg], updatedAt: new Date().toISOString() }
            : s,
        ),
      }));

      const response = await generateAIResponse(content, state);

      const assistantMsg = {
        id: uuidv4(),
        role: 'assistant' as const,
        content: response,
        timestamp: new Date().toISOString(),
      };

      setState((prev) => ({
        ...prev,
        chatSessions: prev.chatSessions.map((s) =>
          s.id === chatId
            ? { ...s, messages: [...s.messages, assistantMsg], updatedAt: new Date().toISOString() }
            : s,
        ),
      }));

      addActivity({ action: 'AI chat', target: content.slice(0, 40), icon: 'message' });
      return response;
    },
    [state, setState, addActivity],
  );

  const createChatSession = useCallback(() => {
    const id = uuidv4();
    setState((prev) => ({
      ...prev,
      activeChatId: id,
      chatSessions: [
        {
          id,
          title: 'New Conversation',
          messages: [],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        ...prev.chatSessions,
      ],
    }));
    return id;
  }, [setState]);

  const setActiveChat = useCallback(
    (id: string) => setState((prev) => ({ ...prev, activeChatId: id })),
    [setState],
  );

  const deleteChatSession = useCallback(
    (id: string) => {
      setState((prev) => {
        const sessions = prev.chatSessions.filter((s) => s.id !== id);
        return {
          ...prev,
          chatSessions: sessions,
          activeChatId: prev.activeChatId === id ? sessions[0]?.id || null : prev.activeChatId,
        };
      });
    },
    [setState],
  );

  const uploadDocument = useCallback(
    async (file: File) => {
      const content = await readFileContent(file);
      const processed = await processDocument(file, content);
      const doc = { ...processed, id: uuidv4(), uploadedAt: new Date().toISOString() };
      setState((prev) => ({ ...prev, documents: [doc, ...prev.documents] }));
      addActivity({ action: 'Uploaded document', target: file.name, icon: 'file' });
      addNotification({
        title: 'Document Processed',
        message: `${file.name} analyzed. Summary and key points ready.`,
        type: 'success',
      });
    },
    [setState, addActivity, addNotification],
  );

  const deleteDocument = useCallback(
    (id: string) => {
      setState((prev) => ({ ...prev, documents: prev.documents.filter((d) => d.id !== id) }));
    },
    [setState],
  );

  const markNotificationRead = useCallback(
    (id: string) => {
      setState((prev) => ({
        ...prev,
        notifications: prev.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
      }));
    },
    [setState],
  );

  const markAllNotificationsRead = useCallback(() => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  }, [setState]);

  const updateProfile = useCallback(
    (updates: Partial<AppState['profile']>) => {
      setState((prev) => ({ ...prev, profile: { ...prev.profile, ...updates } }));
    },
    [setState],
  );

  const completeOnboarding = useCallback(() => {
    setState((prev) => ({ ...prev, onboardingComplete: true }));
  }, [setState]);

  const resetDemoData = useCallback(() => {
    setState(getInitialState());
  }, [setState]);

  return (
    <AppContext.Provider
      value={{
        state,
        addTask,
        updateTask,
        deleteTask,
        toggleTask,
        addNote,
        updateNote,
        deleteNote,
        addEvent,
        deleteEvent,
        sendMessage,
        createChatSession,
        setActiveChat,
        deleteChatSession,
        uploadDocument,
        deleteDocument,
        addNotification,
        markNotificationRead,
        markAllNotificationsRead,
        addActivity,
        updateProfile,
        completeOnboarding,
        resetDemoData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}

export type { Priority };
