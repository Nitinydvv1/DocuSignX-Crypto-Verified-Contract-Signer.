import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, FilePlus, Loader2, CheckCircle2 } from 'lucide-react';
import { Button } from './Button';

interface UploadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function UploadModal({ isOpen, onClose }: UploadModalProps) {
  const [status, setStatus] = useState<'idle' | 'uploading' | 'success'>('idle');
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState('');
  const [signerEmail, setSignerEmail] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const startUpload = () => {
    if (!file) return;
    setStatus('uploading');
    // Simulate AWS S3 upload and SHA-256 generation
    setTimeout(() => {
      setStatus('success');
    }, 3000);
  };

  const reset = () => {
    setTimeout(() => {
      setStatus('idle');
      setFile(null);
      setTitle('');
      setSignerEmail('');
    }, 300);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={reset}
            className="absolute inset-0 bg-background/80 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-lg glass-card p-6 overflow-hidden"
          >
            <button 
              onClick={reset}
              className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors"
            >
              <X size={20} />
            </button>

            {status === 'idle' && (
              <>
                <h2 className="text-2xl font-bold text-white mb-2">Upload Contract</h2>
                <p className="text-white/60 mb-6 text-sm">
                  Securely upload a contract to S3 and generate its immutable SHA-256 hash.
                </p>

                <div className="space-y-4 mb-6">
                  <div>
                    <label className="block text-white/80 text-sm font-medium mb-1">Contract Title</label>
                    <input 
                      type="text" 
                      value={title}
                      onChange={e => setTitle(e.target.value)}
                      placeholder="e.g. Non-Disclosure Agreement"
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white placeholder:text-white/30 focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-white/80 text-sm font-medium mb-1">Signer Email (Optional)</label>
                    <input 
                      type="email" 
                      value={signerEmail}
                      onChange={e => setSignerEmail(e.target.value)}
                      placeholder="signer@example.com"
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white placeholder:text-white/30 focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                </div>

                {!file ? (
                  <>
                    <input 
                      type="file" 
                      ref={fileInputRef} 
                      onChange={handleFileChange} 
                      className="hidden" 
                      accept=".pdf"
                    />
                    <div 
                      className={`border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center cursor-pointer transition-colors
                        ${isDragging ? 'border-primary bg-primary/10' : 'border-white/10 hover:border-primary/50 hover:bg-white/5'}
                      `}
                      onClick={() => fileInputRef.current?.click()}
                      onDragOver={handleDragOver}
                      onDragLeave={handleDragLeave}
                      onDrop={handleDrop}
                    >
                      <div className="p-3 rounded-full bg-primary/20 text-primary mb-3">
                        <FilePlus size={24} />
                      </div>
                      <p className="text-white font-medium text-sm mb-1">Select a PDF file</p>
                    </div>
                  </>
                ) : (
                  <div className="border border-white/10 rounded-xl p-4 flex items-center justify-between bg-white/5">
                    <div className="flex items-center gap-3">
                      <FilePlus className="text-primary" size={20} />
                      <div>
                        <p className="text-white text-sm font-medium truncate max-w-[200px]">{file.name}</p>
                        <p className="text-white/50 text-xs">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                      </div>
                    </div>
                    <button onClick={() => setFile(null)} className="text-red-400 hover:text-red-300 text-sm font-medium">Remove</button>
                  </div>
                )}

                <div className="mt-6 flex justify-end gap-3">
                  <Button variant="ghost" onClick={reset}>Cancel</Button>
                  <Button disabled={!file || !title} onClick={startUpload}>Upload & Hash</Button>
                </div>
              </>
            )}

            {status === 'uploading' && (
              <div className="py-12 flex flex-col items-center justify-center">
                <Loader2 size={48} className="text-primary animate-spin mb-4" />
                <p className="text-white font-medium">Uploading to AWS S3...</p>
                <p className="text-white/40 text-sm mt-2">Generating SHA-256 immutable hash</p>
              </div>
            )}

            {status === 'success' && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                className="py-8 flex flex-col items-center justify-center text-center"
              >
                <div className="p-4 rounded-full bg-emerald-500/20 text-emerald-400 mb-4 ring-1 ring-emerald-500/50">
                  <CheckCircle2 size={48} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Upload Complete</h3>
                <p className="text-emerald-400 text-sm mb-6">
                  Contract securely stored. <br/>
                  Hash: 0x{Math.random().toString(16).slice(2, 10)}...{Math.random().toString(16).slice(2, 6)}
                </p>
                <Button onClick={reset} className="w-full">Back to Dashboard</Button>
              </motion.div>
            )}

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
