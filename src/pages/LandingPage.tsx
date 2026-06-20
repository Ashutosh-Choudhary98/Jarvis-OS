import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Zap,
  Bot,
  Shield,
  Sparkles,
  ArrowRight,
  CheckSquare,
  FileText,
  Mic,
  Search,
  BarChart3,
  Globe,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { DynamicBackground } from '@/components/effects/DynamicBackground';

const features = [
  { icon: Bot, title: 'AI Assistant', desc: 'ChatGPT-style interface with voice input and intelligent responses' },
  { icon: CheckSquare, title: 'Productivity Suite', desc: 'Tasks, notes, calendar, and daily productivity dashboard' },
  { icon: FileText, title: 'Document Center', desc: 'Upload files, generate summaries, extract key points' },
  { icon: Mic, title: 'Voice Control', desc: 'Hands-free operation with browser-native speech recognition' },
  { icon: Search, title: 'Smart Search', desc: 'Search across notes, tasks, files, and conversations' },
  { icon: BarChart3, title: 'Analytics', desc: 'Productivity insights and personalized recommendations' },
];

const stats = [
  { value: '8+', label: 'Core Modules' },
  { value: 'AI', label: 'Powered Engine' },
  { value: '100%', label: 'Browser Native' },
  { value: '∞', label: 'Possibilities' },
];

export function LandingPage() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      <DynamicBackground />

      <nav className="relative z-10 flex items-center justify-between px-6 md:px-12 py-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center glow-cyan">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="font-display text-lg font-bold gradient-text">JARVIS</h1>
            <p className="text-[10px] text-gray-500 tracking-widest">WEB OS</p>
          </div>
        </div>
        <Link to="/os/dashboard">
          <Button variant="secondary" size="sm">
            Enter OS <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>
      </nav>

      <section className="relative z-10 px-6 md:px-12 pt-12 md:pt-20 pb-32">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-sm text-cyan-400 mb-8">
              <Sparkles className="w-4 h-4" />
              Web Innovation Hackathon 2026
            </span>

            <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-black leading-tight mb-6">
              <span className="text-white">The Future of</span>
              <br />
              <span className="gradient-text glow-text">Productivity</span>
              <br />
              <span className="text-white">Is Here</span>
            </h1>

            <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
              JARVIS Web OS transforms your browser into an AI-powered operating system.
              Voice control, smart automation, and a stunning cyberpunk interface — all in one.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/os/dashboard">
                <Button size="lg" className="min-w-[200px]">
                  Launch JARVIS <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link to="/os/assistant">
                <Button variant="secondary" size="lg" className="min-w-[200px]">
                  <Bot className="w-5 h-5" /> Talk to AI
                </Button>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto"
          >
            {stats.map((stat, i) => (
              <div key={i} className="glass rounded-2xl p-4 text-center">
                <p className="font-display text-2xl md:text-3xl font-bold gradient-text">{stat.value}</p>
                <p className="text-xs text-gray-500 mt-1">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="relative z-10 px-6 md:px-12 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
              Everything You Need
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              A complete operating system experience built for the modern web
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-2xl p-6 hover:border-cyan-500/30 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-6 h-6 text-cyan-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative z-10 px-6 md:px-12 py-20">
        <div className="max-w-4xl mx-auto glass-strong rounded-3xl p-8 md:p-12 text-center glow-cyan">
          <Globe className="w-12 h-12 text-cyan-400 mx-auto mb-6" />
          <h2 className="font-display text-3xl font-bold text-white mb-4">
            Ready to Experience the Future?
          </h2>
          <p className="text-gray-400 mb-8 max-w-lg mx-auto">
            No downloads. No installs. Just open your browser and enter a new dimension of productivity.
          </p>
          <Link to="/os/dashboard">
            <Button size="lg">
              <Shield className="w-5 h-5" /> Enter JARVIS Web OS
            </Button>
          </Link>
        </div>
      </section>

      <footer className="relative z-10 px-6 py-8 text-center text-xs text-gray-600 border-t border-white/5">
        <p>JARVIS Web OS v1.0 — Built for Web Innovation Hackathon 2026</p>
      </footer>
    </div>
  );
}
