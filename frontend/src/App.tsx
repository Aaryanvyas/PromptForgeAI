import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Studio from './pages/Studio';
import History from './pages/History';
import Home from './pages/Home';

function AppLayout() {
  const [currentTab, setCurrentTab] = useState('studio');

  return (
    <div className="flex min-h-screen bg-background text-text font-sans">
      <Sidebar currentTab={currentTab} setCurrentTab={setCurrentTab} />
      
      <main className="flex-1 md:ml-64 p-6 lg:p-10 transition-all duration-300">
        <div className="max-w-7xl mx-auto">
          {/* Top Bar for mobile */}
          <div className="md:hidden flex items-center justify-between mb-8 pb-4 border-b border-white/5">
            <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary-light flex items-center justify-center">
                <span className="text-white text-xs">PF</span>
              </span>
              PromptForge
            </h1>
          </div>

          {currentTab === 'studio' && <Studio />}
          
          {currentTab === 'history' && <History />}
          
          {currentTab === 'settings' && (
            <div className="flex flex-col items-center justify-center h-[60vh] text-center">
              <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-6">
                <span className="text-3xl">⚙️</span>
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">Settings</h2>
              <p className="text-text-muted max-w-md">Configure your API keys, default models, and UI preferences. Coming soon.</p>
            </div>
          )}
        </div>
      </main>
      
      {/* Decorative background blur */}
      <div className="fixed top-0 right-0 -z-10 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -right-[10%] w-[50%] h-[50%] rounded-full bg-primary/10 blur-[120px]" />
        <div className="absolute top-[40%] -left-[10%] w-[40%] h-[40%] rounded-full bg-blue-500/5 blur-[120px]" />
      </div>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/app/*" element={<AppLayout />} />
    </Routes>
  );
}

export default App;
