import React, { useState } from 'react';
import { Wand2, Play, Copy, Check, ArrowRight } from 'lucide-react';

const Studio: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [technique, setTechnique] = useState('chain-of-thought');
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [enhancedResult, setEnhancedResult] = useState<any>(null);
  const [copied, setCopied] = useState(false);

  const techniques = [
    { id: 'chain-of-thought', name: 'Chain of Thought', desc: 'Step-by-step reasoning' },
    { id: 'role-based', name: 'Role Prompting', desc: 'Assigns expert persona' },
    { id: 'few-shot', name: 'Few-Shot', desc: 'Adds example structure' },
  ];

  const handleEnhance = async () => {
    if (!prompt.trim()) return;
    setIsEnhancing(true);
    
    try {
      // In a real app, this would be an API call to the backend
      const response = await fetch('http://localhost:5000/api/prompts/enhance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ originalText: prompt, technique })
      });
      
      const data = await response.json();
      setEnhancedResult(data);
    } catch (error) {
      console.error("Failed to enhance prompt", error);
      // Fallback for mocked UI if backend isn't running
      setTimeout(() => {
        setEnhancedResult({
          originalText: prompt,
          enhancedText: `[Mocked Enhanced] You are an expert AI assistant. Please think step-by-step to solve the following problem:\n\n${prompt}\n\n1. First, analyze the input.\n2. Then, devise a plan.\n3. Finally, execute the plan to provide the best response.`,
          technique: technique
        });
        setIsEnhancing(false);
      }, 1500);
    } finally {
      setIsEnhancing(false);
    }
  };

  const copyToClipboard = () => {
    if (enhancedResult?.enhancedText) {
      navigator.clipboard.writeText(enhancedResult.enhancedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <header className="mb-8">
        <h2 className="text-3xl font-bold text-white mb-2 tracking-tight">Prompt Studio</h2>
        <p className="text-text-muted">Draft, enhance, and optimize your AI prompts using advanced techniques.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Input */}
        <div className="lg:col-span-1 space-y-6">
          <div className="glass-panel p-5">
            <label className="block text-sm font-medium text-white mb-3 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary-light"></span>
              Base Prompt
            </label>
            <textarea
              className="w-full h-40 bg-background/50 border border-white/10 rounded-xl p-4 text-sm text-text focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all resize-none"
              placeholder="e.g., Write a blog post about AI."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            />
          </div>

          <div className="glass-panel p-5">
            <label className="block text-sm font-medium text-white mb-3">Optimization Technique</label>
            <div className="space-y-3">
              {techniques.map((t) => (
                <div 
                  key={t.id}
                  onClick={() => setTechnique(t.id)}
                  className={`p-3 rounded-lg border cursor-pointer transition-all ${
                    technique === t.id 
                      ? 'border-primary bg-primary/10 text-white shadow-[0_0_15px_rgba(170,59,255,0.15)]' 
                      : 'border-white/5 hover:border-white/20 text-text-muted hover:text-text bg-background/30'
                  }`}
                >
                  <div className="font-semibold text-sm">{t.name}</div>
                  <div className="text-xs opacity-70 mt-1">{t.desc}</div>
                </div>
              ))}
            </div>
            
            <button
              onClick={handleEnhance}
              disabled={isEnhancing || !prompt.trim()}
              className="mt-6 w-full py-3 px-4 bg-gradient-to-r from-primary to-[#8b1eff] hover:from-primary-light hover:to-primary text-white rounded-xl font-medium shadow-lg shadow-primary/25 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 animate-hover"
            >
              {isEnhancing ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <Wand2 className="w-5 h-5" />
                  Enhance Prompt
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Column: Output */}
        <div className="lg:col-span-2 space-y-6 flex flex-col">
          <div className="glass-panel p-5 flex-1 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <label className="text-sm font-medium text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-400"></span>
                Optimized Output
              </label>
              
              {enhancedResult && (
                <button 
                  onClick={copyToClipboard}
                  className="p-2 hover:bg-white/10 rounded-lg text-text-muted hover:text-white transition-colors"
                  title="Copy to clipboard"
                >
                  {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                </button>
              )}
            </div>

            <div className="flex-1 bg-background/50 border border-white/5 rounded-xl p-6 relative group overflow-hidden">
              {enhancedResult ? (
                <div className="prose prose-invert max-w-none text-sm text-text whitespace-pre-wrap font-mono leading-relaxed">
                  {enhancedResult.enhancedText}
                </div>
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-text-muted opacity-50">
                  <Wand2 className="w-12 h-12 mb-4 opacity-20" />
                  <p>Your optimized prompt will appear here.</p>
                </div>
              )}
            </div>
            
            {enhancedResult && (
              <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between">
                <div className="text-xs text-text-muted">
                  Applied Technique: <span className="text-primary-light font-medium">{techniques.find(t => t.id === enhancedResult.technique)?.name}</span>
                </div>
                <button className="flex items-center gap-2 text-sm font-medium text-white bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg transition-colors">
                  <Play className="w-4 h-4 text-green-400" />
                  Run A/B Test
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Studio;
