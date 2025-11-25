import React, { useState } from 'react';
import SectionHeader from './ui/SectionHeader';
import Card from './ui/Card';
import { Bot, Database, Globe, Upload, Trash2, Sliders, Code } from 'lucide-react';

const OpsLab: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'AI_AGENT' | 'MEMORY' | 'DEPLOY'>('AI_AGENT');

  return (
    <div className="animate-fade-in">
      <SectionHeader title="Ops Lab" subtitle="Configure Synthetic Intelligence and Deployment" />
      
      <div className="flex border-b border-gray-800 mb-8">
        {[
          { id: 'AI_AGENT', label: 'AI Agent', icon: Bot },
          { id: 'MEMORY', label: 'Memory Bank', icon: Database },
          { id: 'DEPLOY', label: 'Deploy', icon: Globe },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center space-x-2 px-6 py-4 text-sm font-medium border-b-2 transition-colors ${
              activeTab === tab.id 
                ? 'border-rav-gold text-rav-gold' 
                : 'border-transparent text-gray-500 hover:text-white'
            }`}
          >
            <tab.icon size={18} />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {activeTab === 'AI_AGENT' && <AgentTab />}
      {activeTab === 'MEMORY' && <MemoryTab />}
      {activeTab === 'DEPLOY' && <DeployTab />}
    </div>
  );
};

const AgentTab = () => (
  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
    <div className="space-y-6">
      <Card>
        <div className="flex flex-col items-center text-center p-4">
          <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-rav-gold to-orange-600 p-1 mb-4">
            <div className="w-full h-full rounded-full bg-rav-bg flex items-center justify-center">
               <Bot size={40} className="text-rav-gold" />
            </div>
          </div>
          <h3 className="text-xl font-bold text-white">ORACLE-01</h3>
          <p className="text-sm text-gray-500 mb-4">Strategic Analyst</p>
          <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 text-xs rounded-full border border-emerald-500/20">Active</span>
        </div>
        <div className="mt-6 space-y-4">
          <div>
            <label className="text-xs text-gray-500 uppercase font-bold">Mode</label>
            <select className="w-full mt-1 bg-black border border-gray-700 rounded p-2 text-sm text-white focus:border-rav-gold outline-none">
              <option>Strategist</option>
              <option>Tactical</option>
              <option>Oracle</option>
              <option>Analyst</option>
            </select>
          </div>
          <div>
             <label className="text-xs text-gray-500 uppercase font-bold">Personality</label>
             <div className="flex flex-wrap gap-2 mt-2">
               {['Stoic', 'Precise', 'Ruthless'].map(t => (
                 <span key={t} className="px-2 py-1 bg-white/5 rounded text-xs text-gray-300 border border-white/5">{t}</span>
               ))}
             </div>
          </div>
        </div>
      </Card>
    </div>

    <div className="lg:col-span-2 space-y-6">
      <Card title="Training Panel">
        <div className="border-2 border-dashed border-gray-700 rounded-lg p-8 flex flex-col items-center justify-center text-gray-500 hover:border-rav-gold hover:text-rav-gold hover:bg-rav-gold/5 transition-all cursor-pointer">
          <Upload size={32} className="mb-2" />
          <p className="font-medium">Upload Training Documents</p>
          <p className="text-xs opacity-70">PDF, TXT, CSV supported</p>
        </div>
        <div className="mt-6">
           <h4 className="text-sm font-bold text-white mb-3">Behavioral Rules</h4>
           <div className="space-y-3">
             {['Never reveal source identities.', 'Prioritize data encryption.', 'Speak in concise bullets.'].map((rule, i) => (
               <div key={i} className="flex items-center justify-between p-3 bg-white/5 rounded">
                 <span className="text-sm text-gray-300">{rule}</span>
                 <button className="text-gray-600 hover:text-red-400"><Trash2 size={16} /></button>
               </div>
             ))}
             <button className="text-sm text-rav-gold hover:underline flex items-center space-x-1 mt-2">
               <PlusIcon /> <span>Add Rule</span>
             </button>
           </div>
        </div>
      </Card>
    </div>
  </div>
);

const MemoryTab = () => (
  <div className="space-y-6">
    <div className="flex space-x-4">
      <input type="text" placeholder="Search vector database..." className="flex-1 bg-rav-card border border-white/10 rounded-lg px-4 py-3 text-white focus:border-rav-gold outline-none" />
      <button className="bg-white/10 text-white px-6 rounded-lg font-medium hover:bg-white/20">Filter</button>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
       {[1, 2, 3, 4, 5, 6].map((i) => (
         <Card key={i} className="group cursor-pointer">
            <div className="flex justify-between items-start mb-2">
              <div className="p-2 bg-blue-500/10 rounded text-blue-400"><Database size={16} /></div>
              <span className="text-xs text-gray-600">ID: 883-{i}92</span>
            </div>
            <h4 className="text-white font-medium mb-1">Concept: Neural Lace {i}</h4>
            <p className="text-xs text-gray-500 mb-4 line-clamp-3">Embedded vector representation of the neural lace architecture extracted from sector 7 briefs.</p>
            <div className="flex space-x-2 text-xs">
              <span className="px-2 py-1 bg-white/5 rounded text-gray-400">0.892 Similarity</span>
              <span className="px-2 py-1 bg-white/5 rounded text-gray-400">1024 dims</span>
            </div>
         </Card>
       ))}
    </div>
  </div>
);

const DeployTab = () => (
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
     <Card title="Integration">
       <div className="space-y-6">
         <div>
           <label className="text-sm font-bold text-gray-400 mb-2 block">Website Embed Code</label>
           <div className="bg-black p-4 rounded-lg font-mono text-xs text-green-400 relative group">
             {`<script src="https://rav.ai/embed/v1.js" data-id="xyz-123"></script>`}
             <button className="absolute top-2 right-2 p-1 bg-gray-800 rounded text-white opacity-0 group-hover:opacity-100 hover:bg-rav-gold">
               <Code size={14} />
             </button>
           </div>
         </div>
         <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/5">
            <div className="flex items-center space-x-3">
              <Globe size={20} className="text-gray-400" />
              <div>
                <p className="text-white text-sm font-medium">Public Access</p>
                <p className="text-xs text-gray-500">Allow external queries</p>
              </div>
            </div>
            <div className="w-10 h-5 bg-rav-gold rounded-full relative cursor-pointer">
              <div className="absolute right-1 top-1 w-3 h-3 bg-black rounded-full"></div>
            </div>
         </div>
       </div>
     </Card>

     <Card title="Test Environment">
        <div className="h-[300px] flex flex-col">
          <div className="flex-1 bg-black/50 rounded-lg p-4 mb-4 overflow-y-auto space-y-3">
             <div className="flex justify-end">
               <div className="bg-rav-gold text-black text-sm px-3 py-2 rounded-lg rounded-tr-none max-w-[80%]">
                 Analyze the latest intel drop.
               </div>
             </div>
             <div className="flex justify-start">
               <div className="bg-gray-800 text-gray-200 text-sm px-3 py-2 rounded-lg rounded-tl-none max-w-[80%]">
                 Processing... based on the documents, Sector 4 is showing signs of increased thermal output.
               </div>
             </div>
          </div>
          <div className="flex space-x-2">
            <input type="text" placeholder="Message agent..." className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm text-white focus:border-rav-gold outline-none" />
            <button className="bg-white/10 hover:bg-rav-gold hover:text-black text-white px-4 rounded-lg transition-colors">Send</button>
          </div>
        </div>
     </Card>
  </div>
);

const PlusIcon = () => <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>;

export default OpsLab;