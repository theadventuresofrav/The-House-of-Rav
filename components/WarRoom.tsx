import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import Card from './ui/Card';
import SectionHeader from './ui/SectionHeader';

const dataPerformance = [
  { name: 'Mon', score: 40 },
  { name: 'Tue', score: 30 },
  { name: 'Wed', score: 60 },
  { name: 'Thu', score: 45 },
  { name: 'Fri', score: 80 },
  { name: 'Sat', score: 70 },
  { name: 'Sun', score: 90 },
];

const dataSkills = [
  { subject: 'Strategy', A: 120, fullMark: 150 },
  { subject: 'Stealth', A: 98, fullMark: 150 },
  { subject: 'Intel', A: 86, fullMark: 150 },
  { subject: 'Combat', A: 99, fullMark: 150 },
  { subject: 'Tech', A: 85, fullMark: 150 },
  { subject: 'Charisma', A: 65, fullMark: 150 },
];

const WarRoom: React.FC = () => {
  return (
    <div className="animate-fade-in">
      <SectionHeader title="War Room" subtitle="Analytics and Performance Metrics" />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-8">
           <Card title="Mission Progress Trend">
             <div className="h-[300px] w-full">
               <ResponsiveContainer width="100%" height="100%">
                 <AreaChart data={dataPerformance}>
                   <defs>
                     <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                       <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.3}/>
                       <stop offset="95%" stopColor="#D4AF37" stopOpacity={0}/>
                     </linearGradient>
                   </defs>
                   <XAxis dataKey="name" stroke="#555" tick={{fill: '#888', fontSize: 12}} />
                   <YAxis stroke="#555" tick={{fill: '#888', fontSize: 12}} />
                   <Tooltip 
                     contentStyle={{ backgroundColor: '#131318', borderColor: '#333', color: '#fff' }} 
                     itemStyle={{ color: '#D4AF37' }}
                   />
                   <Area type="monotone" dataKey="score" stroke="#D4AF37" strokeWidth={2} fillOpacity={1} fill="url(#colorScore)" />
                 </AreaChart>
               </ResponsiveContainer>
             </div>
           </Card>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <Card title="Skill Matrix">
                <div className="h-[250px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="70%" data={dataSkills}>
                      <PolarGrid stroke="#333" />
                      <PolarAngleAxis dataKey="subject" tick={{ fill: '#888', fontSize: 10 }} />
                      <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
                      <Radar name="Agent" dataKey="A" stroke="#D4AF37" strokeWidth={2} fill="#D4AF37" fillOpacity={0.3} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
             </Card>

             <Card title="Focus Tracking">
                <div className="space-y-4 pt-2">
                   {['Deep Work', 'Tactical Ops', 'Rest'].map((label, i) => (
                     <div key={i}>
                       <div className="flex justify-between text-sm mb-1">
                         <span className="text-gray-400">{label}</span>
                         <span className="text-white">{[65, 25, 10][i]}%</span>
                       </div>
                       <div className="w-full bg-gray-800 rounded-full h-2">
                         <div 
                           className="bg-blue-500 h-2 rounded-full" 
                           style={{ width: `${[65, 25, 10][i]}%`, backgroundColor: i === 0 ? '#D4AF37' : i === 1 ? '#3B82F6' : '#6B7280' }}
                         ></div>
                       </div>
                     </div>
                   ))}
                </div>
             </Card>
           </div>
        </div>

        {/* Right Column */}
        <div className="space-y-8">
           <Card title="Pattern Recognition">
              <div className="space-y-4">
                 <div className="p-4 bg-white/5 border border-white/5 rounded-lg">
                    <h4 className="text-rav-gold text-sm font-bold mb-1">Anomaly Detected</h4>
                    <p className="text-xs text-gray-400">Success rate drops by 15% during lunar waning phases. Recommend scheduling low-risk ops.</p>
                 </div>
                 <div className="p-4 bg-white/5 border border-white/5 rounded-lg">
                    <h4 className="text-emerald-400 text-sm font-bold mb-1">Peak Performance</h4>
                    <p className="text-xs text-gray-400">0400 - 0800 hours shows highest cognitive throughput.</p>
                 </div>
              </div>
           </Card>

           <Card title="Intel Rank">
              <div className="flex flex-col items-center py-6">
                 <div className="w-24 h-24 rounded-full border-4 border-rav-gold flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(212,175,55,0.3)]">
                    <span className="text-2xl font-bold text-white">Lvl 7</span>
                 </div>
                 <h3 className="text-xl font-bold text-white">MASTER SPY</h3>
                 <p className="text-sm text-gray-500 mb-6">1,240 XP to next rank</p>
                 <div className="w-full bg-gray-800 rounded-full h-2 mb-2">
                    <div className="bg-rav-gold h-2 rounded-full" style={{ width: '70%' }}></div>
                 </div>
              </div>
           </Card>
        </div>

      </div>
    </div>
  );
};

export default WarRoom;