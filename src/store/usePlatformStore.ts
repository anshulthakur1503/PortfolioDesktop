import { create } from 'zustand';
import React from 'react';

export type AppId = 'projects' | 'about' | 'terminal' | 'contact' | 'resume' | 'monitor' | 'playground' | 'settings' | 'editor' | 'player' | 'gallery';

export interface AppWindow {
  id: AppId;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  x: number;
  y: number;
  width: number;
  height: number;
}

interface PlatformState {
  windows: AppWindow[];
  focusedWindow: AppId | null;
  booting: boolean;
  widgetPanelOpen: boolean;
  theme: 'default' | 'matrix';
  openApp: (id: AppId, title: string) => void;
  closeApp: (id: AppId) => void;
  minimizeApp: (id: AppId) => void;
  maximizeApp: (id: AppId) => void;
  focusApp: (id: AppId) => void;
  updateWindowPosition: (id: AppId, x: number, y: number) => void;
  finishBoot: () => void;
  toggleWidgetPanel: () => void;
  setTheme: (theme: 'default' | 'matrix') => void;
}

const INITIAL_WINDOWS = [] as AppWindow[];
let maxZIndex = 10;

export const usePlatformStore = create<PlatformState>((set, get) => ({
  windows: INITIAL_WINDOWS,
  focusedWindow: null,
  booting: true,
  widgetPanelOpen: false,
  theme: 'default',

  finishBoot: () => set({ booting: false }),
  toggleWidgetPanel: () => set((state) => ({ widgetPanelOpen: !state.widgetPanelOpen })),
  setTheme: (theme) => set({ theme }),

  openApp: (id, title) => {
    maxZIndex += 1;
    const { windows } = get();
    const existing = windows.find((w) => w.id === id);

    if (existing) {
      // If closed, open it
      if (!existing.isOpen) {
        set({
          windows: windows.map((w) =>
            w.id === id ? { ...w, isOpen: true, isMinimized: false, zIndex: maxZIndex } : w
          ),
          focusedWindow: id,
        });
      } else if (existing.isMinimized) {
        // If minimized, restore it
        set({
          windows: windows.map((w) =>
            w.id === id ? { ...w, isMinimized: false, zIndex: maxZIndex } : w
          ),
          focusedWindow: id,
        });
      } else {
        // Just focus it
        set({
          windows: windows.map((w) =>
            w.id === id ? { ...w, zIndex: maxZIndex } : w
          ),
          focusedWindow: id,
        });
      }
      return;
    }

    // New app window
    const baseWidth = 800;
    const baseHeight = 600;
    
    // Slight offset for newly opened windows
    const offset = (windows.length % 5) * 30;

    const newWindow: AppWindow = {
      id,
      title,
      isOpen: true,
      isMinimized: false,
      isMaximized: false,
      zIndex: maxZIndex,
      x: 100 + offset,
      y: 100 + offset,
      width: baseWidth,
      height: baseHeight,
    };

    set({ windows: [...windows, newWindow], focusedWindow: id });
  },

  closeApp: (id) =>
    set((state) => ({
      windows: state.windows.map((w) => (w.id === id ? { ...w, isOpen: false } : w)),
      focusedWindow: state.focusedWindow === id ? null : state.focusedWindow,
    })),

  minimizeApp: (id) =>
    set((state) => ({
      windows: state.windows.map((w) => (w.id === id ? { ...w, isMinimized: true } : w)),
      focusedWindow: state.focusedWindow === id ? null : state.focusedWindow,
    })),

  maximizeApp: (id) =>
    set((state) => ({
      windows: state.windows.map((w) =>
        w.id === id ? { ...w, isMaximized: !w.isMaximized } : w
      ),
    })),

  focusApp: (id) => {
    maxZIndex += 1;
    set((state) => {
      // If trying to focus a minimized app, unminimize it
      const existing = state.windows.find(w => w.id === id);
      const isMinimized = existing?.isMinimized;
      
      return {
        windows: state.windows.map((w) =>
          w.id === id ? { ...w, zIndex: maxZIndex, isMinimized: isMinimized ? false : w.isMinimized } : w
        ),
        focusedWindow: id,
      };
    });
  },

  updateWindowPosition: (id, x, y) =>
    set((state) => ({
      windows: state.windows.map((w) => (w.id === id ? { ...w, x, y } : w)),
    })),
}));
