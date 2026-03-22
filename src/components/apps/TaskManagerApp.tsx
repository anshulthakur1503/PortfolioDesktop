'use client';

import React, { useEffect, useState } from 'react';
import { Activity, Cpu, Database, HardDrive, Server } from 'lucide-react';
import { motion } from 'framer-motion';

const generateData = () => Array.from({ length: 40 }, () => Math.floor(Math.random() * 80) + 10);

export const TaskManagerApp = () => {
  const [cpuData, setCpuData] = useState<number[]>(generateData());
  const [gpuData, setGpuData] = useState<number[]>(generateData());

  useEffect(() => {
    const interval = setInterval(() => {
      setCpuData((prev) => [...prev.slice(1), Math.floor(Math.random() * 50) + 30]);
      setGpuData((prev) => [...prev.slice(1), Math.floor(Math.random() * 90) + 10]);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col h-full bg-slate-950 text-gray-300 font-mono p-4 overflow-y-auto">
      <div className="flex items-center gap-3 mb-6 border-b border-gray-800 pb-4">
        <Activity className="text-cyan-400" size={24} />
        <h2 className="text-xl font-bold text-white tracking-widest uppercase">System Monitor V2.4</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* CPU Panel */}
        <div className="bg-slate-900 border border-slate-700/50 p-4 rounded-lg">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-2">
              <Cpu className="text-purple-400" size={18} />
              <h3 className="text-sm font-bold">Tensor Cores (CPU)</h3>
            </div>
            <span className="text-xs text-purple-400 font-bold">{cpuData[cpuData.length - 1]}% Load</span>
          </div>
          <div className="h-32 flex items-end gap-1">
            {cpuData.map((val, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${val}%` }}
                className="w-full bg-purple-500/50 rounded-t-sm"
                transition={{ type: 'tween', duration: 0.2 }}
              />
            ))}
          </div>
        </div>

        {/* GPU Panel */}
        <div className="bg-slate-900 border border-slate-700/50 p-4 rounded-lg">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-2">
              <Server className="text-cyan-400" size={18} />
              <h3 className="text-sm font-bold">Neural Engine (GPU)</h3>
            </div>
            <span className="text-xs text-cyan-400 font-bold">{gpuData[gpuData.length - 1]}% Load</span>
          </div>
          <div className="h-32 flex items-end gap-1">
            {gpuData.map((val, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${val}%` }}
                className="w-full bg-cyan-500/50 rounded-t-sm"
                transition={{ type: 'tween', duration: 0.2 }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Process List */}
      <div className="bg-slate-900 border border-slate-700/50 p-4 rounded-lg flex-1">
        <h3 className="text-sm font-bold mb-4 flex items-center gap-2">
          <HardDrive size={16} className="text-emerald-400" /> Active Processes
        </h3>
        <table className="w-full text-xs text-left">
          <thead className="text-gray-500 border-b border-gray-800">
            <tr>
              <th className="pb-2">PID</th>
              <th className="pb-2">Process Name</th>
              <th className="pb-2">Memory</th>
              <th className="pb-2 text-right">CPU</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800/50">
            {[
              { pid: 1402, name: 'maritime_agent.py', mem: '14.2 GB', cpu: '89.4%' },
              { pid: 849, name: 'node_modules/next/dist', mem: '1.2 GB', cpu: '4.2%' },
              { pid: 211, name: 'n8n_worker_routine', mem: '840 MB', cpu: '1.1%' },
              { pid: 3044, name: 'docker-daemon', mem: '4.1 GB', cpu: '2.4%' },
              { pid: 48, name: 'django_campus_api', mem: '2.1 GB', cpu: '15.6%' },
            ].map((proc) => (
              <tr key={proc.pid} className="hover:bg-slate-800/50 transition-colors">
                <td className="py-2 text-gray-500">{proc.pid}</td>
                <td className="py-2 text-cyan-200">{proc.name}</td>
                <td className="py-2">{proc.mem}</td>
                <td className="py-2 text-right text-red-300">{proc.cpu}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
