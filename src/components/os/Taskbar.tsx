'use client';

import React, { useEffect, useState } from 'react';
import { usePlatformStore, type AppId } from '@/store/usePlatformStore';
import { Terminal, FolderGit2, User, FileText, Mail, BrainCircuit } from 'lucide-react';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';

const APP_ICONS: Record<AppId, React.ReactNode> = {
  projects: <FolderGit2 size={18} />,
  playground: <Terminal size={18} className="text-purple-400" />,
  editor: <FileText size={18} className="text-blue-400" />,
  monitor: <Mail size={18} className="text-emerald-400" />,
  player: <User size={18} className="text-pink-400" />,
  gallery: <FolderGit2 size={18} className="text-yellow-400" />,
  about: <User size={18} />,
  terminal: <Terminal size={18} />,
  resume: <FileText size={18} />,
  contact: <Mail size={18} />,
  settings: <FolderGit2 size={18} className="text-gray-400" />,
};

export const Taskbar = () => {
  const { windows, focusedWindow, focusApp, minimizeApp, toggleWidgetPanel } = usePlatformStore();
  const [time, setTime] = useState<Date>(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const openWindows = windows.filter((w) => w.isOpen);

  const handleAppClick = (id: AppId) => {
    const win = windows.find((w) => w.id === id);
    if (!win) return;
    
    if (win.id === focusedWindow && !win.isMinimized) {
      minimizeApp(id);
    } else {
      focusApp(id);
    }
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 h-12 bg-gray-900/80 backdrop-blur-md border-t border-white/10 flex items-center px-4 justify-between z-50">
      <div className="flex items-center space-x-2">
        {/* Start Button */}
        <button className="flex items-center justify-center p-2 rounded-lg hover:bg-white/10 transition-colors mr-2">
          <BrainCircuit className="text-cyan-400" />
        </button>

        {/* Pinned / Open Apps */}
        {openWindows.map((win) => {
          const isFocused = focusedWindow === win.id && !win.isMinimized;
          return (
            <button
              key={win.id}
              onClick={() => handleAppClick(win.id)}
              className={cn(
                'flex items-center space-x-2 px-3 py-1.5 rounded-md transition-all duration-200 border cursor-pointer relative',
                isFocused
                  ? 'bg-white/10 border-white/20 text-white'
                  : 'bg-transparent border-transparent hover:bg-white/5 text-gray-400 hover:text-gray-200'
              )}
            >
              <span className={isFocused ? 'text-accent' : ''}>
                {APP_ICONS[win.id]}
              </span>
              <span className="text-sm font-medium w-max max-w-[120px] truncate">
                {win.title}
              </span>
              {/* Indicator dot */}
              <div 
                className={cn(
                  'w-1 h-1 rounded-full absolute bottom-1 left-1/2 transform -translate-x-1/2', 
                  isFocused ? 'bg-cyan-400' : 'bg-gray-500'
                )}
              />
            </button>
          );
        })}
      </div>

      {/* System Tray */}
      <div 
        onClick={toggleWidgetPanel}
        className="flex items-center space-x-4 text-gray-300 text-xs font-medium pr-2 cursor-pointer hover:bg-white/10 p-2 rounded-lg transition-colors"
      >
        <div className="flex flex-col items-end leading-none space-y-1">
          <span>{format(time, 'h:mm a')}</span>
          <span className="text-gray-500">{format(time, 'MMM d, yyyy')}</span>
        </div>
      </div>
    </div>
  );
};
