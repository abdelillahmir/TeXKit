import { useState, useMemo } from 'react';
import { THEMES } from './constants/themes';
import { Category, LatexTheme } from './types';
import ThemeCard from './components/ThemeCard';
import ThemeModal from './components/ThemeModal';
import { Library, BookOpen, LayoutGrid, Square, FileText, Type, ArrowUpToLine, ArrowDownToLine, Sigma, Settings } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<Category>('all');
  const [selectedTheme, setSelectedTheme] = useState<LatexTheme | null>(null);

  const categories: { id: Category; label: string; icon: any }[] = [
    { id: 'all', label: 'All Themes', icon: LayoutGrid },
    { id: 'box', label: 'Boxes', icon: Square },
    { id: 'page', label: 'Page Layouts', icon: FileText },
    { id: 'title', label: 'Title Pages', icon: Type },
    { id: 'header', label: 'Headers', icon: ArrowUpToLine },
    { id: 'footer', label: 'Footers', icon: ArrowDownToLine },
    { id: 'math', label: 'Math & Theorems', icon: Sigma },
    { id: 'structure', label: 'Structure & Setup', icon: Settings },
  ];

  const filteredThemes = useMemo(() => {
    return THEMES.filter((theme) => {
      const matchesCategory = activeCategory === 'all' || theme.category === activeCategory;
      return matchesCategory;
    });
  }, [activeCategory]);

  const getCategoryCount = (catId: Category) => {
    if (catId === 'all') return THEMES.length;
    return THEMES.filter(t => t.category === catId).length;
  };

  return (
    <div className="min-h-screen bg-academic-beige text-academic-ink font-sans selection:bg-zinc-900 selection:text-white">
      {/* Header */}
      <header className="sticky top-0 z-[60] bg-academic-beige/80 backdrop-blur-xl border-b border-zinc-200/50">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-zinc-900 text-white p-2 rounded-xl shadow-lg shadow-zinc-900/20">
              <Library size={22} />
            </div>
            <h1 className="text-xl font-serif font-bold tracking-tight">LaTeX PFE Library</h1>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative pt-24 pb-20 overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
            <div className="max-w-3xl">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-zinc-200 shadow-sm mb-8">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Academic Excellence</span>
                </div>
                
                <h2 className="text-6xl sm:text-7xl font-serif font-bold text-zinc-900 mb-8 leading-[1.1] tracking-tight">
                  Beautiful LaTeX themes for your <span className="italic text-zinc-400">PFE & Thesis</span>.
                </h2>
                
                <p className="text-xl text-zinc-500 mb-10 leading-relaxed max-w-xl">
                  A curated collection of professional LaTeX components. Elevate your academic documents with ready-to-use boxes, layouts, and title pages.
                </p>
              </motion.div>
            </div>
          </div>
          
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none hidden lg:block">
            <div className="w-full h-full border-l border-zinc-900 transform skew-x-12 translate-x-32"></div>
          </div>
        </section>

        {/* Controls & Grid */}
        <section className="max-w-7xl mx-auto px-6 sm:px-8 pb-32">
          {/* Controls */}
          <div className="sticky top-24 z-40 mb-16">
            <div className="flex items-center justify-center">
              <div className="bg-white/70 backdrop-blur-xl p-2 rounded-[2rem] border border-white/40 shadow-2xl shadow-zinc-900/5 flex flex-wrap items-center justify-center gap-1 max-w-full">
                {categories.map((cat) => {
                  const Icon = cat.icon;
                  const isActive = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setActiveCategory(cat.id)}
                      className={`relative px-5 py-3 rounded-[1.5rem] text-sm font-bold whitespace-nowrap transition-all duration-300 flex items-center gap-2.5 group ${
                        isActive
                          ? 'text-white'
                          : 'text-zinc-500 hover:text-zinc-900 hover:bg-zinc-50/50'
                      }`}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="activeCategory"
                          className="absolute inset-0 bg-zinc-900 rounded-[1.5rem] -z-10"
                          transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                        />
                      )}
                      <Icon size={16} className={isActive ? 'text-white' : 'text-zinc-400 group-hover:text-zinc-900 transition-colors'} />
                      {cat.label}
                      <span className={`text-[10px] px-2 py-0.5 rounded-full transition-colors ${
                        isActive ? 'bg-white/20 text-white' : 'bg-zinc-100 text-zinc-400 group-hover:bg-zinc-200 group-hover:text-zinc-600'
                      }`}>
                        {getCategoryCount(cat.id)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Grid */}
          {filteredThemes.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {filteredThemes.map((theme, index) => (
                <motion.div
                  key={theme.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                >
                  <ThemeCard 
                    theme={theme} 
                    onClick={() => setSelectedTheme(theme)}
                  />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-32 bg-white/50 rounded-[3rem] border-2 border-dashed border-zinc-200">
              <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-zinc-100 text-zinc-300 mb-6">
                <BookOpen size={48} />
              </div>
              <h3 className="text-2xl font-serif font-bold text-zinc-900 mb-2">No themes matched your search</h3>
              <p className="text-zinc-500 max-w-sm mx-auto">Try using more general keywords or explore different categories.</p>
            </div>
          )}
        </section>
      </main>

      {/* Modal */}
      <ThemeModal 
        theme={selectedTheme} 
        onClose={() => setSelectedTheme(null)} 
      />
    </div>
  );
}
