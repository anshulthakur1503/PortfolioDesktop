'use client';

import React, { useState } from 'react';
import { Network, Activity, Shield, ExternalLink, Github, Code2, Database } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const PROJECTS = [
  {
    id: 'maritime-agent',
    title: 'Maritime Intelligence Agent',
    subtitle: 'Autonomous Risk Assessment System (Feb - Mar 2026)',
    icon: <Shield className="text-purple-400" size={24} />,
    description: 'An autonomous, GPU-accelerated agent that automates the extraction and analysis of global maritime threat data for real-time security intelligence. It leverages LangChain and Hugging Face to transform unstructured scraped data into actionable intelligence.',
    tech: ['Python', 'Docker', 'Hugging Face', 'LangChain', 'PostgreSQL', 'FastAPI'],
    type: 'Autonomous Agents',
    image: 'bg-gradient-to-br from-purple-900/40 to-indigo-900/40',
    link: 'https://github.com/anshulthakur1503/Maritime_Intel_agent'
  },
  {
    id: 'campus-ai',
    title: 'Smart Campus AI',
    subtitle: 'RAG-Enabled Management System (Jan - Feb 2026)',
    icon: <Database className="text-cyan-400" size={24} />,
    description: 'A full-stack automation platform architected to streamline university campus resource management. Integrated the OpenAI API with a Django layer to provide a conversational, intelligent RAG-based interface for complex administrative queries.',
    tech: ['Python', 'Django', 'React', 'OpenAI API', 'PostgreSQL', 'REST'],
    type: 'Web / LLM Integration',
    image: 'bg-gradient-to-br from-cyan-900/40 to-blue-900/40',
    link: 'https://github.com/anshulthakur1503/campus_ai'
  },
  {
    id: 'human-trend',
    title: 'Activity Trend Predictor',
    subtitle: 'LSTM Sensor Telemetry Capstone (Jun - Jul 2025)',
    icon: <Activity className="text-emerald-400" size={24} />,
    description: 'A dual-stage machine learning architecture designed to analyze sequential sensor telemetry for behavioral forecasting. Specialized via Long Short-Term Memory (LSTM) networks to detect subtle anomaly patterns applicable in security environments.',
    tech: ['Python', 'Scikit-learn', 'TensorFlow/Keras', 'NumPy', 'Flask'],
    type: 'Deep Learning',
    image: 'bg-gradient-to-br from-emerald-900/40 to-teal-900/40',
    link: 'https://github.com/anshulthakur1503/human-activity-predictor'
  }
];

export const ProjectsApp = () => {
  const [activeProject, setActiveProject] = useState<string | null>(null);

  const selectedProj = PROJECTS.find(p => p.id === activeProject);

  return (
    <div className="flex h-full w-full bg-[#0a0a0a]/90 text-gray-200">
      {/* Sidebar relative layout */}
      <div className="w-1/3 min-w-[200px] border-r border-white/10 p-4 overflow-y-auto">
        <h2 className="text-lg font-bold mb-4 text-white flex items-center gap-2">
          <Code2 size={20} /> Deployments
        </h2>
        <div className="space-y-2">
          {PROJECTS.map((project) => (
            <div
              key={project.id}
              onClick={() => setActiveProject(project.id)}
              className={`p-3 rounded-lg cursor-pointer transition-colors border ${
                activeProject === project.id
                  ? 'bg-white/10 border-white/20'
                  : 'border-transparent hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-black/30 rounded-md">
                  {project.icon}
                </div>
                <div>
                  <h3 className="font-medium text-sm text-white leading-tight">{project.title}</h3>
                  <p className="text-xs text-gray-400 mt-1">{project.type}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 relative overflow-hidden bg-black/40">
        <AnimatePresence mode="wait">
          {selectedProj ? (
            <motion.div
              key={selectedProj.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0 overflow-y-auto p-8"
            >
              <div className={`w-full h-48 rounded-2xl mb-6 ${selectedProj.image} border border-white/10 flex items-center justify-center relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/20" />
                <motion.div 
                  initial={{ scale: 0.9 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="z-10"
                >
                  {React.cloneElement(selectedProj.icon as React.ReactElement<any>, { size: 64, className: 'opacity-70' })}
                </motion.div>
              </div>

              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
                <div>
                  <h1 className="text-3xl font-bold text-white mb-2">{selectedProj.title}</h1>
                  <h2 className="text-md text-cyan-400 font-mono tracking-tight">{selectedProj.subtitle}</h2>
                </div>
                
                <div className="flex gap-2 shrink-0">
                  <a href={selectedProj.link} target="_blank" rel="noreferrer" className="p-2 bg-white/5 hover:bg-white/10 rounded-md transition-colors border border-white/10 flex items-center gap-2 text-sm text-gray-300 hover:text-white">
                    <Github size={16} /> Data / Source
                  </a>
                </div>
              </div>

              <div className="mb-8">
                <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-3">Mission Profile</h3>
                <p className="text-gray-300 leading-relaxed">
                  {selectedProj.description}
                </p>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-3">Tech Protocol</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedProj.tech.map((t) => (
                    <span key={t} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-gray-300 font-mono">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center justify-center h-full text-gray-500 flex-col gap-4 text-center p-8"
            >
              <Network size={48} className="opacity-20" />
              <p>Select a deployment target from the repository to view mission details.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
