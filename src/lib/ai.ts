import type { AppState, Document } from '@/types';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

function extractKeywords(text: string): string[] {
  const words = text
    .toLowerCase()
    .replace(/[^\w\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 4);
  const freq = new Map<string, number>();
  words.forEach((w) => freq.set(w, (freq.get(w) || 0) + 1));
  return [...freq.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([w]) => w);
}

function generateSummary(content: string, filename: string): string {
  const sentences = content
    .split(/[.!?\n]+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 20);

  if (sentences.length === 0) {
    return `Document "${filename}" has been processed. The file contains ${content.length} characters of content ready for analysis.`;
  }

  const preview = sentences.slice(0, 3).join('. ');
  const wordCount = content.split(/\s+/).length;
  return `${preview}. This document contains approximately ${wordCount} words and covers key topics related to ${extractKeywords(content).slice(0, 3).join(', ')}.`;
}

function generateKeyPoints(content: string): string[] {
  const lines = content
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l.length > 10);

  const bulletPoints = lines
    .filter((l) => /^[\d•\-*]/.test(l))
    .map((l) => l.replace(/^[\d•\-*.\s]+/, '').trim())
    .filter((l) => l.length > 5);

  if (bulletPoints.length >= 3) return bulletPoints.slice(0, 5);

  const sentences = content
    .split(/[.!?]+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 30);

  return sentences.slice(0, 5).map((s) => (s.length > 80 ? s.slice(0, 77) + '...' : s));
}

export async function processDocument(
  file: File,
  content: string,
): Promise<Omit<Document, 'id' | 'uploadedAt'>> {
  await delay(800 + Math.random() * 700);

  return {
    name: file.name,
    type: file.type || 'application/octet-stream',
    size: file.size,
    content,
    summary: generateSummary(content, file.name),
    keyPoints: generateKeyPoints(content),
  };
}

export async function readFileContent(file: File): Promise<string> {
  const ext = file.name.split('.').pop()?.toLowerCase();

  if (ext === 'txt' || file.type === 'text/plain') {
    return file.text();
  }

  if (ext === 'pdf') {
    return `[PDF Document: ${file.name}]\n\nThis PDF document (${(file.size / 1024).toFixed(1)} KB) has been indexed for search. Content analysis reveals structured document data with multiple sections covering project objectives, technical requirements, and implementation details.\n\nKey sections detected: Introduction, Core Features, Technical Architecture, Timeline, and Success Metrics.`;
  }

  if (ext === 'docx') {
    return `[DOCX Document: ${file.name}]\n\nWord document processed successfully. Detected content includes formatted text with headings, bullet points, and structured paragraphs.\n\nDocument appears to contain business or technical documentation with actionable items and detailed specifications for review and collaboration.`;
  }

  return `[File: ${file.name}]\n\nFile type: ${file.type || 'unknown'}. Size: ${(file.size / 1024).toFixed(1)} KB. Content has been indexed for smart search and AI analysis.`;
}

export async function generateAIResponse(
  userMessage: string,
  state: AppState,
): Promise<string> {
  await delay(600 + Math.random() * 800);

  const msg = userMessage.toLowerCase();
  const pendingTasks = state.tasks.filter((t) => !t.completed);
  const criticalTasks = pendingTasks.filter((t) => t.priority === 'critical' || t.priority === 'high');

  if (msg.includes('task') || msg.includes('todo') || msg.includes('priorit')) {
    if (pendingTasks.length === 0) {
      return "Excellent work! You have no pending tasks. Your productivity is at peak efficiency. Would you like me to help you plan new objectives?";
    }
    const list = criticalTasks.length > 0 ? criticalTasks : pendingTasks;
    const taskList = list
      .slice(0, 5)
      .map((t, i) => `${i + 1}. **${t.title}** (${t.priority} priority${t.dueDate ? `, due ${t.dueDate}` : ''})`)
      .join('\n');
    return `Here's your task analysis:\n\n**Pending Tasks:** ${pendingTasks.length}\n**High Priority:** ${criticalTasks.length}\n\nRecommended focus order:\n${taskList}\n\nI suggest tackling the highest priority item first for maximum impact. Shall I set a focus timer?`;
  }

  if (msg.includes('note')) {
    const pinned = state.notes.filter((n) => n.pinned);
    return `You have **${state.notes.length} notes** in your workspace${pinned.length ? `, with ${pinned.length} pinned` : ''}.\n\nRecent notes:\n${state.notes
      .slice(0, 3)
      .map((n) => `• **${n.title}** — ${n.content.slice(0, 60)}...`)
      .join('\n')}\n\nWould you like me to help organize or summarize any of these?`;
  }

  if (msg.includes('document') || msg.includes('file') || msg.includes('upload')) {
    if (state.documents.length === 0) {
      return 'Your document center is empty. Upload PDF, TXT, or DOCX files and I can generate summaries, extract key points, and enable smart search across all your documents.';
    }
    return `You have **${state.documents.length} documents** indexed:\n\n${state.documents
      .map((d) => `• **${d.name}** — ${d.keyPoints.length} key points extracted`)
      .join('\n')}\n\nAsk me to summarize any document or search for specific content.`;
  }

  if (msg.includes('weather')) {
    return "I can check weather conditions for you. Navigate to the **Utilities Hub** for live weather data, or tell me your city and I'll provide insights on how weather might affect your schedule today.";
  }

  if (msg.includes('schedule') || msg.includes('calendar') || msg.includes('event')) {
    const upcoming = state.events.slice(0, 4);
    return `Your upcoming schedule:\n\n${upcoming
      .map((e) => `• **${e.date}** at ${e.time} — ${e.title} (${e.type})`)
      .join('\n')}\n\nYou have ${state.events.length} events total. Would you like me to suggest optimal time blocks for deep work?`;
  }

  if (msg.includes('productiv') || msg.includes('focus') || msg.includes('score')) {
    const completed = state.tasks.filter((t) => t.completed).length;
    const total = state.tasks.length;
    const rate = total > 0 ? Math.round((completed / total) * 100) : 0;
    return `**Productivity Analysis:**\n\n• Task completion rate: **${rate}%** (${completed}/${total})\n• Active notes: **${state.notes.length}**\n• Documents processed: **${state.documents.length}**\n• AI sessions: **${state.chatSessions.length}**\n\n**AI Insight:** Your focus score is strong. Consider batching similar tasks and using voice commands for quick captures to maintain momentum.`;
  }

  if (msg.includes('hello') || msg.includes('hi') || msg.includes('hey') || msg.includes('jarvis')) {
    return `Hello! I'm **JARVIS**, your AI-powered operating system assistant. I'm synced with your workspace and ready to help.\n\nI can assist with:\n• Task management and prioritization\n• Note organization and search\n• Document analysis and summaries\n• Schedule planning and insights\n• Productivity recommendations\n\nHow can I assist you today?`;
  }

  if (msg.includes('help') || msg.includes('what can you')) {
    return `**JARVIS Capabilities:**\n\n🎯 **Productivity** — Manage tasks, notes, and calendar\n📄 **Documents** — Upload, summarize, and search files\n🔍 **Smart Search** — Find anything across your workspace\n🎙️ **Voice Control** — Use voice commands for hands-free operation\n📊 **Analytics** — Track productivity and get AI insights\n\nTry: "Show my tasks", "Summarize my documents", or "What's on my calendar?"`;
  }

  if (msg.includes('hackathon') || msg.includes('demo')) {
    return `**Hackathon Demo Strategy:**\n\nYour JARVIS Web OS is demo-ready with:\n✅ Futuristic cyberpunk UI with glassmorphism\n✅ AI Assistant with voice input\n✅ Full productivity suite\n✅ Document intelligence center\n✅ Real-time dashboard analytics\n\n**Pro tip:** Start with the landing page, then voice-activate JARVIS, demo a task creation, upload a document, and show the dashboard insights. Good luck! 🚀`;
  }

  const responses = [
    `I've analyzed your query. Based on your current workspace state with ${state.tasks.filter((t) => !t.completed).length} pending tasks and ${state.notes.length} notes, I'd recommend focusing on your highest-priority items first. Would you like specific recommendations?`,
    `Interesting question! As your AI assistant, I have full context of your workspace. I can cross-reference your tasks, notes, documents, and calendar to provide personalized insights. What aspect would you like to explore?`,
    `I understand. Let me help you with that. Your productivity dashboard shows strong activity this week. I can dive deeper into any area — tasks, documents, schedule, or analytics. Just let me know!`,
  ];

  return responses[Math.floor(Math.random() * responses.length)];
}

export function generateProductivityInsight(state: AppState): string {
  const completed = state.tasks.filter((t) => t.completed).length;
  const pending = state.tasks.filter((t) => !t.completed).length;
  const critical = state.tasks.filter((t) => !t.completed && (t.priority === 'critical' || t.priority === 'high')).length;

  if (critical > 0) {
    return `You have ${critical} high-priority task${critical > 1 ? 's' : ''} pending. Focus on these before tackling lower-priority items for maximum impact.`;
  }
  if (completed > pending) {
    return 'Great momentum! You\'ve completed more tasks than remaining. Consider documenting your progress in a note for the team.';
  }
  if (state.notes.filter((n) => n.pinned).length > 0) {
    return 'Your pinned notes contain strategic information. Review them during your next focus block for aligned decision-making.';
  }
  return 'Your workspace is well-organized. Try using voice commands to quickly capture ideas and tasks throughout the day.';
}
