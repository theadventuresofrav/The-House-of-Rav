import React from 'react';
import SectionHeader from './ui/SectionHeader';
import Card from './ui/Card';
import { Fingerprint, ShieldCheck, User, CreditCard, RefreshCw } from 'lucide-react';

const Identity: React.FC = () => {
  return (
    <div className="animate-fade-in">
      <SectionHeader title="Identity" subtitle="Operative Profile and Cover Management" />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         {/* Main Profile */}
         <div className="lg:col-span-1">
            <Card className="flex flex-col items-center text-center py-8 border-t-4 border-t-rav-gold">
               <div className="w-32 h-32 rounded-full border-4 border-gray-800 p-1 mb-4 relative">
                 <img src="https://picsum.photos/200" alt="Agent" className="w-full h-full rounded-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
                 <div className="absolute bottom-1 right-1 bg-green-500 w-4 h-4 rounded-full border-2 border-black"></div>
               </div>
               <h2 className="text-2xl font-bold text-white">AGENT RAV</h2>
               <p className="text-rav-gold font-mono text-sm mt-1">LVL 7 OPERATIVE</p>
               
               <div className="mt-6 w-full px-8 space-y-4">
                 <div className="flex justify-between text-sm border-b border-gray-800 pb-2">
                   <span className="text-gray-500">Status</span>
                   <span className="text-emerald-400">Active</span>
                 </div>
                 <div className="flex justify-between text-sm border-b border-gray-800 pb-2">
                   <span className="text-gray-500">Clearance</span>
                   <span className="text-white">Omega-Red</span>
                 </div>
                 <div className="flex justify-between text-sm border-b border-gray-800 pb-2">
                   <span className="text-gray-500">House</span>
                   <span className="text-white">House of Rav</span>
                 </div>
               </div>
            </Card>

            <div className="mt-6">
               <Card title="Security Controls" noPadding>
                  <div className="divide-y divide-gray-800">
                    <button className="w-full p-4 flex items-center justify-between text-sm hover:bg-white/5 transition-colors text-left group">
                       <span className="text-gray-300 group-hover:text-white">Two-Factor Auth</span>
                       <ShieldCheck size={16} className="text-emerald-500" />
                    </button>
                    <button className="w-full p-4 flex items-center justify-between text-sm hover:bg-white/5 transition-colors text-left group">
                       <span className="text-gray-300 group-hover:text-white">Biometric Lock</span>
                       <Fingerprint size={16} className="text-rav-gold" />
                    </button>
                  </div>
               </Card>
            </div>
         </div>

         {/* Right Column */}
         <div className="lg:col-span-2 space-y-8">
            <Card title="Codename Generator">
               <div className="flex items-center space-x-4 bg-black p-4 rounded border border-gray-800">
                  <span className="flex-1 font-mono text-xl text-rav-gold tracking-widest text-center">PHANTOM_JACKAL</span>
                  <button className="p-2 bg-gray-800 rounded hover:text-white hover:bg-gray-700 transition-colors">
                    <RefreshCw size={20} className="text-gray-400" />
                  </button>
               </div>
            </Card>

            <Card title="Cover Identities (Passports)">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <PassportCard name="John Doe" nation="United States" role="Journalist" status="Burned" />
                  <PassportCard name="Alexei Volkov" nation="Russia" role="Oil Executive" status="Active" isPrimary />
                  <PassportCard name="Jean-Pierre Dubois" nation="France" role="Art Dealer" status="Dormant" />
               </div>
            </Card>
            
            <Card title="Badge Collection">
              <div className="flex flex-wrap gap-4">
                 <Badge color="text-yellow-500" label="First Blood" />
                 <Badge color="text-blue-400" label="Ghost" />
                 <Badge color="text-purple-500" label="Psi-Ops" />
                 <Badge color="text-red-500" label="Hunter" />
                 <Badge color="text-gray-400 opacity-50" label="Sniper (Locked)" />
              </div>
            </Card>
         </div>
      </div>
    </div>
  );
};

const PassportCard = ({ name, nation, role, status, isPrimary }: any) => (
  <div className={`p-4 rounded-lg border ${isPrimary ? 'bg-rav-gold/5 border-rav-gold' : 'bg-white/5 border-white/5'} hover:border-white/20 transition-all cursor-pointer`}>
    <div className="flex justify-between items-start mb-2">
      <CreditCard size={20} className={isPrimary ? 'text-rav-gold' : 'text-gray-500'} />
      <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded ${
         status === 'Active' ? 'bg-emerald-500/10 text-emerald-400' : 
         status === 'Burned' ? 'bg-red-500/10 text-red-400' : 'bg-gray-700 text-gray-400'
      }`}>{status}</span>
    </div>
    <h4 className="font-bold text-white">{name}</h4>
    <p className="text-xs text-gray-400">{nation}</p>
    <p className="text-xs text-gray-500 mt-2 font-mono uppercase">{role}</p>
  </div>
);

const Badge = ({ color, label }: any) => (
  <div className="flex flex-col items-center space-y-2 p-2">
    <div className={`w-12 h-12 rounded-full bg-gray-900 border border-gray-700 flex items-center justify-center ${color}`}>
       <ShieldCheck size={24} />
    </div>
    <span className="text-[10px] uppercase font-bold text-gray-500">{label}</span>
  </div>
);

export default Identity;