import React, { useState } from 'react';
import Card from './ui/Card';
import SectionHeader from './ui/SectionHeader';
import { TIMELINE_EVENTS } from '../constants';
import { Activity, Radio, Shield, Zap, ArrowRight, ChevronRight, Brain, MoreHorizontal } from 'lucide-react';

const CommandCenter: React.FC = () => {
  const [activeTimelineId, setActiveTimelineId] = useState<string | null>(null);

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Tactical Overview Strip */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="flex items-center space-x-4 border-l-4 border-l-rav-gold">
          <div className="bg-rav-gold/10 p-3 rounded-full text-rav-gold">
            <Shield size={24} />
          </div>
          <div>
            <p className="text-rav-muted text-xs uppercase tracking-wider">Operative</p>
            <p className="text-white font-bold text-lg">AGENT RAV</p>
          </div>
        </Card>

        <Card className="flex items-center space-x-4">
          <div className="bg-blue-500/10 p-3 rounded-full text-blue-400">
            <TargetIcon />
          </div>
          <div>
            <p className="text-rav-muted text-xs uppercase tracking-wider">Current Objective</p>
            <p className="text-white font-bold text-sm truncate w-32">Op. Nightfall</p>
          </div>
        </Card>

        <Card className="flex items-center space-x-4">
          <div className="bg-emerald-500/10 p-3 rounded-full text-emerald-400">
            <Activity size={24} />
          </div>
          <div>
            <p className="text-rav-muted text-xs uppercase tracking-wider">System Status</p>
            <p className="text-emerald-400 font-bold text-lg">OPTIMAL</p>
          </div>
        </Card>

        <Card className="flex items-center space-x-4">
          <div className="bg-purple-500/10 p-3 rounded-full text-purple-400">
            <Zap size={24} />
          </div>
          <div>
            <p className="text-rav-muted text-xs uppercase tracking-wider">Forecast</p>
            <p className="text-white font-bold text-lg">HIGH VOLATILITY</p>
          </div>
        </Card>
      </div>

      {/* Timeline Intelligence */}
      <Card title="Timeline Intelligence" noPadding>
        <div className="p-6 overflow-x-auto">
          <div className="flex items-center min-w-[800px] justify-between relative py-8">
            {/* Line behind */}
            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gray-800 -z-0"></div>
            
            {TIMELINE_EVENTS.map((event) => {
              const isActive = activeTimelineId === event.id || event.status === 'ACTIVE';
              return (
                <div 
                  key={event.id} 
                  className={`relative z-10 flex flex-col items-center cursor-pointer group transition-all duration-300 ${isActive ? 'scale-110' : 'opacity-60 hover:opacity-100'}`}
                  onClick={() => setActiveTimelineId(event.id)}
                >
                  <span className={`mb-4 text-xs font-mono ${isActive ? 'text-rav-gold' : 'text-rav-muted'}`}>{event.time}</span>
                  <div className={`w-12 h-12 rounded-full border-2 flex items-center justify-center bg-rav-bg transition-colors
                    ${isActive ? 'border-rav-gold shadow-[0_0_15px_rgba(212,175,55,0.5)]' : 'border-gray-700 group-hover:border-rav-muted'}`}>
                    {event.iconType === 'MISSION' && <TargetIcon size={18} className={isActive ? 'text-rav-gold' : 'text-gray-400'} />}
                    {event.iconType === 'MEETING' && <BriefcaseIcon size={18} className={isActive ? 'text-rav-gold' : 'text-gray-400'} />}
                    {event.iconType === 'INTEL' && <Radio size={18} className={isActive ? 'text-rav-gold' : 'text-gray-400'} />}
                    {event.iconType === 'RITUAL' && <Brain size={18} className={isActive ? 'text-rav-gold' : 'text-gray-400'} />}
                  </div>
                  <span className={`mt-4 text-sm font-medium ${isActive ? 'text-white' : 'text-rav-muted'}`}>{event.title}</span>
                </div>
              );
            })}
          </div>
        </div>
      </Card>

      {/* Daily Briefing & Gadgets */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card title={`Intelligence Briefing — ${new Date().toLocaleDateString()}`} className="h-full">
            <div className="space-y-4">
              <div className="bg-white/5 p-4 rounded-lg border border-white/5">
                <h4 className="text-rav-gold text-sm font-bold mb-2 uppercase tracking-wide">Primary Insight</h4>
                <p className="text-gray-300 leading-relaxed">
                  Market volatility in Sector 7 indicates a potential competitor merger. 
                  Surveillance suggests unusual encrypted traffic spikes originating from the Eastern node.
                  Recommend immediate deployment of intercept protocols.
                </p>
              </div>
              <ul className="space-y-3">
                <li className="flex items-start space-x-3 text-sm text-gray-400">
                  <span className="text-rav-gold mt-1">•</span>
                  <span>Intercepted 3 new signals from the void channel.</span>
                </li>
                <li className="flex items-start space-x-3 text-sm text-gray-400">
                  <span className="text-rav-gold mt-1">•</span>
                  <span>Agent 'K' has requested a secure line for debrief.</span>
                </li>
                <li className="flex items-start space-x-3 text-sm text-gray-400">
                  <span className="text-rav-gold mt-1">•</span>
                  <span>Ritual alignment is currently at peak theta resonance.</span>
                </li>
              </ul>
              <div className="pt-4 flex space-x-4">
                <button className="px-4 py-2 bg-rav-gold text-rav-bg font-bold rounded hover:bg-white transition-colors text-sm">
                  Expand Brief
                </button>
                <button className="px-4 py-2 border border-gray-600 text-gray-300 font-medium rounded hover:border-rav-gold hover:text-rav-gold transition-colors text-sm">
                  Recalculate Intel
                </button>
              </div>
            </div>
          </Card>
        </div>

        <div className="lg:col-span-1 grid grid-rows-4 gap-4">
           <GadgetCard title="Insight Scanner" icon={<Radio size={20} />} color="text-blue-400" />
           <GadgetCard title="Risk Radar" icon={<Shield size={20} />} color="text-red-400" />
           <GadgetCard title="Pattern Analyzer" icon={<Activity size={20} />} color="text-emerald-400" />
           <GadgetCard title="Ritual Rec." icon={<Brain size={20} />} color="text-purple-400" />
        </div>
      </div>
    </div>
  );
};

const GadgetCard = ({ title, icon, color }: { title: string, icon: React.ReactNode, color: string }) => (
  <div className="bg-rav-card border border-white/5 rounded-xl p-4 flex items-center justify-between hover:bg-white/5 cursor-pointer transition-colors group">
    <div className="flex items-center space-x-3">
      <div className={`${color} opacity-80 group-hover:opacity-100`}>{icon}</div>
      <span className="font-medium text-gray-300 group-hover:text-white text-sm">{title}</span>
    </div>
    <ChevronRight size={16} className="text-gray-600 group-hover:text-rav-gold" />
  </div>
);

// Helper Icons
const TargetIcon = (props: any) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>
);
const BriefcaseIcon = (props: any) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
);

export default CommandCenter;