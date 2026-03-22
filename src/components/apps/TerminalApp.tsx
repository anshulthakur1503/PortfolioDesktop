'use client';

import React, { useState, useRef, useEffect } from 'react';
import { usePlatformStore } from '@/store/usePlatformStore';
import { Terminal } from 'lucide-react';

interface CommandOutput {
  id: number;
  text: string | React.ReactNode;
  isInput?: boolean;
}

export const TerminalApp = () => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<CommandOutput[]>([
    { id: 0, text: 'ANSHUL_OS Terminal v2.0.4' },
    { id: 1, text: 'Type "help" to see available commands.' },
  ]);
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  
  const { openApp } = usePlatformStore();

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const cmd = input.trim().toLowerCase();
    const newHistory = [...history, { id: Date.now(), text: `anshul@lpu-os:~$ ${input}`, isInput: true }];
    
    let response: React.ReactNode = '';

    switch (cmd) {
      case 'help':
        response = (
          <div className="text-gray-300">
            Available commands:<br />
            <span className="text-cyan-400">help</span> - Show this message<br />
            <span className="text-cyan-400">clear</span> - Clear terminal<br />
            <span className="text-cyan-400">whoami</span> - Display current user<br />
            <span className="text-cyan-400">open projects</span> - Open the Projects Explorer<br />
            <span className="text-cyan-400">open about</span> - Open About Me<br />
            <span className="text-cyan-400">open contact</span> - Open Contact App<br />
            <span className="text-cyan-400">open monitor</span> - System metrics<br />
            <span className="text-cyan-400">open playground</span> - AI Sandbox<br />
            <span className="text-cyan-400">open settings</span> - Control Panel<br />
            <span className="text-cyan-400">open gallery</span> - View Image Records<br />
            <span className="text-cyan-400">deploy agent</span> - Execute Maritime Intelligence protocol
          </div>
        );
        break;
      case 'clear':
        setHistory([]);
        setInput('');
        return;
      case 'whoami':
        response = 'guest_user_initialized';
        break;
      case 'open projects':
        response = 'Opening Projects Explorer...';
        openApp('projects', 'Projects');
        break;
      case 'open about':
        response = 'Opening About Me...';
        openApp('about', 'About Me');
        break;
      case 'open contact':
        response = 'Opening Contact App...';
        openApp('contact', 'Contact');
        break;
      case 'open monitor':
        response = 'Accessing root metrics...';
        openApp('monitor', 'Sys Monitor');
        break;
      case 'open playground':
        response = 'Booting AI Sandbox environment...';
        openApp('playground', 'AI Sandbox');
        break;
      case 'open settings':
        response = 'Accessing master control panel...';
        openApp('settings', 'Settings');
        break;
      case 'open editor':
        response = 'Loading integrated IDE...';
        openApp('editor', 'Code Viewer');
        break;
      case 'open player':
        response = 'Loading audio interface...';
        openApp('player', 'Media');
        break;
      case 'open gallery':
        response = 'Retrieving image records...';
        openApp('gallery', 'Photos');
        break;
      case 'deploy agent':
        response = (
          <div className="text-green-400">
            [OK] Initializing Maritime Risk Assessment Environment...<br />
            [OK] Loading Hugging Face models into VRAM...<br />
            [!] LangChain Agent activated. Opening Deployments Explorer for analytics viewer.
          </div>
        );
        setTimeout(() => openApp('projects', 'Projects'), 1500);
        break;
      default:
        response = <span className="text-red-400">Command not found: {cmd}</span>;
    }

    setHistory([...newHistory, { id: Date.now() + 1, text: response }]);
    setInput('');
  };

  return (
    <div 
      className="bg-black/80 h-full w-full p-4 font-mono text-sm overflow-y-auto cursor-text"
      onClick={() => inputRef.current?.focus()}
    >
      {history.map((line) => (
        <div 
          key={line.id} 
          className={line.isInput ? "text-gray-100" : "text-gray-400 mb-2"}
        >
          {line.text}
        </div>
      ))}
      <form onSubmit={handleCommand} className="flex items-center text-gray-100">
        <span className="text-green-500 mr-2 flex-shrink-0 font-bold">anshul@lpu-os:~$</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="bg-transparent border-none outline-none flex-1 font-mono"
          autoFocus
          spellCheck={false}
          autoComplete="off"
        />
      </form>
      <div ref={bottomRef} />
    </div>
  );
};
