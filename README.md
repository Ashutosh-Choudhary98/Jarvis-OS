# JARVIS Web OS

A next-generation AI-powered web operating system built for the browser. Futuristic cyberpunk UI with glassmorphism, voice control, and a full productivity suite.

## Features

- **AI Assistant** — ChatGPT-style interface with voice input and contextual AI responses
- **Productivity Suite** — Tasks with priorities, notes, calendar, and daily dashboard
- **AI Document Center** — Upload PDF/TXT/DOCX, auto-summarize, extract key points, smart search
- **Utilities Hub** — Calculator, weather (live API), news, clock, unit converter
- **Personal Dashboard** — Profile, analytics, activity tracking, AI recommendations
- **Smart Search** — Global search across tasks, notes, documents, chats (Ctrl+K)
- **Voice Control** — Browser-native speech recognition with navigation commands
- **Onboarding** — Interactive first-launch tour

## Tech Stack

- React 19 + TypeScript
- Tailwind CSS 4
- Framer Motion
- React Router
- Local Storage persistence

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Build

```bash
npm run build
npm run preview
```

## Demo Flow

1. Start at the landing page
2. Click **Launch JARVIS** to enter the OS
3. Complete the onboarding tour
4. Try **Ctrl+K** for smart search
5. Click the microphone button for voice commands
6. Upload a document in the Document Center
7. Chat with JARVIS in the AI Assistant

## Project Structure

```
src/
├── components/     # UI, layout, widgets, effects
├── hooks/          # Local storage, speech recognition
├── lib/            # AI engine, search, sample data
├── pages/          # Route pages
├── store/          # Global state (AppContext)
└── types/          # TypeScript interfaces
```

Built for Web Innovation Hackathon 2026.
