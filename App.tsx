import React, { useState } from 'react';
import { MENU_ITEMS } from './constants';
import { View } from './types';
import CommandCenter from './components/CommandCenter';
import Missions from './components/Missions';
import Library from './components/Library';
import OpsLab from './components/OpsLab';
import RitualChamber from './components/RitualChamber';
import WarRoom from './components/WarRoom';
import Identity from './components/Identity';
import { Search, Bell, Grid, User } from 'lucide-react';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>(View.COMMAND_CENTER);

  const renderContent = () => {
    switch (activeView) {
      case View.COMMAND_CENTER: return <CommandCenter />;
      case View.MISSIONS: return <Missions />;
      case View.LIBRARY: return <Library />;
      case View.OPS_LAB: return <OpsLab />;
      case View.RITUAL_CHAMBER: return <RitualChamber />;
      case View.WAR_ROOM: return <WarRoom />;
      case View.IDENTITY: return <Identity />;
      case View.SETTINGS: return <div className="p-8 text-gray-500">Settings Module Locked</div>;
      default: return <CommandCenter />;
    }
  };

  return (
    <div className="flex min-h-screen bg-rav-bg font-sans text-rav-text selection:bg-rav-gold selection:text-black">
      
      {/* Sidebar - Fixed Width 280px */}
      <aside className="fixed left-0 top-0 h-screen w-[280px] bg-rav-nav border-r border-white/5 flex flex-col z-50">
        <div className="h-16 flex items-center px-8 border-b border-white/5">
           <h1 className="text-rav-gold font-bold tracking-widest text-xl">HOUSE OF RAV</h1>
        </div>
        
        <nav className="flex-1 py-8 px-4 space-y-2 overflow-y-auto">
          {MENU_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveView(item.id)}
                className={`w-full flex items-center px-4 py-3 rounded-lg transition-all duration-200 group relative ${
                  isActive ? 'text-white bg-white/5' : 'text-gray-500 hover:text-white hover:bg-white/5'
                }`}
              >
                {isActive && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-rav-gold rounded-r shadow-[0_0_10px_#D4AF37]"></div>
                )}
                <item.icon 
                  size={20} 
                  className={`mr-4 transition-colors ${isActive ? 'text-rav-gold' : 'text-gray-500 group-hover:text-rav-gold'}`} 
                />
                <span className={`font-medium tracking-wide ${isActive ? 'text-white' : ''}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/5">
           <div className="bg-gradient-to-r from-rav-gold/10 to-transparent p-4 rounded border border-rav-gold/20">
              <p className="text-xs text-rav-gold font-bold uppercase mb-1">Status: Active</p>
              <p className="text-[10px] text-gray-400">Connection Secure</p>
           </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="pl-[280px] w-full min-h-screen flex flex-col">
        
        {/* Top Bar - Height 64px */}
        <header className="h-16 bg-rav-nav border-b border-white/5 flex items-center justify-between px-8 sticky top-0 z-40 shadow-lg">
           <h2 className="text-lg font-bold text-white tracking-wide uppercase">
             {MENU_ITEMS.find(i => i.id === activeView)?.label}
           </h2>

           <div className="flex items-center space-x-6">
              {/* Global Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600" size={16} />
                <input 
                  type="text" 
                  placeholder="Search intel..." 
                  className="bg-black/30 border border-white/10 rounded-full pl-10 pr-4 py-1.5 text-sm text-gray-300 focus:outline-none focus:border-rav-gold transition-colors w-64"
                />
              </div>

              {/* Actions */}
              <button className="text-gray-400 hover:text-white transition-colors relative">
                <Bell size={20} />
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <button className="text-gray-400 hover:text-white transition-colors">
                <Grid size={20} />
              </button>
              
              {/* Profile */}
              <div className="flex items-center space-x-3 pl-4 border-l border-white/10">
                 <div className="text-right hidden md:block">
                    <p className="text-xs text-white font-bold">Agent Rav</p>
                    <p className="text-[10px] text-rav-gold">Level 7 Access</p>
                 </div>
                 <div className="w-8 h-8 rounded-full bg-gray-700 overflow-hidden border border-gray-600">
                    <img src="https://picsum.photos/100" alt="Avatar" className="w-full h-full object-cover" />
                 </div>
              </div>
           </div>
        </header>

        {/* View Content */}
        <div className="flex-1 p-8 overflow-y-auto">
           {renderContent()}
        </div>

      </main>
    </div>
  );
};

export default App;