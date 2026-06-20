import type { AppState, SearchResult } from '@/types';

export function searchWorkspace(query: string, state: AppState): SearchResult[] {
  if (!query.trim()) return [];

  const q = query.toLowerCase();
  const results: SearchResult[] = [];

  state.tasks.forEach((task) => {
    const haystack = `${task.title} ${task.description || ''} ${task.tags.join(' ')}`.toLowerCase();
    if (haystack.includes(q)) {
      results.push({
        id: task.id,
        type: 'task',
        title: task.title,
        snippet: task.description || `Priority: ${task.priority}`,
        path: '/os/productivity',
      });
    }
  });

  state.notes.forEach((note) => {
    const haystack = `${note.title} ${note.content} ${note.tags.join(' ')}`.toLowerCase();
    if (haystack.includes(q)) {
      results.push({
        id: note.id,
        type: 'note',
        title: note.title,
        snippet: note.content.slice(0, 100) + '...',
        path: '/os/productivity',
      });
    }
  });

  state.documents.forEach((doc) => {
    const haystack = `${doc.name} ${doc.content} ${doc.summary} ${doc.keyPoints.join(' ')}`.toLowerCase();
    if (haystack.includes(q)) {
      results.push({
        id: doc.id,
        type: 'document',
        title: doc.name,
        snippet: doc.summary.slice(0, 100) + '...',
        path: '/os/documents',
      });
    }
  });

  state.chatSessions.forEach((session) => {
    session.messages.forEach((msg) => {
      if (msg.content.toLowerCase().includes(q)) {
        results.push({
          id: msg.id,
          type: 'chat',
          title: session.title,
          snippet: msg.content.slice(0, 100) + '...',
          path: '/os/assistant',
        });
      }
    });
  });

  return results.slice(0, 20);
}

export function searchDocuments(query: string, state: AppState) {
  if (!query.trim()) return state.documents;
  const q = query.toLowerCase();
  return state.documents.filter(
    (doc) =>
      doc.name.toLowerCase().includes(q) ||
      doc.content.toLowerCase().includes(q) ||
      doc.summary.toLowerCase().includes(q) ||
      doc.keyPoints.some((p) => p.toLowerCase().includes(q)),
  );
}

export const searchTypeLabels = {
  task: 'Task',
  note: 'Note',
  document: 'Document',
  chat: 'Chat',
};

export const searchTypeColors = {
  task: 'text-cyan-400 bg-cyan-500/10',
  note: 'text-purple-400 bg-purple-500/10',
  document: 'text-amber-400 bg-amber-500/10',
  chat: 'text-emerald-400 bg-emerald-500/10',
};
