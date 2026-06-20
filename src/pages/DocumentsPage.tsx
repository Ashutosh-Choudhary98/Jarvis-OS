import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Upload,
  FileText,
  Search,
  Trash2,
  Sparkles,
  Key,
  Loader2,
  File,
} from 'lucide-react';
import { GlassCard } from '@/components/ui/GlassCard';
import { Badge } from '@/components/ui/Badge';
import { useApp } from '@/store/AppContext';
import { searchDocuments } from '@/lib/search';
import { cn, formatFileSize } from '@/lib/utils';

export function DocumentsPage() {
  const { state, uploadDocument, deleteDocument } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDoc, setSelectedDoc] = useState<string | null>(state.documents[0]?.id || null);
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const filteredDocs = searchDocuments(searchQuery, state);
  const activeDoc = state.documents.find((d) => d.id === selectedDoc);

  const handleUpload = async (files: FileList | null) => {
    if (!files?.length) return;
    setUploading(true);
    try {
      for (const file of Array.from(files)) {
        await uploadDocument(file);
      }
      if (files.length > 0) {
        setSelectedDoc(null);
      }
    } finally {
      setUploading(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    handleUpload(e.dataTransfer.files);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-white">AI Document Center</h1>
        <p className="text-gray-400 text-sm mt-1">Upload, analyze, and search your documents with AI</p>
      </div>

      <div
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={cn(
          'glass rounded-2xl border-2 border-dashed p-8 text-center cursor-pointer transition-all',
          dragOver ? 'border-cyan-500/50 bg-cyan-500/5' : 'border-cyan-500/20 hover:border-cyan-500/40',
        )}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.txt,.docx,.doc"
          multiple
          className="hidden"
          onChange={(e) => handleUpload(e.target.files)}
        />
        {uploading ? (
          <div className="flex flex-col items-center gap-3">
            <Loader2 className="w-10 h-10 text-cyan-400 animate-spin" />
            <p className="text-sm text-cyan-400">AI is analyzing your document...</p>
          </div>
        ) : (
          <>
            <Upload className="w-10 h-10 text-cyan-400 mx-auto mb-3" />
            <p className="text-sm text-gray-300">Drop files here or click to upload</p>
            <p className="text-xs text-gray-500 mt-1">Supports PDF, TXT, DOCX</p>
          </>
        )}
      </div>

      <div className="flex items-center gap-3 glass rounded-xl px-4 py-2">
        <Search className="w-4 h-4 text-gray-500" />
        <input
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Smart search inside documents..."
          className="flex-1 bg-transparent text-sm text-gray-200 outline-none placeholder:text-gray-500"
        />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-gray-300 mb-3">
            Documents ({filteredDocs.length})
          </h3>
          {filteredDocs.map((doc) => (
            <button
              key={doc.id}
              onClick={() => setSelectedDoc(doc.id)}
              className={cn(
                'w-full text-left glass rounded-xl p-4 transition-all hover:border-cyan-500/20',
                selectedDoc === doc.id && 'border-cyan-500/30 bg-cyan-500/5',
              )}
            >
              <div className="flex items-start gap-3">
                <FileText className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-200 truncate">{doc.name}</p>
                  <p className="text-[10px] text-gray-500 mt-1">{formatFileSize(doc.size)}</p>
                </div>
                <button
                  onClick={(e) => { e.stopPropagation(); deleteDocument(doc.id); if (selectedDoc === doc.id) setSelectedDoc(null); }}
                  className="p-1 hover:bg-red-500/20 rounded"
                >
                  <Trash2 className="w-3.5 h-3.5 text-red-400" />
                </button>
              </div>
            </button>
          ))}
          {filteredDocs.length === 0 && (
            <p className="text-sm text-gray-500 text-center py-8">No documents found</p>
          )}
        </div>

        <div className="lg:col-span-2">
          <AnimatePresence mode="wait">
            {activeDoc ? (
              <motion.div key={activeDoc.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                <GlassCard glow>
                  <div className="flex items-center gap-3 mb-4">
                    <File className="w-6 h-6 text-cyan-400" />
                    <div>
                      <h2 className="text-lg font-semibold text-white">{activeDoc.name}</h2>
                      <p className="text-xs text-gray-500">{formatFileSize(activeDoc.size)} • {activeDoc.type}</p>
                    </div>
                  </div>
                </GlassCard>

                <GlassCard>
                  <div className="flex items-center gap-2 mb-3">
                    <Sparkles className="w-4 h-4 text-cyan-400" />
                    <h3 className="text-sm font-semibold text-cyan-400">AI Summary</h3>
                  </div>
                  <p className="text-sm text-gray-300 leading-relaxed">{activeDoc.summary}</p>
                </GlassCard>

                <GlassCard>
                  <div className="flex items-center gap-2 mb-3">
                    <Key className="w-4 h-4 text-purple-400" />
                    <h3 className="text-sm font-semibold text-purple-400">Key Points</h3>
                  </div>
                  <ul className="space-y-2">
                    {activeDoc.keyPoints.map((point, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                        <Badge variant="cyan" className="mt-0.5 flex-shrink-0">{i + 1}</Badge>
                        {point}
                      </li>
                    ))}
                  </ul>
                </GlassCard>

                <GlassCard>
                  <h3 className="text-sm font-semibold text-gray-300 mb-3">Document Content</h3>
                  <div className="max-h-60 overflow-y-auto text-xs text-gray-400 whitespace-pre-wrap leading-relaxed bg-white/5 rounded-xl p-4">
                    {activeDoc.content}
                  </div>
                </GlassCard>
              </motion.div>
            ) : (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center py-20 text-gray-500">
                <FileText className="w-16 h-16 mb-4 opacity-20" />
                <p>Select a document to view AI analysis</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
