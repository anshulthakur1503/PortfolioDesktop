'use client';

import React, { useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePlatformStore, type AppId } from '@/store/usePlatformStore';
import { X, Minus, Square, Minimize2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface WindowProps {
  id: AppId;
  children: React.ReactNode;
}

export const Window: React.FC<WindowProps> = ({ id, children }) => {
  const windowRef = useRef<HTMLDivElement>(null);
  
  const { windows, closeApp, minimizeApp, maximizeApp, focusApp, updateWindowPosition } = usePlatformStore();
  const win = windows.find((w) => w.id === id);

  useEffect(() => {
    if (win?.isOpen && !win.isMinimized) {
      focusApp(id);
    }
  }, [win?.isOpen, win?.isMinimized, id, focusApp]);

  if (!win || !win.isOpen) return null;

  return (
    <AnimatePresence>
      {!win.isMinimized && (
        <motion.div
          ref={windowRef}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{
            opacity: 1,
            scale: 1,
            x: win.isMaximized ? 0 : win.x,
            y: win.isMaximized ? 0 : win.y,
            width: win.isMaximized ? '100vw' : win.width,
            height: win.isMaximized ? 'calc(100vh - 48px)' : win.height, // 48px for taskbar
          }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          onPointerDown={() => focusApp(id)}
          drag={!win.isMaximized}
          dragMomentum={false}
          dragElastic={0}
          onDragEnd={(_, info) => {
            if (!win.isMaximized) {
              const rect = windowRef.current?.getBoundingClientRect();
              if (rect) {
                updateWindowPosition(id, rect.x, rect.y);
              }
            }
          }}
          className={cn(
            'pointer-events-auto absolute flex flex-col rounded-xl border border-window-border bg-window-bg backdrop-blur-xl shadow-2xl overflow-hidden',
            win.isMaximized ? 'rounded-none border-none' : ''
          )}
          style={{ zIndex: win.zIndex }}
        >
          {/* Window Header */}
          <div
            className="flex items-center justify-between px-4 py-2 bg-window-header border-b border-window-border cursor-grab active:cursor-grabbing select-none"
          >
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-white tracking-wide">
                {win.title}
              </span>
            </div>
            <div className="flex items-center space-x-3 text-gray-400">
              <button
                onPointerDown={(e) => e.stopPropagation()}
                onClick={() => minimizeApp(id)}
                className="hover:text-white transition-colors"
                title="Minimize"
              >
                <Minus size={16} />
              </button>
              <button
                onPointerDown={(e) => e.stopPropagation()}
                onClick={() => maximizeApp(id)}
                className="hover:text-white transition-colors"
                title={win.isMaximized ? "Restore" : "Maximize"}
              >
                {win.isMaximized ? <Minimize2 size={16} /> : <Square size={14} />}
              </button>
              <button
                onPointerDown={(e) => e.stopPropagation()}
                onClick={() => closeApp(id)}
                className="hover:text-red-400 transition-colors"
                title="Close"
              >
                <X size={16} />
              </button>
            </div>
          </div>

          {/* Window Body/Content */}
          <div className="flex-1 overflow-auto bg-black/20 relative">
            {children}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
