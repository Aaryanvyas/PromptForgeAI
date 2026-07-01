import React from 'react';
import { Sparkles, History, Settings, Bot } from 'lucide-react';

interface SidebarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentTab, setCurrentTab }) => {
  const navItems = [
    { id: 'studio', label: 'Prompt Studio', icon: Sparkles },
    { id: 'history', label: 'History', icon: History },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="w-64 h-screen bg-surface border-r border-white/5 flex flex-col hidden md:flex fixed left-0 top-0">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary-light flex items-center justify-center shadow-lg shadow-primary/20">
          <Bot className="text-white w-6 h-6" />
        </div>
        <h1 className="text-xl font-bold tracking-tight text-white">PromptForge</h1>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => setCurrentTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 font-medium ${
                isActive 
                  ? 'bg-primary/10 text-primary-light shadow-sm' 
                  : 'text-text-muted hover:bg-white/5 hover:text-white'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-primary-light' : ''}`} />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/5">
        <div className="glass-panel p-4 flex flex-col gap-2">
          <p className="text-xs text-text-muted font-medium uppercase tracking-wider">Plan</p>
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-white">Pro Trial</span>
            <span className="text-xs px-2 py-1 bg-primary/20 text-primary-light rounded-full font-bold">14 days</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
