'use client';

import React, { useEffect, useState } from 'react';
import { usePlatformStore } from '@/store/usePlatformStore';
import { Desktop } from '@/components/os/Desktop';
import { Taskbar } from '@/components/os/Taskbar';
import { Window } from '@/components/os/Window';
import { ProjectsApp } from '@/components/apps/ProjectsApp';
import { AboutApp } from '@/components/apps/AboutApp';
import { TerminalApp } from '@/components/apps/TerminalApp';
import { ContactApp } from '@/components/apps/ContactApp';
import { ResumeApp } from '@/components/apps/ResumeApp';
import { TaskManagerApp } from '@/components/apps/TaskManagerApp';
import { PlaygroundApp } from '@/components/apps/PlaygroundApp';
import { SettingsApp } from '@/components/apps/SettingsApp';
import { EditorApp } from '@/components/apps/EditorApp';
import { MediaPlayerApp } from '@/components/apps/MediaPlayerApp';
import { GalleryApp } from '@/components/apps/GalleryApp';
import { Wallpaper } from '@/components/os/Wallpaper';
import { WidgetPanel } from '@/components/os/WidgetPanel';
import { motion, AnimatePresence } from 'framer-motion';

export default function Home() {
  const { windows, booting, finishBoot } = usePlatformStore();
  const [showBootScreen, setShowBootScreen] = useState(true);

  useEffect(() => {
    // Simulate boot sequence
    const timer = setTimeout(() => {
      setShowBootScreen(false);
      finishBoot();
    }, 2500);
    return () => clearTimeout(timer);
  }, [finishBoot]);

  return (
    <main className="relative w-full h-full overflow-hidden text-white select-none">
      <AnimatePresence>
        {showBootScreen && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 z-[100] bg-black flex flex-col items-center justify-center font-mono"
          >
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="text-cyan-400 text-6xl mb-4 tracking-tighter"
            >
              ANSHUL_OS
            </motion.div>
            <div className="text-gray-500 text-sm animate-pulse">Initializing system...</div>
            <div className="w-64 h-1 bg-gray-800 mt-8 rounded overflow-hidden">
              <motion.div 
                className="h-full bg-cyan-500"
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 2, ease: "easeInOut" }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!booting && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >
          {/* Live Interactive Wallpaper */}
          <Wallpaper />

          {/* Main Desktop Area */}
          <Desktop />

          {/* Window Space */}
          {windows.map((w) => (
            <Window key={w.id} id={w.id}>
              {w.id === 'projects' && <ProjectsApp />}
              {w.id === 'about' && <AboutApp />}
              {w.id === 'terminal' && <TerminalApp />}
              {w.id === 'contact' && <ContactApp />}
              {w.id === 'resume' && <ResumeApp />}
              {w.id === 'monitor' && <TaskManagerApp />}
              {w.id === 'playground' && <PlaygroundApp />}
              {w.id === 'settings' && <SettingsApp />}
              {w.id === 'editor' && <EditorApp />}
              {w.id === 'player' && <MediaPlayerApp />}
              {w.id === 'gallery' && <GalleryApp />}
            </Window>
          ))}

          {/* Persistent Taskbar */}
          <Taskbar />

          {/* Slide-out Control Center */}
          <WidgetPanel />
        </motion.div>
      )}
    </main>
  );
}
