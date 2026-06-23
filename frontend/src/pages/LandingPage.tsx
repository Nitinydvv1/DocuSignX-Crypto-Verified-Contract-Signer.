import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/Button';
import { ShieldCheck, FileSignature, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { VerificationModal } from '../components/ui/VerificationModal';

export default function LandingPage() {
  const [isVerificationModalOpen, setIsVerificationModalOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden bg-background">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-hero-glow opacity-20 blur-[100px] rounded-full animate-glow-spin pointer-events-none"></div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="z-10 text-center max-w-4xl px-4"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-primary mb-8 backdrop-blur-sm">
          <ShieldCheck size={14} />
          <span>Enterprise-Grade Crypto Security</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60">
          The Future of <br/> Verified Signatures.
        </h1>
        
        <p className="text-lg md:text-xl text-foreground/70 mb-10 max-w-2xl mx-auto font-light">
          Upload contracts, sign digitally, and mathematically prove document authenticity with immutable SHA-256 blockchain-inspired hashing.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/dashboard">
            <Button size="lg" className="w-full sm:w-auto gap-2">
              <FileSignature size={18} />
              Go to Dashboard
            </Button>
          </Link>
          <Button 
            variant="secondary" 
            size="lg" 
            className="w-full sm:w-auto gap-2"
            onClick={() => setIsVerificationModalOpen(true)}
          >
            <Lock size={18} />
            Verify a Document
          </Button>
        </div>
      </motion.div>

      <div className="z-10 mt-24 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl px-4 w-full">
        {[
          { title: 'Cryptographic Hashing', desc: 'Every document is hashed with SHA-256 to guarantee absolute immutability.' },
          { title: 'Secure AWS Storage', desc: 'Encrypted at rest using AES-256 and stored safely in distributed S3 buckets.' },
          { title: 'Instant Verification', desc: 'Drag and drop any signed PDF to mathematically verify its authenticity in milliseconds.' }
        ].map((feat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + (i * 0.1) }}
            className="glass-panel p-6"
          >
            <h3 className="text-lg font-semibold text-white mb-2">{feat.title}</h3>
            <p className="text-sm text-white/60">{feat.desc}</p>
          </motion.div>
        ))}
      </div>

      <VerificationModal 
        isOpen={isVerificationModalOpen} 
        onClose={() => setIsVerificationModalOpen(false)} 
      />
    </div>
  );
}
