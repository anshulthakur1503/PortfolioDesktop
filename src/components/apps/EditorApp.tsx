'use client';

import React, { useState } from 'react';
import { FileCode2, ChevronRight, ChevronDown, Folder, File, Code, TerminalSquare } from 'lucide-react';
import { motion } from 'framer-motion';

export const EditorApp = () => {
  const [activeFile, setActiveFile] = useState('maritime_agent.py');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const codeSnippets: Record<string, string> = {
    'maritime_agent.py': `import os
import torch
from fastapi import FastAPI
from langchain.agents import initialize_agent, AgentType
from transformers import pipeline
from config import POSTGRES_URL

app = FastAPI(title="Maritime Risk Assessment Agent")

# Initialize GPU-accelerated sentiment/threat extraction
device = 0 if torch.cuda.is_available() else -1
threat_analyzer = pipeline(
    "text-classification", 
    model="distilbert-base-uncased-finetuned-sst-2-english", 
    device=device
)

class MaritimeIntelligenceEnv:
    def __init__(self):
        self.db = DatabaseManager(POSTGRES_URL)
        
    async def process_threat_stream(self, text_payload: str):
        # Neural classification
        risk_score = threat_analyzer(text_payload)[0]
        
        if risk_score['score'] > 0.85 and risk_score['label'] == 'NEGATIVE':
            # Critical threat threshold met
            await self._trigger_protocol_alpha(text_payload)
            return {"status": "CRITICAL_THREAT_LOGGED"}
            
        return {"status": "NOMINAL"}
        
    async def _trigger_protocol_alpha(self, payload: str):
        print(f"[!] HIGH RISK DETECTED: routing to structured PostgreSQL storage...")
        # LangChain agent parsing logic here...
        pass

@app.post("/api/v1/analyze")
async def analyze_stream(payload: dict):
    agent = MaritimeIntelligenceEnv()
    return await agent.process_threat_stream(payload['text'])
`,
    'db_pipeline.py': `import psycopg2
import json

class DatabaseManager:
    """
    Handles structured intelligence storage for the Maritime Agent
    """
    def __init__(self, connection_string: str):
        self.conn = psycopg2.connect(connection_string)
        self.cursor = self.conn.cursor()
        self._initialize_schema()
        
    def _initialize_schema(self):
        query = """
        CREATE TABLE IF NOT EXISTS maritime_threats (
            id SERIAL PRIMARY KEY,
            timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            threat_level FLOAT NOT NULL,
            vector_embedding JSONB,
            raw_intel TEXT
        );
        """
        self.cursor.execute(query)
        self.conn.commit()
        
    def insert_intelligence(self, threat_level: float, embedding: list, text: str):
        query = """
        INSERT INTO maritime_threats (threat_level, vector_embedding, raw_intel)
        VALUES (%s, %s, %s);
        """
        self.cursor.execute(query, (threat_level, json.dumps(embedding), text))
        self.conn.commit()
        print("[DB] Intelligence successfully committed to storage.")
`,
  };

  return (
    <div className="flex h-full w-full bg-[#1e1e1e] text-[#d4d4d4] font-mono text-sm overflow-hidden selection:bg-[#264f78]">
      {/* Activity Bar (Far Left) */}
      <div className="w-12 bg-[#333333] flex flex-col items-center py-4 border-r border-[#2d2d2d] gap-6 z-10 shrink-0">
        <FileCode2 size={24} className="text-white opacity-80 cursor-pointer" />
        <TerminalSquare size={24} className="text-white opacity-40 hover:opacity-100 cursor-pointer" />
      </div>

      {/* Explorer Sidebar */}
      {sidebarOpen && (
        <div className="w-56 bg-[#252526] border-r border-[#3c3c3c] flex flex-col shrink-0">
          <div className="text-[11px] uppercase tracking-widest p-4 text-[#cccccc] font-bold">Explorer</div>
          
          <div className="pl-2 pr-4 user-select-none">
            <div className="flex items-center gap-1 cursor-pointer hover:bg-[#2a2d2e] py-1">
              <ChevronDown size={14} className="opacity-80" />
              <Folder size={14} className="text-blue-400 opacity-80" />
              <span className="font-bold flex-1 truncate text-white text-xs">MARITIME_AGENT_API</span>
            </div>
            
            <div className="ml-4 space-y-[2px] text-xs">
              <div 
                onClick={() => setActiveFile('maritime_agent.py')}
                className={`flex items-center gap-2 cursor-pointer py-1 pl-4 rounded-sm transition-colors ${
                  activeFile === 'maritime_agent.py' ? 'bg-[#37373d] text-white' : 'hover:bg-[#2a2d2e] text-[#cccccc]'
                }`}
              >
                <Code size={14} className="text-yellow-400 opacity-80" />
                <span className="truncate">maritime_agent.py</span>
              </div>
              
              <div 
                onClick={() => setActiveFile('db_pipeline.py')}
                className={`flex items-center gap-2 cursor-pointer py-1 pl-4 rounded-sm transition-colors ${
                  activeFile === 'db_pipeline.py' ? 'bg-[#37373d] text-white' : 'hover:bg-[#2a2d2e] text-[#cccccc]'
                }`}
              >
                <Code size={14} className="text-yellow-400 opacity-80" />
                <span className="truncate">db_pipeline.py</span>
              </div>

              <div className="flex items-center gap-2 cursor-not-allowed py-1 pl-4 text-[#808080] opacity-50">
                <File size={14} className="text-gray-400 opacity-80" />
                <span className="truncate">Dockerfile.gpu</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Editor Content */}
      <div className="flex-1 flex flex-col bg-[#1e1e1e] min-w-0">
        {/* Tabs */}
        <div className="flex bg-[#2d2d2d] overflow-x-auto custom-scrollbar shrink-0">
          <div className={`px-4 py-2 flex items-center gap-2 border-r border-[#1e1e1e] bg-[#1e1e1e] border-t-2 border-t-[#007acc] text-white cursor-pointer`}>
            <Code size={14} className="text-yellow-400" />
            <span className="italic">{activeFile}</span>
          </div>
        </div>
        
        {/* Breadcrumb */}
        <div className="text-[12px] text-[#808080] flex items-center gap-1 px-4 py-1 border-b border-[#2d2d2d] shrink-0">
          <span>MARITIME_AGENT_API</span>
          <ChevronRight size={14} />
          <span>{activeFile}</span>
        </div>

        {/* Code Area */}
        <div className="flex-1 overflow-auto p-4 leading-6 text-[#d4d4d4]">
          <pre className="font-mono text-[13px] tab-size-4">
            <code 
              dangerouslySetInnerHTML={{ 
                __html: codeSnippets[activeFile]
                  .replace(/def |class |for |if |import |from |return |async |await /g, '<span class="text-[#c586c0]">$&</span>') // keywords (purple)
                  .replace(/__init__|process_threat_stream|analyze_stream|_trigger_protocol_alpha|_initialize_schema|insert_intelligence/g, '<span class="text-[#dcdcaa]">$&</span>') // functions (yellow)
                  .replace(/MaritimeIntelligenceEnv|FastAPI|DatabaseManager/g, '<span class="text-[#4ec9b0]">$&</span>') // classes (teal)
                  .replace(/".*?"|'.*?'/g, '<span class="text-[#ce9178]">$&</span>') // strings (orange)
                  .replace(/#.*/g, '<span class="text-[#6A9955]">$&</span>') // comments (green)
              }} 
            />
          </pre>
        </div>

        <div className="h-6 bg-[#007acc] text-white flex items-center px-4 justify-between text-[11px] shrink-0 cursor-default uppercase font-bold tracking-widest">
          <div className="flex gap-4 items-center">
            <span>main*</span>
            <span>Python 3.10.12 64-bit</span>
          </div>
          <div className="flex gap-4 items-center">
            <span>Ln 14, Col 23</span>
            <span>UTF-8</span>
          </div>
        </div>
      </div>
    </div>
  );
};
