'use client';

import React, { useState } from 'react';
import { Sparkles, MessageSquare, Image as ImageIcon, Send, Upload, ScanLine } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Message {
  role: 'user' | 'system';
  content: string;
}

export const PlaygroundApp = () => {
  const [mode, setMode] = useState<'llm' | 'telemetry'>('llm');

  // LLM State
  const [messages, setMessages] = useState<Message[]>([
    { role: 'system', content: 'Smart Campus Assistant RAG [v1.0] initialized. Awaiting queries...' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [visionImage, setVisionImage] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<string | null>(null);

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setMessages([...messages, { role: 'user', content: input }]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      let reply = "I'm sorry, I cannot process that right now.";
      const lowerInput = input.toLowerCase();
      if (lowerInput.includes('campus') || lowerInput.includes('university')) {
        reply = "Campus RAG Integration: Pulling from the university management database. No impending alerts detected.";
      } else if (lowerInput.includes('maritime') || lowerInput.includes('agent')) {
        reply = "Maritime Agent Mode: Identifying real-time threats. LangChain pipeline confirms safe passage.";
      } else {
        reply = "Processed via Django REST layer. OpenAI API fallback triggered: Everything looks stable.";
      }
      setMessages((prev) => [
        ...prev,
        { role: 'system', content: reply }
      ]);
      setIsTyping(false);
    }, 1500);
  };

  const handleUploadClick = () => {
    // Mocking an image upload process
    setIsScanning(true);
    setVisionImage('https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop');
    setScanResult(null);

    setTimeout(() => {
      setIsScanning(false);
      setScanResult('Anomaly Detected: "High Temperature Spike" (Confidence: 98.2%)\nLocation: Server Rack 3, Zone B\nRecommendation: Initiate cooling protocol.');
    }, 2500);
  };

  return (
    <div className="flex h-full w-full bg-slate-50 text-slate-800">
      {/* Sidebar Mode Selector */}
      <div className="w-16 md:w-48 bg-slate-900 border-r border-slate-800 flex flex-col items-center md:items-start p-2 md:p-4 text-white">
        <h2 className="hidden md:block font-bold text-lg mb-6 tracking-wide text-cyan-400">Playground</h2>
        
        <button 
          onClick={() => setMode('llm')}
          className={`flex items-center gap-3 w-full p-3 rounded-lg transition-colors mb-2 ${
            mode === 'llm' ? 'bg-indigo-900/40 border border-indigo-500/30 text-indigo-400' : 'hover:bg-slate-800 text-gray-400'
          }`}
        >
          <MessageSquare size={20} /> <span className="hidden md:inline font-medium text-sm">Campus RAG</span>
        </button>

        <button 
          onClick={() => setMode('telemetry')}
          className={`flex items-center gap-3 w-full p-3 rounded-lg transition-colors ${
            mode === 'telemetry' ? 'bg-purple-900/40 border border-purple-500/30 text-purple-400' : 'hover:bg-slate-800 text-gray-400'
          }`}
        >
          <ImageIcon size={20} /> <span className="hidden md:inline font-medium text-sm">Telemetry Scanner</span>
        </button>
      </div>

      {/* Main Sandbox Area */}
      <div className="flex-1 flex flex-col relative overflow-hidden bg-white">
        {mode === 'llm' ? (
          <>
            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6">
              {messages.map((msg, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`p-4 rounded-xl max-w-[80%] ${
                    msg.role === 'user' 
                      ? 'bg-cyan-600 text-white rounded-br-none' 
                      : 'bg-slate-100 border border-slate-200 text-slate-700 rounded-tl-none font-mono text-sm shadow-sm'
                  }`}>
                    {msg.role === 'system' && <Sparkles className="inline text-indigo-500 mr-2 mb-1" size={16} />}
                    {msg.content}
                  </div>
                </motion.div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="p-4 bg-slate-100 border border-slate-200 text-slate-500 rounded-xl rounded-tl-none flex gap-2">
                    <span className="w-2 h-2 rounded-full bg-slate-400 animate-bounce" />
                    <span className="w-2 h-2 rounded-full bg-slate-400 animate-bounce delay-100" />
                    <span className="w-2 h-2 rounded-full bg-slate-400 animate-bounce delay-200" />
                  </div>
                </div>
              )}
            </div>

            {/* Input Form */}
            <div className="p-4 bg-slate-50 border-t border-slate-200">
              <form onSubmit={handleSendChat} className="flex gap-2">
                <input 
                  autoFocus
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Enter prompt for the simulated model..."
                  className="flex-1 bg-white border border-slate-300 rounded-full px-6 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-shadow text-sm"
                />
                <button 
                  type="submit"
                  disabled={!input.trim() || isTyping}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-full p-3 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send size={20} />
                </button>
              </form>
            </div>
          </>
        ) : (
          /* Telemetry Area */
          <div className="flex-1 p-8 flex flex-col items-center justify-center bg-slate-50 relative overflow-y-auto">
            <div className="text-center mb-8 max-w-lg">
              <h3 className="text-2xl font-bold text-slate-800 mb-2">Telemetry Anomaly Detection</h3>
              <p className="text-slate-500 text-sm">Test the dual-stage machine learning architecture. Click upload to feed sensor data into the anomaly detection network.</p>
            </div>

            <div className={`w-full max-w-2xl aspect-video rounded-xl bg-slate-200 border-2 border-dashed flex flex-col items-center justify-center relative overflow-hidden transition-colors ${visionImage ? 'border-purple-400/50' : 'border-slate-300'}`}>
              
              {!visionImage ? (
                <button 
                  onClick={handleUploadClick}
                  className="flex flex-col items-center gap-3 text-slate-500 hover:text-purple-600 transition-colors"
                >
                  <Upload size={48} />
                  <span className="font-medium">Upload Sensory Data (CSV / JSON)</span>
                </button>
              ) : (
                <div className="w-full h-full relative">
                  {/* Mock Uploaded visual data mapping */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={visionImage} alt="Telemetry Data Plot" className="w-full h-full object-cover opacity-60" />
                  
                  {isScanning && (
                    <motion.div 
                      className="absolute inset-0 bg-purple-500/20 z-10"
                      initial={{ top: '0%' }}
                      animate={{ top: '100%' }}
                      transition={{ duration: 1.5, repeat: Infinity, repeatType: "reverse" }}
                    >
                      <div className="h-1 bg-purple-400 shadow-[0_0_20px_purple] w-full" />
                    </motion.div>
                  )}

                  <AnimatePresence>
                    {scanResult && (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-black/80 text-purple-200 p-4 rounded-lg border border-purple-500/50 backdrop-blur-md font-mono text-sm whitespace-pre-line shadow-2xl z-20 min-w-[300px]"
                      >
                        <ScanLine className="inline mr-2 text-purple-400 mb-1" size={18} />
                        {scanResult}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {visionImage && !isScanning && (
              <button 
                onClick={() => setVisionImage(null)}
                className="mt-6 text-sm text-slate-500 hover:text-slate-800 underline"
              >
                Reset Canvas
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
