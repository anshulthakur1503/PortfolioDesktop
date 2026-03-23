'use client';

import React from 'react';
import { Download, Printer, Search, Plus, Minus, ZoomIn } from 'lucide-react';

export const ResumeApp = () => {
  const resumeUrl = "/cv/Anshul%20Thakur_resume%20(1).pdf";

  return (
    <div className="flex flex-col h-full w-full bg-[#f3f4f6]">
      {/* PDF Viewer Toolbar */}
      <div className="flex items-center justify-between px-4 py-2 bg-[#f9fafb] border-b border-gray-200 shrink-0 shadow-sm text-gray-700">
        <div className="flex items-center gap-4">
          <div className="flex bg-white border border-gray-300 rounded shadow-sm overflow-hidden">
            <button className="px-3 py-1.5 hover:bg-gray-100 border-r border-gray-300 transition-colors">
              <Search size={14} className="text-gray-600" />
            </button>
            <input 
              type="text" 
              placeholder="Find in document" 
              className="px-2 py-1 text-sm outline-none w-32 md:w-48 placeholder-gray-400"
              disabled
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden md:flex items-center bg-white border border-gray-300 rounded shadow-sm overflow-hidden mr-2">
            <button className="px-3 py-1.5 hover:bg-gray-100 border-r border-gray-300 transition-colors">
              <Minus size={14} className="text-gray-600" />
            </button>
            <div className="px-4 py-1.5 text-xs font-medium border-r border-gray-300 bg-gray-50 flex items-center justify-center min-w-[60px]">
              100%
            </div>
            <button className="px-3 py-1.5 hover:bg-gray-100 transition-colors">
              <Plus size={14} className="text-gray-600" />
            </button>
          </div>
          
          <button className="p-2 hover:bg-gray-200 rounded transition-colors" title="Fit to width">
             <ZoomIn size={16} className="text-gray-600" />
          </button>
          
          <div className="w-px h-6 bg-gray-300 mx-1"></div>
          
          <a href={resumeUrl} download="Anshul_Thakur_resume.pdf" className="p-2 hover:bg-gray-200 rounded transition-colors" title="Download PDF">
            <Download size={16} className="text-gray-600" />
          </a>
          <button className="p-2 hover:bg-gray-200 rounded transition-colors" title="Print">
            <Printer size={16} className="text-gray-600" />
          </button>
        </div>
      </div>

      {/* Actual PDF Viewer Core */}
      <div className="flex-1 bg-gray-200/80 relative overflow-hidden">
        <iframe 
          src={resumeUrl} 
          className="w-full h-full border-none"
          title="Anshul Thakur Resume"
        />
      </div>
    </div>
  );
};
