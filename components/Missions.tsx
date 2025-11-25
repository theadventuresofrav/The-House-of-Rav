import React, { useState } from 'react';
import Card from './ui/Card';
import SectionHeader from './ui/SectionHeader';
import { MOCK_MISSIONS } from '../constants';
import { Mission } from '../types';
import { Clock, AlertTriangle, CheckCircle, ArrowRight, Upload, Paperclip } from 'lucide-react';

const Missions: React.FC = () => {
  const [selectedMission, setSelectedMission] = useState<Mission | null>(null);

  if (selectedMission) {
    return <MissionDetail mission={selectedMission} onBack={() => setSelectedMission(null)} />;
  }

  return (
    <div className="animate-fade-in">
      <SectionHeader title="Missions Board" subtitle="Active Operations and Tactical Assignments" />
      
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {MOCK_MISSIONS.map((mission) => (
          <Card key={mission.id} className="group relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-50">
               <span className={`text-[80px] font-bold opacity-5 pointer-events-none select-none ${
                 mission.status === 'CRITICAL' ? 'text-red-500' : 'text-white'
               }`}>
                 0{MOCK_MISSIONS.indexOf(mission) + 1}
               </span>
            </div>
            
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-4">
                <span className={`px-2 py-1 text-[10px] font-bold uppercase tracking-widest rounded border ${
                  mission.priority === 'HIGH' ? 'border-red-500/50 text-red-400 bg-red-500/10' :
                  mission.priority === 'MEDIUM' ? 'border-yellow-500/50 text-yellow-400 bg-yellow-500/10' :
                  'border-blue-500/50 text-blue-400 bg-blue-500/10'
                }`}>
                  {mission.priority} Priority
                </span>
                <span className="text-xs text-rav-muted font-mono">{mission.dueDate}</span>
              </div>

              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-rav-gold transition-colors">
                {mission.codename}
              </h3>
              <p className="text-sm text-gray-400 mb-6 h-10 line-clamp-2">{mission.objective}</p>

              <div className="mb-6">
                <div className="flex justify-between text-xs mb-2">
                  <span className="text-gray-500 uppercase tracking-wider">Progress</span>
                  <span className="text-white font-mono">{mission.progress}%</span>
                </div>
                <div className="w-full bg-gray-800 rounded-full h-1.5 overflow-hidden">
                  <div 
                    className={`h-full rounded-full ${
                      mission.status === 'CRITICAL' ? 'bg-red-500' : 
                      mission.status === 'BEHIND' ? 'bg-yellow-500' : 'bg-emerald-500'
                    }`} 
                    style={{ width: `${mission.progress}%` }}
                  ></div>
                </div>
              </div>

              <button 
                onClick={() => setSelectedMission(mission)}
                className="w-full py-3 bg-white/5 border border-white/10 rounded flex items-center justify-center space-x-2 text-sm font-medium hover:bg-rav-gold hover:text-rav-bg transition-all group-hover:border-rav-gold"
              >
                <span>ENTER MISSION</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

const MissionDetail: React.FC<{ mission: Mission, onBack: () => void }> = ({ mission, onBack }) => {
  const [activeTab, setActiveTab] = useState<'OVERVIEW' | 'STEPS' | 'RISK'>('OVERVIEW');

  return (
    <div className="animate-fade-in">
      <div className="flex items-center space-x-4 mb-8">
        <button onClick={onBack} className="text-rav-muted hover:text-white transition-colors">
          <ArrowRight className="rotate-180" size={24} />
        </button>
        <div>
           <h2 className="text-3xl font-bold text-rav-gold">{mission.codename}</h2>
           <p className="text-gray-400 text-sm mt-1 uppercase tracking-widest">Operation Details</p>
        </div>
      </div>

      <div className="border-b border-gray-800 mb-6 flex space-x-8">
        {['OVERVIEW', 'STEPS', 'RISK', 'NOTES', 'FILES'].map((tab) => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab as any)}
            className={`pb-4 text-sm font-bold tracking-wider transition-colors border-b-2 ${
              activeTab === tab ? 'border-rav-gold text-rav-gold' : 'border-transparent text-gray-500 hover:text-gray-300'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === 'OVERVIEW' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card title="Mission Objective">
              <p className="text-gray-300 leading-relaxed text-lg">{mission.objective}</p>
              <div className="mt-6 p-4 bg-blue-900/10 border border-blue-500/20 rounded-lg flex items-start space-x-4">
                <Clock className="text-blue-400 mt-1" size={20} />
                <div>
                  <h4 className="text-blue-400 font-bold text-sm">Timeline Critical</h4>
                  <p className="text-sm text-gray-400 mt-1">This operation has a strict deadline of {mission.dueDate}. Failure to execute will result in significant intel loss.</p>
                </div>
              </div>
            </Card>

            <Card title="Phases Breakdown">
              <div className="space-y-4">
                 <div className="flex items-center space-x-4 p-3 bg-white/5 rounded border border-white/5 opacity-50">
                    <CheckCircle className="text-emerald-500" size={20} />
                    <span className="text-gray-400 line-through">Phase 1: Reconnaissance</span>
                 </div>
                 <div className="flex items-center space-x-4 p-3 bg-rav-gold/10 rounded border border-rav-gold/30">
                    <div className="w-5 h-5 rounded-full border-2 border-rav-gold animate-pulse"></div>
                    <span className="text-white font-medium">Phase 2: Infiltration</span>
                 </div>
                 <div className="flex items-center space-x-4 p-3 bg-white/5 rounded border border-white/5">
                    <div className="w-5 h-5 rounded-full border-2 border-gray-600"></div>
                    <span className="text-gray-400">Phase 3: Extraction</span>
                 </div>
              </div>
            </Card>
          </div>

          <div className="space-y-6">
             <Card title="AI Recommendations">
               <div className="space-y-4">
                 <div className="p-3 bg-purple-900/10 rounded border border-purple-500/20">
                   <p className="text-xs text-purple-300 font-mono mb-1">PROBABILITY: 87%</p>
                   <p className="text-sm text-gray-300">Target is likely to be moving via secure convoy at 0400 hours.</p>
                 </div>
                 <div className="p-3 bg-orange-900/10 rounded border border-orange-500/20">
                   <p className="text-xs text-orange-300 font-mono mb-1">RISK ALERT</p>
                   <p className="text-sm text-gray-300">Weather patterns suggest drone surveillance will be compromised.</p>
                 </div>
               </div>
             </Card>

             <Card className="border-dashed border-2 border-gray-700 bg-transparent hover:border-rav-gold hover:bg-rav-gold/5 cursor-pointer transition-all text-center py-8">
                <Upload className="mx-auto text-gray-500 mb-2" />
                <p className="text-sm font-medium text-gray-400">Upload New Intel</p>
                <p className="text-xs text-gray-600 mt-1">Drag & drop or click to browse</p>
             </Card>
          </div>
        </div>
      )}
    </div>
  );
};

export default Missions;