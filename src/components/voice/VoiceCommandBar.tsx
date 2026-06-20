import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, MicOff, X, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useSpeechRecognition, speak } from '@/hooks/useSpeechRecognition';
import { useApp } from '@/store/AppContext';
import { cn } from '@/lib/utils';

const voiceCommands = [
  { phrases: ['open dashboard', 'go to dashboard', 'show dashboard'], path: '/os/dashboard', action: 'Opening dashboard' },
  { phrases: ['open assistant', 'talk to jarvis', 'open ai', 'hey jarvis'], path: '/os/assistant', action: 'Activating AI assistant' },
  { phrases: ['open tasks', 'show tasks', 'productivity', 'open productivity'], path: '/os/productivity', action: 'Opening productivity suite' },
  { phrases: ['open documents', 'show documents', 'file center'], path: '/os/documents', action: 'Opening document center' },
  { phrases: ['open utilities', 'show utilities', 'tools'], path: '/os/utilities', action: 'Opening utilities hub' },
  { phrases: ['open profile', 'my profile', 'show profile'], path: '/os/profile', action: 'Opening profile' },
  { phrases: ['what time', 'tell me the time'], path: null, action: 'The current time is ' + new Date().toLocaleTimeString() },
  { phrases: ['help', 'what can you do', 'commands'], path: null, action: 'Available commands: open dashboard, assistant, tasks, documents, utilities, or profile. You can also ask JARVIS anything in the AI assistant.' },
];

export function VoiceCommandBar() {
  const [expanded, setExpanded] = useState(false);
  const [lastCommand, setLastCommand] = useState('');
  const navigate = useNavigate();
  const { sendMessage } = useApp();
  const { isListening, transcript, interimTranscript, isSupported, startListening, stopListening, resetTranscript } =
    useSpeechRecognition();

  const processedRef = useRef('');

  useEffect(() => {
    if (!isSupported || isListening || !transcript || transcript === processedRef.current) return;
    processedRef.current = transcript;

    const run = async () => {
      const text = transcript;
      setLastCommand(text);
      const lower = text.toLowerCase().trim();

      for (const cmd of voiceCommands) {
        if (cmd.phrases.some((p) => lower.includes(p))) {
          speak(cmd.action);
          if (cmd.path) navigate(cmd.path);
          resetTranscript();
          setExpanded(false);
          return;
        }
      }

      navigate('/os/assistant');
      await sendMessage(text);
      speak('Processing your request');
      resetTranscript();
      setExpanded(false);
    };

    run();
  }, [transcript, isListening, isSupported, navigate, sendMessage, resetTranscript]);

  if (!isSupported) return null;

  const handleToggle = () => {
    if (isListening) {
      stopListening();
    } else {
      resetTranscript();
      setExpanded(true);
      startListening();
    }
  };

  return (
    <>
      <motion.button
        onClick={handleToggle}
        className={cn(
          'fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all',
          isListening
            ? 'bg-red-500/90 shadow-red-500/30 animate-pulse'
            : 'bg-gradient-to-br from-cyan-500 to-purple-600 shadow-cyan-500/30 hover:scale-110',
        )}
        whileTap={{ scale: 0.95 }}
      >
        {isListening ? <MicOff className="w-6 h-6 text-white" /> : <Mic className="w-6 h-6 text-white" />}
      </motion.button>

      <AnimatePresence>
        {expanded && isListening && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-24 right-6 z-50 w-80 glass-strong rounded-2xl p-4 shadow-2xl"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
                <span className="text-sm font-semibold text-cyan-400">JARVIS Listening...</span>
              </div>
              <button onClick={() => { stopListening(); setExpanded(false); }} className="p-1 hover:bg-white/5 rounded-lg">
                <X className="w-4 h-4 text-gray-500" />
              </button>
            </div>
            <p className="text-sm text-gray-300 min-h-[40px]">
              {interimTranscript || transcript || 'Say a command like "Open dashboard" or "Hey JARVIS"'}
            </p>
            <div className="flex gap-1 mt-3">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  className="flex-1 h-1 rounded-full bg-cyan-500/50"
                  animate={{ scaleY: [1, 2, 1] }}
                  transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1 }}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {lastCommand && !isListening && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed bottom-24 right-6 z-40 glass rounded-xl px-4 py-2 text-xs text-gray-400"
        >
          Last: "{lastCommand.slice(0, 50)}"
        </motion.div>
      )}
    </>
  );
}
