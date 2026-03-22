'use client';

import React from 'react';
import { usePlatformStore } from '@/store/usePlatformStore';
import { Settings, Monitor, Volume2, Shield } from 'lucide-react';

export const SettingsApp = () => {
  const { theme, setTheme } = usePlatformStore();

  return (
    <div className="flex h-full w-full bg-slate-100 text-slate-800">
      {/* Sidebar */}
      <div className="w-1/3 max-w-[240px] border-r border-slate-200 bg-white p-4">
        <h2 className="text-xl font-bold mb-6 text-slate-900 border-b border-slate-200 pb-2">Control Panel</h2>
        <ul className="space-y-2">
          <li className="flex items-center gap-3 p-3 bg-cyan-50 text-cyan-700 rounded-lg font-medium cursor-pointer">
            <Monitor size={18} /> Display & Appearance
          </li>
          <li className="flex items-center gap-3 p-3 hover:bg-slate-50 text-slate-600 rounded-lg font-medium cursor-pointer transition-colors">
            <Volume2 size={18} /> Audio Settings
          </li>
          <li className="flex items-center gap-3 p-3 hover:bg-slate-50 text-slate-600 rounded-lg font-medium cursor-pointer transition-colors">
            <Shield size={18} /> Privacy & Security
          </li>
          <li className="flex items-center gap-3 p-3 hover:bg-slate-50 text-slate-600 rounded-lg font-medium cursor-pointer transition-colors">
            <Settings size={18} /> System
          </li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8 overflow-y-auto bg-slate-50">
        <h1 className="text-3xl font-bold mb-8 text-slate-900">Display & Appearance</h1>

        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm mb-6">
          <h3 className="text-lg font-bold mb-4 text-slate-800">System Theme</h3>
          <p className="text-slate-500 mb-6 text-sm">Select the visual appearance of the core operating environment.</p>
          
          <div className="flex gap-6">
            <div 
              onClick={() => setTheme('default')}
              className={`flex-1 rounded-xl p-4 border-2 cursor-pointer transition-all ${
                theme === 'default' ? 'border-cyan-500 bg-cyan-50' : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="w-full aspect-video rounded-lg mb-3 bg-gradient-to-br from-indigo-900 to-cyan-900 shadow-inner flex items-center justify-center relative overflow-hidden">
                {/* Mock wallpaper preview */}
                <div className="w-full h-full opacity-50 bg-[url('https://www.transparenttextures.com/patterns/connected.png')]"></div>
                <div className="absolute top-2 left-2 w-8 h-6 bg-white/20 rounded shadow-md border border-white/30"></div>
                <div className="absolute bottom-0 w-full h-4 bg-white/10 border-t border-white/20"></div>
              </div>
              <h4 className="font-bold text-center text-slate-700">Neural Connect (Default)</h4>
            </div>

            <div 
              onClick={() => setTheme('matrix')}
              className={`flex-1 rounded-xl p-4 border-2 cursor-pointer transition-all ${
                theme === 'matrix' ? 'border-green-500 bg-green-50' : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="w-full aspect-video rounded-lg mb-3 bg-black shadow-inner flex items-center justify-center relative overflow-hidden">
                <div className="text-green-500 font-mono text-[8px] leading-tight flex flex-col items-center justify-center tracking-widest opacity-80 whitespace-pre">
                  {'10 01 10\n01 11 00\n10 00 11'}
                </div>
                <div className="absolute top-2 left-2 w-8 h-6 bg-white/20 rounded shadow-md border border-white/30"></div>
                <div className="absolute bottom-0 w-full h-4 bg-white/10 border-t border-white/20"></div>
              </div>
              <h4 className="font-bold text-center text-slate-700">Digital Rain</h4>
            </div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-bold mb-4 text-slate-800">Animation Scaling</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="font-medium text-slate-700">Window Transitions</span>
              <select className="bg-slate-100 border border-slate-300 text-slate-700 rounded px-3 py-1 outline-none focus:border-cyan-500 cursor-pointer">
                <option>0.5x (Fast)</option>
                <option selected>1x (Normal)</option>
                <option>1.5x (Smooth)</option>
              </select>
            </div>
            <div className="flex justify-between items-center pt-4 border-t border-slate-100">
              <span className="font-medium text-slate-700">Reduce Motion</span>
              <input type="checkbox" className="w-4 h-4 accent-cyan-600 cursor-pointer" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
