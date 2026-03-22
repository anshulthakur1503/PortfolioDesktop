'use client';

import React, { useState } from 'react';
import { Mail, Linkedin, Github, Twitter, Send } from 'lucide-react';
import { motion } from 'framer-motion';

export const ContactApp = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<null | 'sending' | 'sent'>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    // Simulate network delay
    setTimeout(() => {
      setStatus('sent');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus(null), 3000);
    }, 1500);
  };

  return (
    <div className="flex h-full w-full bg-black/90 text-gray-200">
      <div className="w-1/2 p-10 flex flex-col justify-center border-r border-white/10 relative overflow-hidden">
        {/* Animated background element */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-900/30 rounded-full blur-[80px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-900/20 rounded-full blur-[80px] pointer-events-none" />
        
        <h2 className="text-3xl font-bold text-white mb-2 z-10">Establish Connection</h2>
        <p className="text-gray-400 mb-8 z-10">
          Secure channel open. Send a transmission detailing your inquiry, project proposal, or collaboration idea.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4 z-10">
          <div>
            <label className="block text-xs font-mono text-cyan-400 mb-1 uppercase tracking-wider">Identifier</label>
            <input 
              type="text" 
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full bg-white/5 border border-white/10 rounded-md p-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all font-mono text-sm"
              placeholder="YOUR_NAME"
            />
          </div>
          <div>
            <label className="block text-xs font-mono text-cyan-400 mb-1 uppercase tracking-wider">Return Address</label>
            <input 
              type="email" 
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full bg-white/5 border border-white/10 rounded-md p-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all font-mono text-sm"
              placeholder="EMAIL_ADDRESS"
            />
          </div>
          <div>
            <label className="block text-xs font-mono text-cyan-400 mb-1 uppercase tracking-wider">Transmission Payload</label>
            <textarea 
              required
              rows={4}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full bg-white/5 border border-white/10 rounded-md p-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all font-mono text-sm resize-none"
              placeholder="ENTER_MESSAGE_HERE..."
            />
          </div>
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={status === 'sending'}
            type="submit"
            className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-3 px-4 rounded-md transition-colors flex items-center justify-center gap-2"
          >
            {status === 'sending' ? (
              <span className="animate-pulse">TRANSMITTING...</span>
            ) : status === 'sent' ? (
              <span>TRANSMISSION RECEIVED</span>
            ) : (
              <>INITIATE TRANSFER <Send size={18} /></>
            )}
          </motion.button>
        </form>
      </div>

      <div className="w-1/2 p-10 flex flex-col justify-center items-center bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-repeat">
        <div className="space-y-6 w-full max-w-sm">
          <a href="#" className="flex items-center p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all group">
            <div className="bg-black p-3 rounded-lg border border-white/5 group-hover:border-cyan-500/50 transition-colors">
              <Mail className="text-gray-300 group-hover:text-cyan-400" />
            </div>
            <div className="ml-4">
              <h4 className="text-white font-bold">Email Transmission</h4>
              <p className="text-[11px] text-gray-500 font-mono tracking-tight">anshulthakur1535@gmail.com</p>
            </div>
          </a>

          <a href="#" className="flex items-center p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all group">
            <div className="bg-black p-3 rounded-lg border border-white/5 group-hover:border-blue-500/50 transition-colors">
              <Linkedin className="text-gray-300 group-hover:text-blue-400" />
            </div>
            <div className="ml-4">
              <h4 className="text-white font-bold">LinkedIn</h4>
              <p className="text-sm text-gray-500 font-mono">/in/anshul-ai</p>
            </div>
          </a>

          <a href="#" className="flex items-center p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all group">
            <div className="bg-black p-3 rounded-lg border border-white/5 group-hover:border-purple-500/50 transition-colors">
              <Github className="text-gray-300 group-hover:text-purple-400" />
            </div>
            <div className="ml-4">
              <h4 className="text-white font-bold">Base Location</h4>
              <p className="text-sm text-gray-500 font-mono">Punjab, India</p>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
};
