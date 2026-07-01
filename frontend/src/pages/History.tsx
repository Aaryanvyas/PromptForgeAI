import React, { useEffect, useState } from 'react';
import { History as HistoryIcon, Search, Calendar, Wand2 } from 'lucide-react';

interface PromptHistory {
  _id: string;
  originalText: string;
  enhancedText: string;
  technique: string;
  createdAt: string;
}

const History: React.FC = () => {
  const [history, setHistory] = useState<PromptHistory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/prompts/history');
        const data = await response.json();
        setHistory(data);
      } catch (error) {
        console.error('Failed to fetch history:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchHistory();
  }, []);

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-in fade-in duration-500">
      <header className="mb-8 flex items-end justify-between">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2 tracking-tight flex items-center gap-3">
            <HistoryIcon className="w-8 h-8 text-primary" />
            Prompt History
          </h2>
          <p className="text-text-muted">Review, reuse, and analyze your previously optimized prompts.</p>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
          <input 
            type="text" 
            placeholder="Search prompts..." 
            className="pl-10 pr-4 py-2 bg-background/50 border border-white/10 rounded-xl text-sm focus:outline-none focus:border-primary/50 transition-colors w-64"
          />
        </div>
      </header>

      {loading ? (
        <div className="flex justify-center py-20">
          <div className="w-8 h-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
        </div>
      ) : history.length === 0 ? (
        <div className="glass-panel p-12 text-center flex flex-col items-center">
          <Wand2 className="w-16 h-16 text-text-muted opacity-50 mb-4" />
          <h3 className="text-xl font-bold text-white mb-2">No History Yet</h3>
          <p className="text-text-muted max-w-sm">Head over to the Prompt Studio to start optimizing your prompts. They will appear here automatically.</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {history.map((item) => (
            <div key={item._id} className="glass-panel p-6 flex flex-col md:flex-row gap-6 animate-hover group">
              <div className="flex-1 space-y-3">
                <div className="flex items-center gap-3 mb-2">
                  <span className="px-3 py-1 bg-primary/10 text-primary-light text-xs font-bold rounded-full uppercase tracking-wider">
                    {item.technique.replace('-', ' ')}
                  </span>
                  <span className="text-xs text-text-muted flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {new Date(item.createdAt).toLocaleDateString()}
                  </span>
                </div>
                
                <div>
                  <h4 className="text-xs font-bold text-text-muted uppercase tracking-wider mb-1">Original</h4>
                  <p className="text-sm text-white bg-white/5 p-3 rounded-lg border border-white/5 line-clamp-2">{item.originalText}</p>
                </div>
              </div>
              
              <div className="flex-1 space-y-3">
                <div>
                  <h4 className="text-xs font-bold text-text-muted uppercase tracking-wider mb-1">Optimized</h4>
                  <p className="text-sm text-text font-mono bg-background/80 p-3 rounded-lg border border-white/5 line-clamp-3">
                    {item.enhancedText}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default History;
