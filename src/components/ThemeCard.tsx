import { LatexTheme } from '../types';
import ThemePreview from './ThemePreview';
import { Maximize2, Copy, Check } from 'lucide-react';
import { useState } from 'react';

interface ThemeCardProps {
  theme: LatexTheme;
  onClick: () => void;
}

export default function ThemeCard({ theme, onClick }: ThemeCardProps) {
  const [copied, setCopied] = useState(false);

  const copyCode = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(theme.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getCategoryColor = () => {
    switch (theme.category) {
      case 'box': return 'bg-blue-50 text-blue-700 border-blue-100';
      case 'page': return 'bg-purple-50 text-purple-700 border-purple-100';
      case 'title': return 'bg-emerald-50 text-emerald-700 border-emerald-100';
      case 'header': return 'bg-orange-50 text-orange-700 border-orange-100';
      case 'footer': return 'bg-rose-50 text-rose-700 border-rose-100';
      default: return 'bg-zinc-50 text-zinc-700 border-zinc-100';
    }
  };

  return (
    <div 
      onClick={onClick}
      className="group bg-white border border-zinc-200 rounded-[2rem] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col h-full"
    >
      {/* Preview Area */}
      <div className="h-72 bg-zinc-50 border-b border-zinc-100 flex items-center justify-center overflow-hidden relative">
        <div className="transform group-hover:scale-105 transition-transform duration-500 w-full h-full">
          <ThemePreview theme={theme} scale={0.7} />
        </div>
        
        <div className="absolute inset-0 bg-zinc-900/0 group-hover:bg-zinc-900/5 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
          <div className="bg-white text-zinc-900 px-5 py-2.5 rounded-full text-sm font-bold shadow-xl flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
            <Maximize2 size={16} />
            Expand Preview
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 flex-1 flex flex-col">
        <div className="flex items-center justify-between mb-4">
          <span className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border ${getCategoryColor()}`}>
            {theme.category}
          </span>
        </div>
        
        <h3 className="text-xl font-serif font-bold text-zinc-900 mb-2 group-hover:text-zinc-700 transition-colors">
          {theme.title}
        </h3>
        <p className="text-sm text-zinc-500 mb-8 leading-relaxed line-clamp-2">
          {theme.description}
        </p>

        <div className="mt-auto flex items-center gap-3">
          <button 
            onClick={onClick}
            className="flex-1 bg-zinc-900 text-white py-3 rounded-xl text-sm font-bold hover:bg-zinc-800 transition-all active:scale-95"
          >
            Use This
          </button>
          <button 
            onClick={copyCode}
            className="p-3 rounded-xl border border-zinc-200 text-zinc-400 hover:text-zinc-900 hover:bg-zinc-50 transition-all"
            title="Copy Code"
          >
            {copied ? <Check size={18} className="text-emerald-500" /> : <Copy size={18} />}
          </button>
        </div>
      </div>
    </div>
  );
}
