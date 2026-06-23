import React, { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';
import { FileText, Clock, CheckCircle, ArrowLeft, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { UploadModal } from '../components/ui/UploadModal';

const data = [
  { name: 'Mon', signed: 4, uploaded: 6 },
  { name: 'Tue', signed: 7, uploaded: 8 },
  { name: 'Wed', signed: 5, uploaded: 5 },
  { name: 'Thu', signed: 12, uploaded: 15 },
  { name: 'Fri', signed: 8, uploaded: 9 },
  { name: 'Sat', signed: 3, uploaded: 4 },
  { name: 'Sun', signed: 2, uploaded: 2 },
];

export default function Dashboard() {
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-7xl mx-auto w-full">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Link to="/" className="text-white/50 hover:text-white transition-colors">
              <ArrowLeft size={24} />
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-white tracking-tight">Overview</h1>
              <p className="text-white/60 text-sm mt-1">Track your document activity and signature requests.</p>
            </div>
          </div>
          <Button onClick={() => setIsUploadModalOpen(true)} className="gap-2">
            <Plus size={18} />
            New Contract
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {[
            { label: 'Total Documents', value: '142', icon: FileText, color: 'text-blue-500' },
            { label: 'Pending Signatures', value: '18', icon: Clock, color: 'text-purple-500' },
            { label: 'Completed', value: '124', icon: CheckCircle, color: 'text-emerald-500' },
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-6 flex items-center justify-between"
            >
              <div>
                <p className="text-white/60 text-sm font-medium">{stat.label}</p>
                <p className="text-3xl font-bold text-white mt-2">{stat.value}</p>
              </div>
              <div className={`p-4 rounded-full bg-white/5 ${stat.color}`}>
                <stat.icon size={24} />
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-6 h-[400px]"
        >
          <h2 className="text-lg font-semibold text-white mb-6">Activity Timeline</h2>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorSigned" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorUploaded" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis dataKey="name" stroke="rgba(255,255,255,0.4)" axisLine={false} tickLine={false} />
              <YAxis stroke="rgba(255,255,255,0.4)" axisLine={false} tickLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#18181b', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff' }}
                itemStyle={{ color: '#fff' }}
              />
              <Area type="monotone" dataKey="uploaded" stroke="#8b5cf6" fillOpacity={1} fill="url(#colorUploaded)" />
              <Area type="monotone" dataKey="signed" stroke="#3b82f6" fillOpacity={1} fill="url(#colorSigned)" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>
        
        <UploadModal 
          isOpen={isUploadModalOpen} 
          onClose={() => setIsUploadModalOpen(false)} 
        />
      </div>
    </div>
  );
}
