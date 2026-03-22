'use client';

import React, { useState } from 'react';
import { Image as ImageIcon, X, ChevronLeft, ChevronRight, Grid as GridIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const IMAGES = [
  '/media/1.jpeg',
  '/media/2.jpeg',
  '/media/3.jpeg',
  '/media/4.jpeg',
  '/media/5.jpeg',
  '/media/6.jpeg',
];

export const GalleryApp = () => {
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImageIndex !== null) {
      setSelectedImageIndex((prev) => (prev! + 1) % IMAGES.length);
    }
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImageIndex !== null) {
      setSelectedImageIndex((prev) => (prev! - 1 + IMAGES.length) % IMAGES.length);
    }
  };

  return (
    <div className="flex flex-col h-full w-full bg-slate-900 text-white overflow-hidden font-sans border-2 border-slate-700/50 relative">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 to-slate-900 z-0 pointer-events-none"></div>

      {/* Top Header */}
      <div className="relative z-10 w-full flex justify-between items-center px-6 py-4 border-b border-white/5 bg-slate-950/50 shrink-0 backdrop-blur-md">
        <span className="flex items-center gap-2 font-bold tracking-widest text-sm uppercase text-gray-300">
          <GridIcon size={16} className="text-yellow-400" /> Photo Records
        </span>
        <span className="text-gray-500 font-mono text-xs font-bold">
          {IMAGES.length} CAPTURES
        </span>
      </div>

      {/* Bento / Masonry Gallery Grid */}
      <div className="relative z-0 flex-1 overflow-y-auto p-6 custom-scrollbar">
        <div className="columns-1 sm:columns-2 md:columns-3 gap-4 space-y-4">
          {IMAGES.map((src, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.02, zIndex: 10 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedImageIndex(idx)}
              className="break-inside-avoid relative rounded-xl overflow-hidden cursor-pointer shadow-[0_4px_20px_rgba(0,0,0,0.5)] group border border-white/10 bg-black"
            >
              <img 
                src={src} 
                alt={`Record ${idx + 1}`} 
                className="w-full h-auto transition-transform duration-500 group-hover:scale-105 block" 
              />
              {/* Subtle gradient overlay to make icons pop */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-start p-4">
                 <span className="text-white font-mono text-[10px] tracking-widest font-bold">
                    IMG_{idx + 1}.JPEG
                 </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox View */}
      <AnimatePresence>
        {selectedImageIndex !== null && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            animate={{ opacity: 1, backdropFilter: 'blur(20px)' }}
            exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            className="absolute inset-0 z-50 bg-black/90 flex flex-col items-center justify-center"
            onClick={() => setSelectedImageIndex(null)}
          >
            {/* Top Bar inside Lightbox */}
            <div className="absolute top-0 left-0 w-full p-6 flex justify-between items-center z-50 bg-gradient-to-b from-black/80 to-transparent">
              <span className="text-yellow-400 font-mono text-sm tracking-widest bg-black/50 px-3 py-1 rounded-full border border-yellow-500/30">
                IMG_{selectedImageIndex + 1}.JPEG
              </span>
              <button 
                onClick={(e) => { e.stopPropagation(); setSelectedImageIndex(null); }}
                className="p-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {/* Main Image */}
            <div className="w-full h-full max-h-full flex items-center justify-center p-8 relative">
              <motion.img 
                key={selectedImageIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                src={IMAGES[selectedImageIndex]} 
                alt={`Record ${selectedImageIndex + 1}`} 
                className="max-w-full max-h-full object-contain rounded-md shadow-2xl"
              />
            </div>

            {/* Navigation Buttons */}
            <button 
              onClick={handlePrev}
              className="absolute left-6 top-1/2 -translate-y-1/2 p-3 bg-black/50 hover:bg-white/10 border border-white/10 rounded-full text-white transition-all transform hover:scale-110"
            >
              <ChevronLeft size={32} />
            </button>
            
            <button 
              onClick={handleNext}
              className="absolute right-6 top-1/2 -translate-y-1/2 p-3 bg-black/50 hover:bg-white/10 border border-white/10 rounded-full text-white transition-all transform hover:scale-110"
            >
              <ChevronRight size={32} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
