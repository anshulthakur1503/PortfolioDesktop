'use client';

import React, { useState } from 'react';
import { usePlatformStore, type AppId } from '@/store/usePlatformStore';
import { Terminal, FolderGit2, User, FileText, Mail } from 'lucide-react';

interface DesktopIconProps {
  id: AppId;
  title: string;
  icon: React.ReactNode;
}

const DESKTOP_ICONS: DesktopIconProps[] = [
  { id: 'projects', title: 'Projects', icon: <FolderGit2 size={32} /> },
  { id: 'playground', title: 'AI Sandbox', icon: <Terminal size={32} className="text-purple-400" /> },
  { id: 'editor', title: 'Code Viewer', icon: <FileText size={32} className="text-blue-400" /> },
  { id: 'monitor', title: 'Sys Monitor', icon: <Mail size={32} className="text-emerald-400" /> },
  { id: 'player', title: 'Music', icon: <User size={32} className="text-pink-400" /> },
  { id: 'gallery', title: 'Photos', icon: <FolderGit2 size={32} className="text-yellow-400" /> },
  { id: 'about', title: 'About Me', icon: <User size={32} /> },
  { id: 'terminal', title: 'Terminal', icon: <Terminal size={32} /> },
  { id: 'resume', title: 'Resume.pdf', icon: <FileText size={32} /> },
  { id: 'contact', title: 'Contact', icon: <Mail size={32} /> },
  { id: 'settings', title: 'Settings', icon: <FolderGit2 size={32} className="text-gray-400" /> },
];

export const Desktop = () => {
  const { openApp } = usePlatformStore();
  const [selectedIcon, setSelectedIcon] = useState<AppId | null>(null);

  const handleSingleClick = (id: AppId) => {
    setSelectedIcon(id);
  };

  const handleDoubleClick = (id: AppId, title: string) => {
    setSelectedIcon(id);
    openApp(id, title);
  };

  return (
    <div 
      className="absolute inset-0 p-4 pt-8 flex flex-col flex-wrap gap-4 content-start z-0"
      onClick={() => setSelectedIcon(null)}
    >
      {DESKTOP_ICONS.map((app) => (
        <div
          key={app.id}
          className={`
            w-24 h-24 flex flex-col items-center justify-center gap-2 rounded-lg 
            cursor-pointer select-none transition-colors border border-transparent
            ${selectedIcon === app.id ? 'bg-white/20 border-white/30' : 'hover:bg-white/10'}
          `}
          onClick={(e) => {
            e.stopPropagation();
            handleSingleClick(app.id);
          }}
          onDoubleClick={(e) => {
            e.stopPropagation();
            handleDoubleClick(app.id, app.title);
          }}
        >
          <div className={`p-2 rounded-xl text-white`}>
            {app.icon}
          </div>
          <span className="text-xs text-white text-center font-medium drop-shadow-md">
            {app.title}
          </span>
        </div>
      ))}
    </div>
  );
};
