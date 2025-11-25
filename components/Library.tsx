import React, { useState } from 'react';
import SectionHeader from './ui/SectionHeader';
import Card from './ui/Card';
import { MOCK_DOCS, MOCK_RITUALS } from '../constants';
import { FileText, Music, Image as ImageIcon, File, Download, Play, Plus, Search, Filter } from 'lucide-react';

const Library: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'DOSSIER' | 'DOCUMENTS' | 'RITUALS'>('DOSSIER');

  return (
    <div className="animate-fade-in">
      <SectionHeader title="Library of Secrets" />
      
      {/* Tabs */}
      <div className="flex space-x-1 bg-white/5 p-1 rounded-lg w-fit mb-8">
        {[
          { id: 'DOSSIER', label: 'My Dossier' },
          { id: 'DOCUMENTS', label: 'Documents' },
          { id: 'RITUALS', label: 'Ritual Archive' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${
              activeTab === tab.id 
                ? 'bg-rav-card text-rav-gold shadow-lg' 
                : 'text-gray-400 hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="min-h-[500px]">
        {activeTab === 'DOSSIER' && <DossierTab />}
        {activeTab === 'DOCUMENTS' && <DocumentsTab />}
        {activeTab === 'RITUALS' && <RitualsTab />}
      </div>
    </div>
  );
};

const DossierTab = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    <Card title="Zodiac Profile" className="border-t-4 border-t-purple-500">
      <div className="flex items-center justify-between">
        <div>
          <h4 className="text-3xl font-bold text-white">SCORPIO</h4>
          <p className="text-purple-400 text-sm mt-1">Sun Sign</p>
        </div>
        <div className="text-5xl opacity-20">♏</div>
      </div>
      <div className="mt-4 space-y-2">
        <div className="flex justify-between text-sm"><span className="text-gray-500">Moon</span> <span className="text-gray-300">Gemini</span></div>
        <div className="flex justify-between text-sm"><span className="text-gray-500">Rising</span> <span className="text-gray-300">Capricorn</span></div>
      </div>
    </Card>

    <Card title="Numerology" className="border-t-4 border-t-blue-500">
      <div className="flex justify-around text-center">
        <div>
          <div className="text-4xl font-bold text-white mb-1">7</div>
          <div className="text-xs text-blue-400 uppercase tracking-wider">Life Path</div>
        </div>
        <div>
          <div className="text-4xl font-bold text-white mb-1">5</div>
          <div className="text-xs text-blue-400 uppercase tracking-wider">Expression</div>
        </div>
      </div>
    </Card>

    <Card title="Strengths Analysis">
      <div className="space-y-3">
        {['Strategic Planning', 'Pattern Recognition', 'Stealth Operations'].map((skill, i) => (
           <div key={i}>
             <div className="flex justify-between text-xs mb-1">
               <span className="text-gray-400">{skill}</span>
               <span className="text-rav-gold">{90 - (i * 10)}%</span>
             </div>
             <div className="w-full bg-gray-800 h-1 rounded-full">
               <div className="bg-rav-gold h-1 rounded-full" style={{ width: `${90 - (i * 10)}%` }}></div>
             </div>
           </div>
        ))}
      </div>
    </Card>

    <Card title="Pattern Cycles" className="lg:col-span-3">
       <div className="h-48 flex items-end space-x-2 px-2">
         {[40, 60, 30, 80, 55, 90, 70, 45, 60, 75, 50, 80].map((h, i) => (
           <div key={i} className="flex-1 bg-gray-800 hover:bg-rav-gold transition-colors rounded-t-sm relative group">
             <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
               {h}%
             </div>
             <div style={{ height: `${h}%` }} className="w-full bg-white/10 group-hover:bg-rav-gold"></div>
           </div>
         ))}
       </div>
    </Card>
  </div>
);

const DocumentsTab = () => (
  <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
    <div className="lg:col-span-1 space-y-2">
      <button className="w-full bg-rav-gold text-rav-bg font-bold py-3 rounded-lg flex items-center justify-center space-x-2 hover:bg-white transition-colors">
        <Plus size={18} />
        <span>Upload File</span>
      </button>
      <div className="pt-6 space-y-1">
        <p className="px-4 text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Filters</p>
        {['All Files', 'PDF Documents', 'Field Notes', 'Audio Logs', 'Images'].map((filter, i) => (
          <button key={i} className={`w-full text-left px-4 py-2 rounded text-sm ${i === 0 ? 'bg-white/5 text-white' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}>
            {filter}
          </button>
        ))}
      </div>
    </div>

    <div className="lg:col-span-3">
       <div className="bg-rav-card rounded-xl border border-white/5 overflow-hidden">
         <div className="p-4 border-b border-white/5 flex items-center space-x-4">
           <Search className="text-gray-500" size={20} />
           <input type="text" placeholder="Search documents..." className="bg-transparent border-none focus:outline-none text-white w-full placeholder-gray-600" />
           <Filter className="text-gray-500 cursor-pointer hover:text-white" size={20} />
         </div>
         <div className="divide-y divide-white/5">
           {MOCK_DOCS.map((doc) => (
             <div key={doc.id} className="p-4 flex items-center justify-between hover:bg-white/5 transition-colors cursor-pointer group">
               <div className="flex items-center space-x-4">
                 <div className="p-3 bg-gray-800 rounded text-gray-400 group-hover:text-rav-gold group-hover:bg-rav-gold/10 transition-colors">
                   {doc.type === 'PDF' && <FileText size={20} />}
                   {doc.type === 'NOTE' && <File size={20} />}
                   {doc.type === 'AUDIO' && <Music size={20} />}
                   {doc.type === 'IMAGE' && <ImageIcon size={20} />}
                 </div>
                 <div>
                   <p className="text-white font-medium text-sm">{doc.name}</p>
                   <p className="text-gray-500 text-xs">{doc.size} • {doc.date}</p>
                 </div>
               </div>
               <button className="text-gray-600 hover:text-white p-2">
                 <Download size={18} />
               </button>
             </div>
           ))}
         </div>
       </div>
    </div>
  </div>
);

const RitualsTab = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    <Card className="flex items-center justify-center border-dashed border-2 border-gray-700 bg-transparent hover:border-rav-gold cursor-pointer min-h-[160px]">
      <div className="text-center">
        <Plus className="mx-auto text-gray-500 mb-2" size={32} />
        <p className="text-gray-400 font-medium">Add New Ritual</p>
      </div>
    </Card>
    
    {MOCK_RITUALS.map((ritual) => (
      <Card key={ritual.id} title={ritual.name} action={<span className="text-xs px-2 py-1 bg-white/10 rounded text-gray-300">{ritual.type}</span>}>
        <div className="flex items-center justify-between mt-2">
          <div className="text-sm text-gray-500">{ritual.duration}</div>
          <button className="w-10 h-10 rounded-full bg-rav-gold text-rav-bg flex items-center justify-center hover:bg-white hover:scale-110 transition-all">
            <Play size={18} fill="currentColor" />
          </button>
        </div>
        <div className="mt-4 pt-4 border-t border-white/5">
           <p className="text-xs text-gray-500 line-clamp-2">Use this sequence to align focus before high-stakes operations. Increases alpha wave production.</p>
        </div>
      </Card>
    ))}
  </div>
);

export default Library;