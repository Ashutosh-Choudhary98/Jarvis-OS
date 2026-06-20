import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Bot, CheckSquare, FileText, Search, Mic, ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useApp } from '@/store/AppContext';

const steps = [
  {
    icon: Zap,
    title: 'Welcome to JARVIS Web OS',
    description: 'Your AI-powered operating system for the browser. Experience the future of productivity with intelligent automation and a stunning interface.',
    highlight: 'Next-gen browser OS',
  },
  {
    icon: Bot,
    title: 'AI Assistant at Your Command',
    description: 'Chat with JARVIS for intelligent responses, task prioritization, and productivity insights. Use voice commands for hands-free control.',
    highlight: 'Voice + Chat AI',
  },
  {
    icon: CheckSquare,
    title: 'Complete Productivity Suite',
    description: 'Manage tasks with smart priorities, capture notes, and organize your calendar — all integrated with AI-powered recommendations.',
    highlight: 'Tasks • Notes • Calendar',
  },
  {
    icon: FileText,
    title: 'AI Document Intelligence',
    description: 'Upload PDF, TXT, and DOCX files. Get instant summaries, key point extraction, and smart search across all your documents.',
    highlight: 'Upload & Analyze',
  },
  {
    icon: Search,
    title: 'Smart Search Everything',
    description: 'Press Ctrl+K to search across tasks, notes, documents, and chat history. Voice search supported for rapid access.',
    highlight: 'Ctrl+K to search',
  },
  {
    icon: Mic,
    title: 'You\'re Ready to Go',
    description: 'Click the microphone button anytime to activate voice commands. Try saying "Hey JARVIS" or "Open dashboard". Your workspace is loaded with demo data.',
    highlight: 'Demo data loaded',
  },
];

interface OnboardingModalProps {
  onComplete?: () => void;
}

export function OnboardingModal({ onComplete }: OnboardingModalProps) {
  const { completeOnboarding } = useApp();
  const [step, setStep] = useState(0);

  const handleComplete = () => {
    completeOnboarding();
    onComplete?.();
  };

  const current = steps[step];
  const Icon = current.icon;
  const isLast = step === steps.length - 1;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="w-full max-w-lg glass-strong rounded-3xl p-8 glow-cyan relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500" />

          <div className="flex items-center gap-2 mb-6">
            {steps.map((_, i) => (
              <div
                key={i}
                className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                  i <= step ? 'bg-gradient-to-r from-cyan-500 to-purple-500' : 'bg-white/10'
                }`}
              />
            ))}
          </div>

          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="text-center"
          >
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center mx-auto mb-6 animate-float">
              <Icon className="w-8 h-8 text-cyan-400" />
            </div>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-medium mb-4">
              <Sparkles className="w-3 h-3" />
              {current.highlight}
            </span>
            <h2 className="font-display text-2xl font-bold text-white mb-3">{current.title}</h2>
            <p className="text-gray-400 text-sm leading-relaxed mb-8">{current.description}</p>
          </motion.div>

          <div className="flex items-center justify-between">
            <button
              onClick={handleComplete}
              className="text-sm text-gray-500 hover:text-gray-300 transition-colors"
            >
              Skip tour
            </button>
            <div className="flex gap-2">
              {step > 0 && (
                <Button variant="secondary" size="sm" onClick={() => setStep(step - 1)}>
                  Back
                </Button>
              )}
              <Button
                size="sm"
                onClick={() => (isLast ? handleComplete() : setStep(step + 1))}
              >
                {isLast ? 'Launch JARVIS' : 'Next'}
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
