import { LatexTheme, Difficulty } from '../types';
import CodePreview from './CodePreview';
import ThemePreview from './ThemePreview';
import { X, Copy, Check, Eye, Code, Lightbulb, Package, Gauge } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

interface ThemeModalProps {
  theme: LatexTheme | null;
  onClose: () => void;
}

const getDifficultyColor = (difficulty: Difficulty) => {
  switch (difficulty) {
    case 'Beginner': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
    case 'Intermediate': return 'bg-amber-100 text-amber-700 border-amber-200';
    case 'Advanced': return 'bg-rose-100 text-rose-700 border-rose-200';
    default: return 'bg-zinc-100 text-zinc-700 border-zinc-200';
  }
};

const getCategoryTips = (category: string) => {
  switch (category) {
    case 'box':
      return [
        'Use colback and colframe to match your university colors.',
        'Add icons using the fontawesome5 package for a professional look.',
        'Nest boxes for complex layouts like "Lemma inside a Theorem".'
      ];
    case 'header':
      return [
        'Adjust font size using \\small or \\footnotesize for long titles.',
        'Add your university logo using \\includegraphics in the header.',
        'Use with the fancyhdr package for full control over page styles.'
      ];
    case 'title':
      return [
        'Replace placeholder text with your actual thesis title and authors.',
        'Add your university logo at the top for official recognition.',
        'Ensure the geometry package is configured for proper margins.'
      ];
    case 'footer':
      return [
        'Use \\thepage to automatically display the current page number.',
        'Add a running title of your project for easy identification.',
        'Keep it minimal to avoid distracting from the main content.'
      ];
    case 'math':
      return [
        'Customize numbering style using \\renewcommand{\\thetheorem}.',
        'Share counters between environments (e.g., Lemma and Theorem).',
        'Use the amsthm package for professional theorem styling.'
      ];
    case 'structure':
      return [
        'Adjust list spacing using the enumitem package.',
        'Choose a bibliography style (numeric, alphabetic) that fits your field.',
        'Use [H] from the float package to keep figures exactly where you want.'
      ];
    case 'page':
      return [
        'Configure margins using the geometry package for binding space.',
        'Use titlesec to customize chapter and section headings.',
        'Consider a two-column layout for dense academic papers.'
      ];
    default:
      return ['Copy the code and paste it into your LaTeX preamble.'];
  }
};

export default function ThemeModal({ theme, onClose }: ThemeModalProps) {
  const [activeTab, setActiveTab] = useState<'preview' | 'live' | 'code'>('preview');
  const [copied, setCopied] = useState(false);

  if (!theme) return null;

  const copyCode = () => {
    navigator.clipboard.writeText(theme.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const tips = getCategoryTips(theme.category);

  return (
    <AnimatePresence>
      {theme && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-zinc-900/60 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-5xl bg-academic-beige rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
          >
            {/* Header */}
            <div className="p-6 border-b border-zinc-200 flex items-center justify-between bg-white">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-zinc-100 rounded-2xl text-zinc-900">
                  <Eye size={24} />
                </div>
                <div>
                  <h2 className="text-2xl font-serif font-bold text-zinc-900">{theme.title}</h2>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="px-2 py-0.5 rounded-md bg-zinc-100 text-[10px] font-bold uppercase tracking-widest text-zinc-500 border border-zinc-200">
                      {theme.category}
                    </span>
                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-widest border ${getDifficultyColor(theme.difficulty)}`}>
                      {theme.difficulty}
                    </span>
                  </div>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="p-2 rounded-full hover:bg-zinc-100 text-zinc-400 hover:text-zinc-900 transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto custom-scrollbar">
              <div className="grid grid-cols-1 lg:grid-cols-2 h-full">
                {/* Left: Preview / Live Example */}
                <div className="p-8 bg-zinc-50 flex flex-col border-b lg:border-b-0 lg:border-r border-zinc-200 min-h-[500px]">
                  {/* Tabs */}
                  <div className="flex p-1 bg-zinc-200/50 rounded-xl mb-6 w-fit self-center">
                    <button
                      onClick={() => setActiveTab('preview')}
                      className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${activeTab === 'preview' ? 'bg-white text-zinc-900 shadow-sm' : 'text-zinc-500 hover:text-zinc-700'}`}
                    >
                      Preview
                    </button>
                    <button
                      onClick={() => setActiveTab('live')}
                      className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${activeTab === 'live' ? 'bg-white text-zinc-900 shadow-sm' : 'text-zinc-500 hover:text-zinc-700'}`}
                    >
                      Live Example
                    </button>
                  </div>

                  <div className="flex-1 flex items-center justify-center mb-8">
                    {activeTab === 'preview' ? (
                      <div className="relative group">
                        <div className="absolute -inset-4 bg-zinc-900/5 rounded-[2rem] blur-2xl group-hover:bg-zinc-900/10 transition-all duration-500"></div>
                        <div className="relative transform hover:scale-105 transition-transform duration-500">
                          <ThemePreview theme={theme} scale={1.6} />
                        </div>
                      </div>
                    ) : (
                      <div className="w-full max-w-[350px] aspect-[1/1.414] bg-white shadow-2xl rounded-sm p-8 flex flex-col border border-zinc-200">
                        {/* Realistic Simulation */}
                        <div className="flex-1 overflow-hidden">
                          {theme.category === 'title' ? (
                            <div className="h-full flex flex-col items-center justify-center text-center">
                              <div className="w-12 h-12 bg-zinc-100 rounded-full mb-8" />
                              <h4 className="text-xl font-serif font-bold text-zinc-900 mb-4">{theme.title}</h4>
                              <div className="w-24 h-0.5 bg-zinc-200 mb-4" />
                              <p className="text-[10px] text-zinc-400 uppercase tracking-widest">Author Name</p>
                              <div className="mt-auto text-[8px] text-zinc-300">2024</div>
                            </div>
                          ) : theme.category === 'box' ? (
                            <div className="space-y-4">
                              <div className="h-2 w-3/4 bg-zinc-100 rounded" />
                              <div className="h-2 w-full bg-zinc-100 rounded" />
                              <div className="p-4 border-2 border-zinc-900 rounded-lg bg-zinc-50">
                                <h5 className="text-[10px] font-bold mb-2">Definition 1.1</h5>
                                <p className="text-[8px] text-zinc-600 leading-relaxed">
                                  Let $f$ be a continuous function on the interval $[a, b]$. 
                                  Then there exists a point $c$ in $(a, b)$ such that...
                                </p>
                              </div>
                              <div className="h-2 w-full bg-zinc-100 rounded" />
                            </div>
                          ) : theme.category === 'math' ? (
                            <div className="space-y-6">
                              <div className="h-2 w-full bg-zinc-100 rounded" />
                              <div className="py-4 text-center">
                                <p className="text-xs font-serif italic">
                                  {'e^{i\\pi} + 1 = 0'}
                                </p>
                                <span className="text-[8px] text-zinc-400 float-right">(1.1)</span>
                              </div>
                              <div className="h-2 w-3/4 bg-zinc-100 rounded" />
                            </div>
                          ) : (
                            <div className="space-y-4">
                              <div className="flex justify-between items-center border-b border-zinc-200 pb-2 mb-4">
                                <span className="text-[8px] text-zinc-400 uppercase">Chapter 1</span>
                                <span className="text-[8px] text-zinc-400">12</span>
                              </div>
                              <h4 className="text-lg font-serif font-bold text-zinc-900">Introduction</h4>
                              <div className="space-y-2">
                                <div className="h-2 w-full bg-zinc-100 rounded" />
                                <div className="h-2 w-full bg-zinc-100 rounded" />
                                <div className="h-2 w-3/4 bg-zinc-100 rounded" />
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Tips Panel */}
                  <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5">
                    <div className="flex items-center gap-2 mb-3 text-amber-800">
                      <Lightbulb size={18} />
                      <h4 className="text-sm font-bold">Usage Tips</h4>
                    </div>
                    <ul className="space-y-2">
                      {tips.map((tip, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-amber-700 leading-relaxed">
                          <span className="mt-1.5 w-1 h-1 rounded-full bg-amber-400 flex-shrink-0" />
                          {tip}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Right: Code & Details */}
                <div className="p-8 flex flex-col bg-white">
                  <div className="mb-8">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-4 flex items-center gap-2">
                      <Package size={14} />
                      Required Packages
                    </h3>
                    <div className="flex flex-wrap gap-2 mb-8">
                      {theme.packages.map((pkg) => (
                        <span key={pkg} className="px-3 py-1 bg-zinc-100 text-zinc-600 rounded-lg text-[10px] font-mono font-medium border border-zinc-200">
                          {pkg}
                        </span>
                      ))}
                      {theme.packages.length === 0 && (
                        <span className="text-xs text-zinc-400 italic">No extra packages required</span>
                      )}
                    </div>

                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <Code size={16} className="text-zinc-400" />
                        <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-400">LaTeX Source</h4>
                      </div>
                      <button
                        onClick={copyCode}
                        className="flex items-center gap-2 px-4 py-2 bg-zinc-900 text-white rounded-xl text-xs font-bold hover:bg-zinc-800 transition-all shadow-lg shadow-zinc-900/20"
                      >
                        {copied ? <Check size={14} /> : <Copy size={14} />}
                        {copied ? 'Copied!' : 'Copy Code'}
                      </button>
                    </div>
                    <div className="h-[400px] rounded-2xl overflow-hidden border border-zinc-200 shadow-inner bg-zinc-900">
                      <CodePreview code={theme.code} />
                    </div>
                  </div>

                  <div className="mt-auto pt-6 border-t border-zinc-100">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-zinc-400">
                        <Gauge size={14} />
                        <span className="text-[10px] font-bold uppercase tracking-widest">Theme ID: {theme.id}</span>
                      </div>
                      <button
                        onClick={copyCode}
                        className="text-xs font-bold text-zinc-900 hover:text-zinc-600 transition-colors underline underline-offset-4"
                      >
                        Download .tex snippet
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="p-6 bg-zinc-50 border-t border-zinc-200 flex items-center justify-between">
              <p className="text-xs text-zinc-400 font-medium">
                Copy the code above and paste it into your LaTeX preamble or document body.
              </p>
              <button
                onClick={onClose}
                className="px-8 py-3 bg-white border border-zinc-200 text-zinc-900 rounded-xl font-bold hover:bg-zinc-50 transition-all"
              >
                Close Details
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
