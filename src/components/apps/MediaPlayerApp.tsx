'use client';

import React, { useState, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Shuffle, Repeat } from 'lucide-react';
import { motion } from 'framer-motion';

export const MediaPlayerApp = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress((p) => {
          if (p >= 100) {
            setIsPlaying(false);
            return 0;
          }
          return p + 0.1;
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <div className="flex flex-col h-full w-full bg-slate-900 text-white overflow-hidden p-6 font-mono border-2 border-slate-700/50 relative">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 to-cyan-900/20 z-0"></div>

      <div className="relative z-10 flex flex-col h-full items-center justify-between">
        
        {/* Top Header */}
        <div className="w-full flex justify-between items-center text-xs text-gray-400 font-bold uppercase tracking-widest mb-4">
          <span>Neural Audio Interface</span>
          <span className="text-cyan-400 animate-pulse">Online</span>
        </div>

        {/* Central Record / Visualizer */}
        <div className="w-48 h-48 relative flex items-center justify-center my-6">
          {/* Rotating borders */}
          <motion.div 
            animate={{ rotate: isPlaying ? 360 : 0 }}
            transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
            className={`absolute inset-0 rounded-full border-t-2 border-r-2 ${isPlaying ? 'border-cyan-400 border-dashed opacity-50' : 'border-slate-500 opacity-20'}`}
          />
          <motion.div 
            animate={{ rotate: isPlaying ? -360 : 0 }}
            transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
            className={`absolute inset-4 rounded-full border-l-2 border-b-2 ${isPlaying ? 'border-purple-400 border-dotted opacity-50' : 'border-slate-500 opacity-20'}`}
          />
          
          {/* Inner Core */}
          <div className={`w-36 h-36 rounded-full bg-slate-800 shadow-[0_0_30px_rgba(0,0,0,0.5)] flex items-center justify-center border-4 ${isPlaying ? 'border-cyan-500/30' : 'border-slate-700'} relative overflow-hidden transition-all duration-300`}>
             <div className="absolute opacity-20 bg-[url('https://www.transparenttextures.com/patterns/black-scales.png')] w-full h-full mix-blend-overlay"></div>
             <motion.div 
               animate={{ scale: isPlaying ? [1, 1.05, 1] : 1 }}
               transition={{ repeat: Infinity, duration: 0.8, ease: "easeInOut" }}
               className={`w-16 h-16 rounded-full flex items-center justify-center shadow-inner ${isPlaying ? 'bg-cyan-500 shadow-[0_0_20px_cyan]' : 'bg-slate-700'}`}
             >
                <div className="w-4 h-4 rounded-full bg-slate-900 border border-slate-700" />
             </motion.div>
          </div>
        </div>

        {/* Track Info */}
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400 font-sans tracking-tight">Focus Protocol</h2>
          <p className="text-gray-400 mt-1">Anshul / Neural Lofi Beats</p>
        </div>

        {/* Progress Bar */}
        <div className="w-full flex items-center justify-between text-xs text-gray-500 mb-2 font-bold tracking-wider">
          <span>01:14</span>
          <span>03:45</span>
        </div>
        <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden mb-8 border border-slate-700">
          <motion.div 
            className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 shadow-[0_0_10px_purple]"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-6 w-full opacity-90">
          <Shuffle className="text-gray-500 hover:text-white cursor-pointer transition-colors" size={20} />
          <SkipBack className="text-gray-300 hover:text-white cursor-pointer transition-colors" size={28} />
          
          <div 
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-16 h-16 bg-white text-slate-900 rounded-full flex items-center justify-center hover:bg-cyan-400 hover:text-white transition-all cursor-pointer shadow-[0_0_15px_rgba(255,255,255,0.2)] hover:shadow-[0_0_20px_rgba(6,182,212,0.5)] transform hover:scale-105 active:scale-95"
          >
            {isPlaying ? <Pause size={28} className="fill-current" /> : <Play size={28} className="fill-current ml-1" />}
          </div>
          
          <SkipForward className="text-gray-300 hover:text-white cursor-pointer transition-colors" size={28} />
          <Repeat className="text-gray-500 hover:text-white cursor-pointer transition-colors" size={20} />
        </div>
        
        {/* Bottom utility */}
        <div className="w-full mt-6 pt-4 border-t border-slate-700/50 flex justify-between items-center text-gray-500">
          <Volume2 size={18} className="cursor-pointer hover:text-gray-300" />
          <div className="w-24 h-1 bg-slate-600 rounded-full cursor-pointer relative">
            <div className="absolute top-0 left-0 h-full w-2/3 bg-cyan-500 rounded-full"></div>
            <div className="absolute top-1/2 left-2/3 w-3 h-3 bg-white rounded-full transform -translate-y-1/2 shadow-md"></div>
          </div>
        </div>

      </div>
    </div>
  );
};
