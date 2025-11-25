import React, { useState } from 'react';
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import SectionHeader from './ui/SectionHeader';
import Card from './ui/Card';
import { Play, Pause, Rewind, FastForward, Flame, Wind, Droplets, Mountain } from 'lucide-react';

const frequencyData = [
  { name: 'Delta', val: 20 },
  { name: 'Theta', val: 65 },
  { name: 'Alpha', val: 45 },
  { name: 'Beta', val: 30 },
  { name: 'Gamma', val: 10 },
];

const RitualChamber: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="animate-fade-in">
      <SectionHeader title="Ritual Chamber" subtitle="Align mind and body for optimal operational state" />

      {/* Frequency Board */}
      <div className="mb-8">
        <Card title="Brainwave Resonance">
           <div className="h-[200px] w-full">
             <ResponsiveContainer width="100%" height="100%">
               <BarChart data={frequencyData}>
                 <XAxis dataKey="name" stroke="#555" tick={{fill: '#888'}} axisLine={false} tickLine={false} />
                 <Tooltip cursor={{fill: 'rgba(255,255,255,0.05)'}} contentStyle={{ backgroundColor: '#131318', border: 'none', color: '#fff' }} />
                 <Bar dataKey="val" radius={[4, 4, 0, 0]}>
                   {frequencyData.map((entry, index) => (
                     <Cell key={`cell-${index}`} fill={entry.name === 'Theta' ? '#D4AF37' : '#2D2D35'} />
                   ))}
                 </Bar>
               </BarChart>
             </ResponsiveContainer>
           </div>
           <div className="text-center mt-2">
             <span className="text-rav-gold text-sm font-medium">Optimal State: THETA (Creativity & Intuition)</span>
           </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Meditation Panel */}
        <Card className="flex flex-col items-center justify-center py-10 relative overflow-hidden">
           <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/50 pointer-events-none"></div>
           
           {/* Visualizer Circle */}
           <div className={`w-48 h-48 rounded-full border border-white/10 flex items-center justify-center mb-8 relative ${isPlaying ? 'animate-pulse' : ''}`}>
             <div className="absolute inset-0 rounded-full border border-rav-gold/20 scale-110"></div>
             <div className="absolute inset-0 rounded-full border border-rav-gold/10 scale-125"></div>
             <div className="text-4xl font-mono text-white font-thin">15:00</div>
           </div>

           <div className="flex items-center space-x-6 z-10">
              <button className="text-gray-500 hover:text-white transition-colors"><Rewind size={24} /></button>
              <button 
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-16 h-16 bg-rav-gold rounded-full flex items-center justify-center text-black hover:scale-105 transition-all shadow-[0_0_20px_rgba(212,175,55,0.4)]"
              >
                {isPlaying ? <Pause size={28} fill="currentColor" /> : <Play size={28} fill="currentColor" className="ml-1" />}
              </button>
              <button className="text-gray-500 hover:text-white transition-colors"><FastForward size={24} /></button>
           </div>

           <div className="mt-8 w-full max-w-xs px-4">
             <input type="text" placeholder="Set your intent..." className="w-full bg-black/50 border-b border-gray-700 text-center py-2 text-gray-300 focus:border-rav-gold focus:outline-none transition-colors bg-transparent" />
           </div>
        </Card>

        {/* Elemental Balance */}
        <div className="space-y-6">
          <Card title="Elemental Balance">
            <div className="grid grid-cols-2 gap-4">
               <ElementCard icon={<Flame size={20} />} name="Fire" level="Low" color="text-red-500" />
               <ElementCard icon={<Droplets size={20} />} name="Water" level="High" color="text-blue-500" />
               <ElementCard icon={<Wind size={20} />} name="Air" level="Med" color="text-yellow-100" />
               <ElementCard icon={<Mountain size={20} />} name="Earth" level="Med" color="text-emerald-500" />
            </div>
          </Card>

          <Card className="bg-gradient-to-r from-rav-card to-rav-gold/5 border-l-4 border-l-rav-gold">
             <h4 className="text-white font-bold mb-1">Recommended Ritual</h4>
             <p className="text-rav-gold text-sm font-medium mb-2">Candlelight Focus (Fire)</p>
             <p className="text-gray-400 text-xs leading-relaxed">
               Your fire element is depleted. Use a flame gazing meditation to reignite willpower and drive before the next mission phase.
             </p>
             <button className="mt-4 text-xs font-bold text-white uppercase tracking-wider hover:text-rav-gold flex items-center">
               Start Sequence <span className="ml-1">→</span>
             </button>
          </Card>
        </div>
      </div>
    </div>
  );
};

const ElementCard = ({ icon, name, level, color }: { icon: any, name: string, level: string, color: string }) => (
  <div className="bg-white/5 rounded p-4 flex flex-col items-center justify-center space-y-2 hover:bg-white/10 transition-colors">
     <div className={`${color}`}>{icon}</div>
     <span className="text-sm font-medium text-gray-300">{name}</span>
     <span className="text-xs text-gray-500 uppercase tracking-widest">{level}</span>
  </div>
);

export default RitualChamber;