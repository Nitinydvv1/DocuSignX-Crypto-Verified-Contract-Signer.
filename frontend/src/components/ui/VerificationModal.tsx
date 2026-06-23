import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, UploadCloud, FileCheck, AlertCircle, Loader2 } from 'lucide-react';
import { Button } from './Button';

interface VerificationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function VerificationModal({ isOpen, onClose }: VerificationModalProps) {
  const [status, setStatus] = useState<'idle' | 'verifying' | 'success' | 'error'>('idle');
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const startVerification = () => {
    setStatus('verifying');
    // Simulate network request computing SHA-256
    setTimeout(() => {
      setStatus('success');
    }, 2500);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      startVerification();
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
      startVerification();
    }
  };

  const reset = () => {
    setTimeout(() => setStatus('idle'), 300); // Wait for exit animation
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

            <h2 className="text-2xl font-bold text-white mb-2">Verify Document</h2>
            <p className="text-white/60 mb-6 text-sm">
              Upload a signed PDF to mathematically verify its authenticity against our blockchain-inspired ledger.
            </p>

            {status === 'idle' && (
              <>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileChange} 
                  className="hidden" 
                  accept=".pdf"
                />
                <div 
                  className={`border-2 border-dashed rounded-xl p-12 flex flex-col items-center justify-center cursor-pointer transition-colors
                    ${isDragging ? 'border-primary bg-primary/10' : 'border-white/10 hover:border-primary/50 hover:bg-white/5'}
                  `}
                  onClick={() => fileInputRef.current?.click()}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                >
                  <div className="p-4 rounded-full bg-primary/20 text-primary mb-4">
                    <UploadCloud size={32} />
                  </div>
                  <p className="text-white font-medium mb-1">Click to browse or drag & drop</p>
                  <p className="text-white/40 text-xs">PDF (Max 50MB)</p>
                </div>
              </>
            )}

            {status === 'verifying' && (
              <div className="py-12 flex flex-col items-center justify-center">
                <Loader2 size={48} className="text-primary animate-spin mb-4" />
                <p className="text-white font-medium">Computing SHA-256 Hash...</p>
                <p className="text-white/40 text-sm mt-2">Checking immutable ledger</p>
              </div>
            )}

            {status === 'success' && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                className="py-8 flex flex-col items-center justify-center text-center"
              >
                <div className="p-4 rounded-full bg-emerald-500/20 text-emerald-400 mb-4 ring-1 ring-emerald-500/50">
                  <FileCheck size={48} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Cryptographically Verified</h3>
                <p className="text-emerald-400 text-sm mb-6">
                  Hash: 0x8f43a...29b1 matches verified database record.
                </p>
                <Button onClick={reset} className="w-full">Done</Button>
              </motion.div>
            )}

            {status === 'error' && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                className="py-8 flex flex-col items-center justify-center text-center"
              >
                <div className="p-4 rounded-full bg-red-500/20 text-red-400 mb-4 ring-1 ring-red-500/50">
                  <AlertCircle size={48} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Verification Failed</h3>
                <p className="text-red-400 text-sm mb-6">
                  The computed hash does not match our records. The document may have been tampered with.
                </p>
                <Button variant="secondary" onClick={() => setStatus('idle')} className="w-full">Try Another File</Button>
              </motion.div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
