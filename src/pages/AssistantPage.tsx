import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Mic, MicOff, Plus, Trash2, Bot, User, Loader2, Sparkles } from 'lucide-react';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/Button';
import { useApp } from '@/store/AppContext';
import { useSpeechRecognition } from '@/hooks/useSpeechRecognition';
import { formatRelativeTime, cn } from '@/lib/utils';

function renderMarkdown(text: string) {
  return text
    .split('\n')
    .map((line, i) => {
      const formatted = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
      if (line.startsWith('• ') || line.match(/^\d+\./)) {
        return `<p key="${i}" class="ml-2">${formatted}</p>`;
      }
      return `<p key="${i}">${formatted}</p>`;
    })
    .join('');
}

export function AssistantPage() {
  const { state, sendMessage, createChatSession, setActiveChat, deleteChatSession } = useApp();
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { isListening, transcript, interimTranscript, isSupported, startListening, stopListening, resetTranscript } =
    useSpeechRecognition();

  const activeSession = state.chatSessions.find((s) => s.id === state.activeChatId);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeSession?.messages]);

  useEffect(() => {
    if (transcript && !isListening) {
      setInput(transcript);
      resetTranscript();
    }
  }, [transcript, isListening, resetTranscript]);

  const handleSend = async () => {
    const text = input.trim();
    if (!text || loading) return;
    setInput('');
    setLoading(true);
    try {
      await sendMessage(text);
    } finally {
      setLoading(false);
    }
  };

  const suggestions = [
    'Show my tasks and priorities',
    'What\'s on my calendar?',
    'Give me a productivity analysis',
    'Help me prepare for the hackathon demo',
  ];

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col lg:flex-row gap-4">
      <GlassCard className="lg:w-64 flex-shrink-0 overflow-hidden flex flex-col !p-0">
        <div className="p-4 border-b border-cyan-500/10">
          <Button size="sm" className="w-full" onClick={createChatSession}>
            <Plus className="w-4 h-4" /> New Chat
          </Button>
        </div>
        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {state.chatSessions.map((session) => (
            <button
              key={session.id}
              onClick={() => setActiveChat(session.id)}
              className={cn(
                'w-full text-left px-3 py-2.5 rounded-xl text-sm transition-all group flex items-center justify-between',
                session.id === state.activeChatId
                  ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20'
                  : 'text-gray-400 hover:bg-white/5 hover:text-gray-200',
              )}
            >
              <span className="truncate flex-1">{session.title}</span>
              <button
                onClick={(e) => { e.stopPropagation(); deleteChatSession(session.id); }}
                className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-500/20 rounded transition-all"
              >
                <Trash2 className="w-3 h-3 text-red-400" />
              </button>
            </button>
          ))}
        </div>
      </GlassCard>

      <GlassCard className="flex-1 flex flex-col !p-0 overflow-hidden">
        <div className="px-6 py-4 border-b border-cyan-500/10 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="font-display text-lg font-bold text-white">JARVIS AI</h2>
            <p className="text-xs text-gray-500">Intelligent Assistant • Online</p>
          </div>
          <div className="ml-auto flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs text-emerald-400">Active</span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {!activeSession?.messages.length && (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <Sparkles className="w-12 h-12 text-cyan-400 mb-4 animate-pulse-glow" />
              <h3 className="font-display text-xl font-bold text-white mb-2">How can I help you?</h3>
              <p className="text-sm text-gray-500 mb-6 max-w-md">
                Ask me about tasks, documents, calendar, or anything productivity-related.
              </p>
              <div className="grid sm:grid-cols-2 gap-2 max-w-lg">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    onClick={() => setInput(s)}
                    className="text-left px-4 py-3 rounded-xl glass text-sm text-gray-400 hover:text-cyan-400 hover:border-cyan-500/20 transition-all"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          <AnimatePresence>
            {activeSession?.messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn('flex gap-3', msg.role === 'user' ? 'justify-end' : 'justify-start')}
              >
                {msg.role === 'assistant' && (
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center flex-shrink-0 mt-1">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                )}
                <div
                  className={cn(
                    'max-w-[75%] rounded-2xl px-4 py-3 text-sm leading-relaxed',
                    msg.role === 'user'
                      ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-gray-200 border border-cyan-500/10'
                      : 'glass text-gray-300 prose-jarvis',
                  )}
                >
                  {msg.role === 'assistant' ? (
                    <div dangerouslySetInnerHTML={{ __html: renderMarkdown(msg.content) }} />
                  ) : (
                    msg.content
                  )}
                  <p className="text-[10px] text-gray-600 mt-2">{formatRelativeTime(msg.timestamp)}</p>
                </div>
                {msg.role === 'user' && (
                  <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0 mt-1">
                    <User className="w-4 h-4 text-gray-400" />
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>

          {loading && (
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div className="glass rounded-2xl px-4 py-3 flex items-center gap-2">
                <Loader2 className="w-4 h-4 text-cyan-400 animate-spin" />
                <span className="text-sm text-gray-400">JARVIS is thinking...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="px-6 py-4 border-t border-cyan-500/10">
          {(interimTranscript || isListening) && (
            <p className="text-xs text-cyan-400 mb-2">
              🎙️ {isListening ? 'Listening' : ''}: {interimTranscript}
            </p>
          )}
          <div className="flex items-center gap-3">
            {isSupported && (
              <button
                onClick={isListening ? stopListening : startListening}
                className={cn(
                  'p-2.5 rounded-xl transition-all',
                  isListening ? 'bg-red-500/20 text-red-400 animate-pulse' : 'glass text-gray-400 hover:text-cyan-400',
                )}
              >
                {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
              </button>
            )}
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSend()}
              placeholder="Message JARVIS..."
              className="flex-1 glass rounded-xl px-4 py-2.5 text-sm text-gray-200 placeholder:text-gray-500 focus:outline-none focus:border-cyan-500/30"
            />
            <Button onClick={handleSend} disabled={!input.trim() || loading}>
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
