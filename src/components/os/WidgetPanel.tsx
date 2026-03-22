'use client';

import React from 'react';
import { usePlatformStore } from '@/store/usePlatformStore';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar as CalendarIcon, BatteryCharging, Wifi, ShieldCheck, Activity } from 'lucide-react';
import { format } from 'date-fns';

export const WidgetPanel = () => {
  const { widgetPanelOpen, toggleWidgetPanel } = usePlatformStore();
  
  const today = new Date();
  
  return (
    <AnimatePresence>
      {widgetPanelOpen && (
        <>
          {/* Overlay to click away */}
          <div 
            className="fixed inset-0 z-[60] bg-transparent" 
            onClick={toggleWidgetPanel} 
          />
          
          <motion.div
            initial={{ x: '100%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed top-0 right-0 h-[calc(100vh-48px)] w-80 bg-slate-900/90 backdrop-blur-2xl border-l border-white/10 z-[65] shadow-2xl p-6 overflow-y-auto text-gray-200"
          >
            <h2 className="text-xl font-bold text-white mb-6">Control Center</h2>
            
            {/* Quick Actions */}
            <div className="grid grid-cols-4 gap-4 mb-8">
              <div className="flex flex-col items-center gap-2 cursor-pointer group">
                <div className="w-12 h-12 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center border border-cyan-500/30 group-hover:bg-cyan-500 group-hover:text-white transition-all shadow-[0_0_15px_rgba(6,182,212,0.1)]">
                  <Wifi size={20} />
                </div>
                <span className="text-[10px] uppercase font-bold text-slate-400">Network</span>
              </div>
              <div className="flex flex-col items-center gap-2 cursor-pointer group">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30 group-hover:bg-emerald-500 group-hover:text-white transition-all">
                  <ShieldCheck size={20} />
                </div>
                <span className="text-[10px] uppercase font-bold text-slate-400">Security</span>
              </div>
              <div className="flex flex-col items-center gap-2 cursor-pointer group">
                <div className="w-12 h-12 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center border border-purple-500/30 group-hover:bg-purple-500 group-hover:text-white transition-all">
                  <BatteryCharging size={20} />
                </div>
                <span className="text-[10px] uppercase font-bold text-slate-400">Power</span>
              </div>
              <div className="flex flex-col items-center gap-2 cursor-pointer group">
                <div className="w-12 h-12 rounded-full bg-rose-500/20 text-rose-400 flex items-center justify-center border border-rose-500/30 group-hover:bg-rose-500 group-hover:text-white transition-all">
                  <Activity size={20} />
                </div>
                <span className="text-[10px] uppercase font-bold text-slate-400">Metrics</span>
              </div>
            </div>

            {/* Calendar Widget */}
            <div className="bg-white/5 border border-white/10 rounded-xl p-4 mb-6 relative overflow-hidden group">
              <div className="absolute -right-6 -top-6 text-white/5 group-hover:text-white/10 transition-colors pointer-events-none">
                <CalendarIcon size={120} />
              </div>
              <div className="relative z-10">
                <h3 className="font-bold text-lg text-white mb-1 flex justify-between items-center">
                  {format(today, 'EEEE')} 
                  <span className="text-cyan-400 text-sm font-mono">{format(today, 'MM.dd.yyyy')}</span>
                </h3>
                <h1 className="text-5xl font-bold tracking-tighter text-white/90 mb-4">{format(today, 'd')}</h1>
                <div className="text-sm text-slate-400 font-medium">
                  <p className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-cyan-400 inline-block" /> 14:00 - Dev Sync</p>
                  <p className="flex items-center gap-2 mt-1"><span className="w-2 h-2 rounded-full bg-purple-400 inline-block" /> 16:30 - Model Training Review</p>
                </div>
              </div>
            </div>

            {/* Progress Widget */}
            <div className="bg-white/5 border border-white/10 rounded-xl p-4 relative overflow-hidden">
              <h3 className="text-sm font-bold text-white mb-3 tracking-widest uppercase">System Jobs</h3>
              
              <div className="mb-4">
                <div className="flex justify-between text-xs mb-1 font-mono">
                  <span className="text-cyan-300">Model Fine-Tuning</span>
                  <span className="text-slate-400">72%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-cyan-400 w-[72%] shadow-[0_0_10px_cyan]" />
                </div>
              </div>
              
              <div>
                <div className="flex justify-between text-xs mb-1 font-mono">
                  <span className="text-purple-300">Data Pipeline Sync</span>
                  <span className="text-slate-400">45%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-purple-400 w-[45%] shadow-[0_0_10px_purple]" />
                </div>
              </div>
            </div>
            
            {/* Uptime footer */}
            <div className="mt-8 text-center text-xs font-mono text-slate-500 border-t border-slate-800 pt-4">
              Uptime: 24 days, 14 hours, 32 mins<br/>
              Platform Version: 1.0.4-rc
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
