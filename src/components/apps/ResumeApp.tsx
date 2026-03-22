'use client';

import React from 'react';
import { Download, Printer, BrainCircuit } from 'lucide-react';

export const ResumeApp = () => {
  return (
    <div className="flex flex-col h-full w-full bg-[#111] text-gray-200 font-serif overflow-y-auto">
      {/* Resume Top Header - PDF Viewer Style */}
      <div className="sticky top-0 z-10 bg-black/80 backdrop-blur-md border-b border-white/10 p-3 flex justify-between items-center px-6">
        <div className="flex items-center gap-2">
          <span className="bg-red-500 text-white text-[10px] font-bold px-1 py-0.5 rounded shadow-sm tracking-wider uppercase">PDF</span>
          <span className="text-sm tracking-widest font-mono font-medium text-gray-300">Anshul_Thakur_Executive_Resume.pdf</span>
        </div>
        <div className="flex items-center gap-4 text-gray-400">
          <button className="hover:text-cyan-400 transition-colors tooltip flex items-center gap-2 border border-white/10 px-3 py-1 rounded bg-white/5" aria-label="Download">
            <Download size={16} /> <span className="text-xs font-mono font-bold tracking-wider">SAVE PDF</span>
          </button>
        </div>
      </div>

      {/* Main Resume Content - Styled like a printed document */}
      <div className="flex-1 bg-gradient-to-b from-[#111] to-[#050505] p-8 flex justify-center">
        <div className="bg-[#fcfcfc] text-black max-w-[850px] w-full p-12 shadow-[0_0_50px_rgba(0,0,0,0.5)] rounded-sm min-h-[1056px] relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-[0.03] pointer-events-none flex items-center justify-center">
            <BrainCircuit size={600} />
          </div>

          <header className="border-b-4 border-slate-800 pb-6 mb-8 relative z-10">
            <h1 className="text-5xl font-black mb-2 tracking-tighter uppercase font-sans text-slate-900">Anshul Thakur</h1>
            <h2 className="text-lg text-slate-600 font-bold uppercase tracking-[0.1em] font-sans">AI & Python Developer | Endurance Athlete</h2>
            <div className="flex gap-4 mt-4 text-sm font-sans font-medium text-slate-700">
              <span>anshulthakur1535@gmail.com</span>
              <span>•</span>
              <span>Punjab, India</span>
              <span>•</span>
              <span>github.com/anshul</span>
            </div>
          </header>

          <main className="grid grid-cols-1 md:grid-cols-3 gap-12 font-sans relative z-10">
            {/* Sidebar Column */}
            <div className="col-span-1 space-y-8 md:border-r-2 border-slate-200 md:pr-8">
              <section>
                <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest border-b-2 border-slate-800 pb-2 mb-4">Executive Summary</h3>
                <p className="text-xs text-slate-700 leading-relaxed font-medium">
                  Building intelligent systems at scale. Moving beyond experimental notebooks to deploy production-ready, GPU-accelerated agents. Combining a rigorous "Mission-First" defense background with strategic athletic endurance.
                </p>
              </section>

              <section>
                <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest border-b-2 border-slate-800 pb-2 mb-4">Core Stack</h3>
                <ul className="text-xs leading-relaxed space-y-2 font-bold text-slate-700">
                  <li>Hugging Face & LangChain</li>
                  <li>TensorFlow / Keras (LSTM)</li>
                  <li>FastAPI, Django, Flask</li>
                  <li>Docker & Linux</li>
                  <li>PostgreSQL</li>
                  <li>n8n Automation</li>
                </ul>
              </section>

              <section>
                <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest border-b-2 border-slate-800 pb-2 mb-4">Languages</h3>
                <ul className="text-xs leading-relaxed space-y-3 font-medium text-slate-800">
                  <li>
                    <div className="font-bold flex justify-between"><span>Python</span></div>
                    <div className="w-full bg-slate-200 h-1 mt-1 rounded-full"><div className="bg-slate-800 w-[95%] h-full rounded-full"></div></div>
                  </li>
                  <li>
                    <div className="font-bold flex justify-between"><span>C / C++</span></div>
                    <div className="w-full bg-slate-200 h-1 mt-1 rounded-full"><div className="bg-slate-800 w-[80%] h-full rounded-full"></div></div>
                  </li>
                  <li>
                    <div className="font-bold flex justify-between"><span>Java & JS</span></div>
                    <div className="w-full bg-slate-200 h-1 mt-1 rounded-full"><div className="bg-slate-800 w-[70%] h-full rounded-full"></div></div>
                  </li>
                </ul>
              </section>
              
              <section>
                <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest border-b-2 border-slate-800 pb-2 mb-4">Education</h3>
                <div className="text-xs text-slate-800 space-y-4">
                  <div>
                    <p className="font-bold text-slate-900 text-[13px] mb-1 leading-tight">B.Tech CSE (AI & ML)</p>
                    <p className="font-medium text-slate-600">Lovely Professional Univ.</p>
                    <p className="italic text-slate-500">Aug '23 - Present</p>
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 text-[13px] mb-1">Defense Schooling</p>
                    <p className="font-medium text-slate-600">Army Public School</p>
                    <p className="italic text-slate-500">Udhampur & Sukna</p>
                  </div>
                </div>
              </section>
            </div>

            {/* Main Column */}
            <div className="col-span-1 md:col-span-2 space-y-8">
              <section>
                <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest border-b-2 border-slate-800 pb-2 mb-6">Engineering Log: Featured Projects</h3>
                
                <div className="mb-6">
                  <div className="flex justify-between items-baseline mb-1">
                    <h4 className="text-base font-black text-slate-900">Maritime Intelligence Agent</h4>
                    <span className="text-xs font-bold text-slate-500 font-mono">Feb '26 – Mar '26</span>
                  </div>
                  <h5 className="text-[11px] font-bold text-purple-700 uppercase tracking-widest mb-2">GPU-Accelerated Risk Assessment</h5>
                  <ul className="text-[13px] leading-relaxed space-y-1.5 list-disc pl-4 text-slate-800 font-medium">
                    <li>Developed a Dockerized autonomous agent capable of high-speed web scraping and real-time risk assessment.</li>
                    <li>Utilized <span className="font-bold text-slate-900">LangChain</span> and <span className="font-bold text-slate-900">Hugging Face</span> to transform unstructured global maritime threat data into actionable intelligence.</li>
                    <li>Architected full data pipeline pushing processed intelligence into PostgreSQL via FastAPI endpoints.</li>
                  </ul>
                </div>

                <div className="mb-6">
                  <div className="flex justify-between items-baseline mb-1">
                    <h4 className="text-base font-black text-slate-900">Smart Campus Management System</h4>
                    <span className="text-xs font-bold text-slate-500 font-mono">Jan '26 – Feb '26</span>
                  </div>
                  <h5 className="text-[11px] font-bold text-cyan-700 uppercase tracking-widest mb-2">RAG-Based AI Integration</h5>
                  <ul className="text-[13px] leading-relaxed space-y-1.5 list-disc pl-4 text-slate-800 font-medium">
                    <li>Architected a full-stack automation platform streamlining university campus resources.</li>
                    <li>Integrated OpenAI APIs within a <span className="font-bold text-slate-900">Django</span> layer serving a React frontend, creating conversational AI for administrative interaction.</li>
                  </ul>
                </div>

                <div>
                  <div className="flex justify-between items-baseline mb-1">
                    <h4 className="text-base font-black text-slate-900">Human Activity Trend Predictor</h4>
                    <span className="text-xs font-bold text-slate-500 font-mono">Jun '25 – Jul '25</span>
                  </div>
                  <h5 className="text-[11px] font-bold text-emerald-700 uppercase tracking-widest mb-2">Capstone Deep Learning</h5>
                  <ul className="text-[13px] leading-relaxed space-y-1.5 list-disc pl-4 text-slate-800 font-medium">
                    <li>Engineered a dual-stage ML architecture dedicated to anomaly detection over sequential sensor telemetry.</li>
                    <li>Implemented sequence modeling utilizing <span className="font-bold text-slate-900">LSTM / Keras</span> networks to identify subtle behavioral deviations relevant to security operations.</li>
                  </ul>
                </div>
              </section>
              
              <section>
                <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest border-b-2 border-slate-800 pb-2 mb-6">Certifications & Competencies</h3>
                <div className="grid grid-cols-2 gap-4 text-[13px] text-slate-800 font-medium">
                  <ul className="space-y-2 list-disc pl-4">
                    <li><strong className="text-slate-900">Master Generative AI:</strong> Udemy ('25)</li>
                    <li><strong className="text-slate-900">Real World ML & AI:</strong> Fifth Force</li>
                    <li><strong className="text-slate-900">Computer Networks:</strong> Coursera ('24)</li>
                  </ul>
                  <ul className="space-y-2 list-disc pl-4">
                    <li>NCC 'C' Certificate holding Cadet</li>
                    <li>Army Attachment Camp completion</li>
                    <li>Marathon Finisher (24:11 5K PB)</li>
                  </ul>
                </div>
              </section>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};
