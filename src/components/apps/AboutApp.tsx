'use client';

import React from 'react';
import { Sparkles, Brain, Code2, Shield, Activity, MapPin, Medal } from 'lucide-react';
import { motion } from 'framer-motion';

export const AboutApp = () => {
  return (
    <div className="bg-black/80 h-full w-full overflow-y-auto text-gray-200 p-8 custom-scrollbar">
      {/* Header Profile Section */}
      <div className="flex flex-col md:flex-row gap-8 items-start mb-12 relative z-10">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="w-48 md:w-56 rounded-2xl overflow-hidden border-2 border-cyan-500/50 shadow-[0_0_30px_rgba(6,182,212,0.4)] relative shrink-0 group"
        >
          <div className="absolute inset-0 bg-cyan-400/10 opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="bg-slate-900 w-full h-full relative overflow-hidden flex items-center justify-center">
            <img src="/media/1.jpeg" alt="Anshul Thakur" className="w-full h-auto object-contain block" />
          </div>
        </motion.div>

        <div className="flex-[2]">
          <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-2 tracking-tight">
            Anshul Thakur <Sparkles className="text-yellow-400 w-6 h-6" />
          </h1>
          <h2 className="text-xl text-cyan-400 mb-2 font-mono">AI & Python Developer</h2>
          <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold tracking-widest uppercase font-mono">
             <span className="bg-purple-900/50 text-purple-300 px-2 py-1 border border-purple-500/30 rounded">2nd Gen Army Aspirant</span>
             <span className="bg-emerald-900/50 text-emerald-300 px-2 py-1 border border-emerald-500/30 rounded">Endurance Athlete</span>
             <span className="bg-blue-900/50 text-blue-300 px-2 py-1 border border-blue-500/30 rounded flex items-center gap-1"><MapPin size={12}/> Punjab, India</span>
          </div>
          <div className="text-gray-300 leading-relaxed bg-white/5 p-4 md:p-5 rounded-lg border border-white/10 shadow-inner text-sm space-y-4">
            <p>
              I am a 3rd-year Computer Science & Engineering student at Lovely Professional University, specializing in Artificial Intelligence and Machine Learning. My technical philosophy centers on building intelligent systems at scale—moving beyond experimental notebooks to architect and deploy production-ready, GPU-accelerated autonomous agents and automated campus solutions.
            </p>
            <p>
              I specialize in the entire Machine Learning pipeline, extending from robust Exploratory Data Analysis (EDA) and feature engineering all the way to deploying complex, multi-stage ML backend systems. 
            </p>
            <p>
              With a foundation rooted deeply in a defense background as the son of an Indian Army officer, my approach to engineering is inherently "Mission-First." I combine rigorous technical logic with the tactical discipline and strategic communication skills developed through my tenure as a Senior Cadet in the National Cadet Corps (NCC) and my ongoing marathon distance training. I firmly believe that the grit required to push through the final miles of a race translates directly into the cognitive endurance needed for high-level system debugging.
            </p>
          </div>
        </div>
      </div>

      <hr className="border-gray-800 mb-8" />

      {/* Skills Grid */}
      <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
         Technical Command
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="bg-purple-900/10 border border-purple-500/20 p-5 rounded-xl hover:bg-purple-900/20 transition-colors"
        >
          <Brain className="text-purple-400 mb-4 w-8 h-8" />
          <h3 className="text-lg font-bold text-white mb-2">AI / ML Frameworks</h3>
          <p className="text-sm text-gray-400 mb-3 leading-relaxed">
            Hugging Face, LangChain, Scikit-learn, TensorFlow/Keras (LSTM). Specialized in RAG architectures and autonomous GPU-accelerated agents.
          </p>
        </motion.div>

        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="bg-cyan-900/10 border border-cyan-500/20 p-5 rounded-xl hover:bg-cyan-900/20 transition-colors"
        >
          <Code2 className="text-cyan-400 mb-4 w-8 h-8" />
          <h3 className="text-lg font-bold text-white mb-2">Backend & Systems</h3>
          <p className="text-sm text-gray-400 mb-3 leading-relaxed">
            Python, FastAPI, Django, Flask, C/C++, Java. Infrastructure configured safely with Docker, Linux, PostgreSQL, and n8n pipelines.
          </p>
        </motion.div>

        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="bg-emerald-900/10 border border-emerald-500/20 p-5 rounded-xl hover:bg-emerald-900/20 transition-colors"
        >
          <Activity className="text-emerald-400 mb-4 w-8 h-8" />
          <h3 className="text-lg font-bold text-white mb-2">Strategic Execution</h3>
          <p className="text-sm text-gray-400 mb-3 leading-relaxed">
            Problem-solving, Leadership, Discipline, Adaptability. Blending athletic endurance with systematic "Mission-First" software development.
          </p>
        </motion.div>
      </div>

      {/* Timeline Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div>
          <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Shield className="text-cyan-400" /> Defense & NCC Journey
          </h3>
          
          <div className="relative border-l border-gray-700 ml-3 pl-6 space-y-8">
            <div className="relative">
              <span className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-cyan-500 border-4 border-black" />
              <h4 className="text-white font-bold text-lg">Army Attachment Camp</h4>
              <span className="text-cyan-400 text-sm font-mono block mb-2">Senior NCC Cadet</span>
              <p className="text-gray-400 text-sm leading-relaxed">
                Gained firsthand exposure to military discipline, tactical operations, and unit administration. As the son of an Indian Army officer, this experience deeply informs my "Mission-First" approach to software engineering and team leadership.
              </p>
            </div>

            <div className="relative">
              <span className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-slate-500 border-4 border-black" />
              <h4 className="text-white font-bold text-lg">NCC 'C' Certificate</h4>
              <span className="text-slate-400 text-sm font-mono block mb-2">3rd Year Cadet</span>
              <p className="text-gray-400 text-sm leading-relaxed">
                Successfully completed the highest level of rigorous certification, establishing a foundation of commanding respect and collaborating securely under pressure.
              </p>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Medal className="text-orange-400" /> Endurance Athletics
          </h3>
          
          <div className="relative border-l border-gray-700 ml-3 pl-6 space-y-8">
            <div className="relative">
              <span className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-orange-500 border-4 border-black" />
              <h4 className="text-white font-bold text-lg">Chandigarh Marathon</h4>
              <span className="text-orange-400 text-sm font-mono block mb-2">March 2026</span>
              <p className="text-gray-400 text-sm leading-relaxed mb-2">
                Finished with a heavy focus on consistent pacing and stamina. I firmly believe physical grit translates directly into cognitive endurance. 
              </p>
              <div className="inline-block bg-white/5 border border-white/10 rounded px-2 py-1 font-mono text-cyan-300 text-xs font-bold">
                5K Personal Best: 24:11
              </div>
            </div>

            <div className="relative">
              <span className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-slate-500 border-4 border-black" />
              <h4 className="text-white font-bold text-lg">Jalandhar Marathon</h4>
              <span className="text-slate-400 text-sm font-mono block mb-2">Distance Training</span>
              <p className="text-gray-400 text-sm leading-relaxed">
                Participated as part of my functional strength protocol. Every race is a lesson in persistent problem-solving—pacing myself through the "debugging" phases of a race to reach the finish line.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
