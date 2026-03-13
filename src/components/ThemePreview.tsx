import { LatexTheme } from '../types';

interface ThemePreviewProps {
  theme: LatexTheme;
  scale?: number;
}

export default function ThemePreview({ theme, scale = 1 }: ThemePreviewProps) {
  const data = theme.previewData || {};

  const renderPreview = () => {
    switch (theme.category) {
      case 'box':
        return (
          <div className="w-[210px] h-[297px] bg-white shadow-lg rounded-sm relative border border-zinc-200 overflow-hidden p-6 flex flex-col gap-4">
            <div className="space-y-2">
              <div className="h-2 w-full bg-zinc-100 rounded"></div>
              <div className="h-2 w-5/6 bg-zinc-100 rounded"></div>
            </div>
            <div 
              className="w-full rounded shadow-sm overflow-hidden border"
              style={{ 
                backgroundColor: data.bgColor || '#ffffff', 
                borderColor: data.borderColor || '#000000',
                borderWidth: data.isDashed ? '0px' : '1px',
                borderStyle: data.isDashed ? 'none' : 'solid',
                borderLeftWidth: data.hasSidebar ? '4px' : (data.isDashed ? '0px' : '1px'),
                boxShadow: data.hasShadow ? '4px 4px 0px rgba(0,0,0,0.1)' : 'none'
              }}
            >
              {data.isDashed && (
                <div className="absolute inset-0 border border-dashed pointer-events-none" style={{ borderColor: data.borderColor }}></div>
              )}
              {data.title && (
                <div 
                  className="px-2 py-1 text-[8px] font-bold text-white"
                  style={{ backgroundColor: data.borderColor }}
                >
                  {data.title}
                </div>
              )}
              <div className="p-2 space-y-1.5">
                <p className="text-[8px] leading-tight font-serif text-zinc-800">
                  {data.content || 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.'}
                </p>
                <div className="h-0.5 w-full bg-zinc-200 rounded-full"></div>
                <div className="h-0.5 w-2/3 bg-zinc-200 rounded-full"></div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="h-2 w-full bg-zinc-100 rounded"></div>
              <div className="h-2 w-full bg-zinc-100 rounded"></div>
              <div className="h-2 w-2/3 bg-zinc-100 rounded"></div>
            </div>
          </div>
        );

      case 'page':
        return (
          <div className="w-[210px] h-[297px] bg-white shadow-lg rounded-sm relative border border-zinc-200 overflow-hidden p-8 flex flex-col">
            {data.hasColoredTopBar && (
              <div 
                className="absolute top-0 left-0 right-0 h-10"
                style={{ backgroundColor: data.topBarColor }}
              ></div>
            )}
            
            {data.hasWatermark && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.05] rotate-[-45deg] text-3xl font-bold uppercase tracking-widest text-center">
                {data.watermarkText || 'WATERMARK'}
              </div>
            )}

            {data.hasBorder && (
              <div 
                className="absolute inset-4 border"
                style={{ borderColor: data.borderColor || '#d1d5db', borderWidth: data.borderWidth || '1px' }}
              ></div>
            )}
            
            {data.chapterNumber && (
              <div className={`mt-8 ${data.isMinimal ? 'text-left' : 'text-right'} ${data.hasColoredTopBar ? 'relative z-10 text-white' : ''}`}>
                <div className={`text-[10px] font-serif italic ${data.hasColoredTopBar ? 'text-white/80' : 'text-zinc-400'}`}>
                  {data.isAppendix ? 'Appendix' : 'Chapter'} {data.chapterNumber}
                </div>
                <div className={`font-serif font-bold mt-1 ${data.isBoxed ? 'inline-block bg-zinc-900 text-white px-2 py-1 text-sm' : 'text-lg'}`}>
                  {data.chapterTitle}
                </div>
                {data.hasRule && !data.isBoxed && <div className={`h-[0.5px] mt-2 ${data.hasColoredTopBar ? 'bg-white/30' : 'bg-zinc-900'}`}></div>}
              </div>
            )}

            <div className={`mt-6 flex gap-4 flex-1 ${data.isDoubleColumn ? 'flex-row' : 'flex-col'}`}>
              <div className="flex-1 space-y-2">
                <div className="h-1.5 w-full bg-zinc-100 rounded"></div>
                <div className="h-1.5 w-full bg-zinc-100 rounded"></div>
                <div className="h-1.5 w-3/4 bg-zinc-100 rounded"></div>
                <div className="h-1.5 w-full bg-zinc-100 rounded"></div>
                <div className="h-1.5 w-5/6 bg-zinc-100 rounded"></div>
              </div>
              {data.isDoubleColumn && (
                <div className="flex-1 space-y-2">
                  <div className="h-1.5 w-full bg-zinc-100 rounded"></div>
                  <div className="h-1.5 w-full bg-zinc-100 rounded"></div>
                  <div className="h-1.5 w-3/4 bg-zinc-100 rounded"></div>
                  <div className="h-1.5 w-full bg-zinc-100 rounded"></div>
                  <div className="h-1.5 w-5/6 bg-zinc-100 rounded"></div>
                </div>
              )}
              {data.hasMarginNotes && (
                <div className="w-10 border-l border-zinc-100 pl-2 space-y-1.5">
                  <div className="h-1 w-full bg-zinc-50 rounded"></div>
                  <div className="h-1 w-2/3 bg-zinc-50 rounded"></div>
                  <div className="h-1 w-full bg-zinc-50 rounded"></div>
                </div>
              )}
            </div>
          </div>
        );

      case 'title':
        return (
          <div className={`w-[210px] h-[297px] bg-white shadow-lg rounded-sm relative border border-zinc-200 overflow-hidden flex ${data.isSplit ? 'flex-row' : 'flex-col'} items-center text-center`}>
            {data.hasGradient && (
              <div className="absolute inset-0 opacity-20" style={{ background: `linear-gradient(to bottom, ${data.gradientColor}, transparent)` }}></div>
            )}
            {data.hasBackgroundImage && (
              <div className="absolute inset-0 bg-zinc-100 flex items-center justify-center">
                <div className="w-full h-full opacity-10 bg-[radial-gradient(circle,rgba(0,0,0,0.1)_1px,transparent_1px)] bg-[size:10px_10px]"></div>
              </div>
            )}
            {data.isUSTHB ? (
              <div className="p-2 flex flex-col items-center w-full h-full text-zinc-800 bg-white relative z-10">
                {/* Header Section */}
                <div className="flex flex-col items-center space-y-[1px] mb-1">
                  <div className="text-[4px] leading-tight font-serif uppercase text-center">
                    {data.ministry || "Ministère de l'Enseignement Supérieur et de la Recherche Scientifique"}
                  </div>
                  <div className="text-[4.5px] font-bold font-serif text-center">
                    {data.university || "[University Name]"}
                  </div>
                  <div className="text-[4.5px] font-serif text-center">
                    {data.faculty || "Faculté de Mathématiques"}
                  </div>
                </div>

                {/* Separator and Logo */}
                <div className="w-full h-[0.5px]" style={{ backgroundColor: '#006233' }}></div>
                <div className="w-8 h-8 border-[0.5px] flex items-center justify-center my-1" style={{ borderColor: '#006233' }}>
                  <span className="text-[4px] text-zinc-400 uppercase font-bold">Logo</span>
                </div>
                <div className="w-full h-[0.5px]" style={{ backgroundColor: '#006233' }}></div>

                {/* Thesis Info */}
                <div className="mt-2 flex flex-col items-center">
                  <div className="text-[7px] font-bold uppercase">{data.thesisType || 'Mémoire de Licence'}</div>
                  <div className="text-[6px] text-zinc-600">{data.field || 'Algèbre et Cryptographie'}</div>
                </div>

                <div className="w-1/2 h-[0.5px] my-1 bg-zinc-200"></div>

                {/* Title Box */}
                <div className="mt-1 px-2 py-1 border-[0.5px] w-full text-center" style={{ borderColor: '#006233' }}>
                  <div className="text-[7px] font-serif font-bold leading-tight uppercase">
                    {data.title || "L'Application des Fonctions de Hachage..."}
                  </div>
                </div>

                {/* Authors and Supervisor */}
                <div className="mt-3 w-full text-left px-2 space-y-1">
                  <div className="flex flex-col">
                    <span className="text-[5px] text-zinc-500">Présentée par:</span>
                    <span className="text-[5.5px] font-bold">{data.author || '[Author 1]    [Author 2]'}</span>
                  </div>
                  <div className="flex flex-col mt-1">
                    <span className="text-[5px] text-zinc-500">Encadrée par:</span>
                    <span className="text-[5.5px] font-bold">{data.supervisor || '[Supervisor Name]'}</span>
                  </div>
                </div>

                {/* Date */}
                <div className="mt-auto text-[7px] font-bold">{data.date || '2024'}</div>
              </div>
            ) : data.isSplit ? (
              <>
                <div className="w-1/3 h-full" style={{ backgroundColor: data.leftBgColor || '#1a1a1a' }}></div>
                <div className="w-2/3 h-full bg-white p-6 flex flex-col items-center justify-center relative z-10">
                  <div className="text-sm font-serif font-bold leading-tight">{data.title}</div>
                  <div className="text-[8px] text-zinc-400 mt-4">{data.author}</div>
                </div>
              </>
            ) : (
              <div className={`p-8 flex flex-col items-center w-full h-full relative z-10 ${data.isRTL ? 'flex-row-reverse' : ''}`}>
                {data.hasBanner && (
                  <div className="absolute top-0 left-0 right-0 h-10 flex items-center justify-center text-[8px] font-bold text-white uppercase tracking-widest" style={{ backgroundColor: data.bannerColor || '#1a1a1a' }}>
                    {data.university}
                  </div>
                )}
                
                {data.hasBorder && (
                  <div className="absolute inset-4 border-2 border-double border-zinc-200"></div>
                )}

                {!data.hasBanner && (
                  <div className="text-[8px] font-bold tracking-widest text-zinc-400 mt-4 uppercase">
                    {data.university || '[University Name]'}
                  </div>
                )}
                
                <div className="mt-20">
                  <div className={`text-lg font-serif font-bold leading-tight ${data.isRTL ? 'text-right' : ''}`}>
                    {data.title || 'THESIS TITLE GOES HERE'}
                  </div>
                  {data.hasRule && <div className="w-12 h-[1px] bg-zinc-900 mx-auto mt-4"></div>}
                  <div className={`text-[10px] font-serif italic mt-2 text-zinc-500 ${data.isRTL ? 'text-right' : ''}`}>
                    {data.subtitle || 'A Subtitle for the Project'}
                  </div>
                </div>

                <div className="mt-auto mb-12">
                  <div className="w-24 h-[1px] bg-zinc-300 mx-auto mb-4"></div>
                  <div className={`text-xs font-serif font-medium ${data.isRTL ? 'text-right' : ''}`}>
                    {data.author || '[Author Name]'}
                  </div>
                  {data.hasAffiliations && (
                    <div className="text-[8px] text-zinc-400 mt-1">University Affiliation</div>
                  )}
                  <div className="text-[10px] text-zinc-400 mt-1">
                    {data.date || 'June 2024'}
                  </div>
                </div>
              </div>
            )}
          </div>
        );

      case 'math':
        return (
          <div className="w-[210px] h-[297px] bg-white shadow-lg rounded-sm relative border border-zinc-200 overflow-hidden p-6 flex flex-col gap-4">
            <div className="space-y-2">
              <div className="h-2 w-full bg-zinc-100 rounded"></div>
              <div className="h-2 w-2/3 bg-zinc-100 rounded"></div>
            </div>
            <div className="w-full p-3 bg-white rounded shadow-sm border border-zinc-100 font-serif">
              {data.type === 'theorem' && (
                <div className="border-l-2 border-zinc-900 pl-3 py-1">
                  <div className="text-[9px] font-bold mb-1">{data.label || 'Théorème 1.1'}</div>
                  <div className="text-[8px] italic leading-relaxed text-zinc-700">
                    {data.content || 'Soit $p$ un nombre premier...'}
                  </div>
                </div>
              )}
              {data.type === 'equation' && (
                <div className="space-y-3 py-1">
                  {data.equations?.map((eq: any, i: number) => (
                    <div key={i} className="flex items-center justify-between gap-4">
                      <div className="flex-1 text-center text-[10px] italic">{eq.text}</div>
                      <div className="text-[8px] text-zinc-400">({eq.num || i + 1})</div>
                    </div>
                  ))}
                </div>
              )}
              {data.type === 'gathered' && (
                <div className="flex flex-col items-center gap-1 py-1">
                  {data.lines?.map((line: string, i: number) => (
                    <div key={i} className="text-[10px] italic">{line}</div>
                  ))}
                </div>
              )}
              {data.type === 'pair' && (
                <div className="space-y-3">
                  <div 
                    className="rounded overflow-hidden border"
                    style={{ backgroundColor: data.boxBg, borderColor: data.boxFrame }}
                  >
                    <div className="px-2 py-0.5 text-[8px] font-bold text-white" style={{ backgroundColor: data.boxFrame }}>
                      {data.boxTitle}
                    </div>
                    <div className="p-2 text-[8px] leading-relaxed text-zinc-800">
                      {data.boxContent}
                    </div>
                  </div>
                  <div className="pl-2">
                    <div className="text-[8px] font-bold italic mb-0.5">Preuve.</div>
                    <div className="text-[8px] leading-relaxed text-zinc-600 pl-2">
                      {data.proofContent}
                    </div>
                  </div>
                </div>
              )}
            </div>
            <div className="space-y-2">
              <div className="h-2 w-full bg-zinc-100 rounded"></div>
              <div className="h-2 w-5/6 bg-zinc-100 rounded"></div>
            </div>
          </div>
        );

      case 'structure':
        return (
          <div className="w-[210px] h-[297px] bg-white shadow-lg rounded-sm relative border border-zinc-200 overflow-hidden p-6 flex flex-col gap-4">
            <div className="space-y-2">
              <div className="h-2 w-full bg-zinc-100 rounded"></div>
              <div className="h-2 w-full bg-zinc-100 rounded"></div>
            </div>
            <div className="w-full bg-white shadow-sm rounded-sm border border-zinc-200 p-4 overflow-hidden">
              {data.type === 'quote' && (
                <div className="flex flex-col items-center justify-center text-center px-2 py-4">
                  <div className="text-[9px] italic font-serif text-zinc-600 leading-relaxed">
                    "{data.text}"
                  </div>
                  <div className="text-[7px] mt-2 font-medium text-zinc-400">
                    — {data.author}
                  </div>
                </div>
              )}
              {data.type === 'toc' && (
                <div className="space-y-2 font-serif">
                  <div className="text-[9px] font-bold border-b border-zinc-100 pb-1 mb-2">Table des Matières</div>
                  {data.items?.map((item: any, i: number) => (
                    <div key={i} className="flex items-end gap-1 text-[7px]">
                      <span className={item.isChapter ? 'font-bold' : ''}>{item.title}</span>
                      <div className="flex-1 border-b border-dotted border-zinc-300 mb-[2px]"></div>
                      <span>{item.page}</span>
                    </div>
                  ))}
                </div>
              )}
              {data.type === 'theoremList' && (
                <div className="grid grid-cols-2 gap-2">
                  {data.labels?.map((label: string, i: number) => (
                    <div key={i} className="px-2 py-1 bg-zinc-50 border border-zinc-100 rounded text-[7px] font-bold text-zinc-600">
                      {label}
                    </div>
                  ))}
                </div>
              )}
              {data.type === 'list' && (
                <div className="space-y-2">
                  {data.items?.map((item: any, i: number) => (
                    <div key={i} className="flex gap-2">
                      <span className="text-zinc-400 text-[9px]">{item.label}</span>
                      <div className="text-[8px] leading-tight">
                        <span className="font-bold">{item.label.includes('[') ? '' : item.label}</span> {item.content}
                      </div>
                    </div>
                  ))}
                </div>
              )}
              {data.type === 'figure' && (
                <div className="flex flex-col items-center py-2">
                  <div className="w-24 h-16 bg-zinc-100 border border-zinc-200 flex items-center justify-center rounded">
                    <span className="text-[7px] text-zinc-400 uppercase font-bold tracking-widest">Image</span>
                  </div>
                  <div className="mt-2 text-[7px] text-center text-zinc-500 font-serif italic">
                    {data.caption}
                  </div>
                </div>
              )}
              {data.type === 'preamble' && (
                <div className="bg-zinc-900 rounded p-2 font-mono text-[6px] text-emerald-400 overflow-hidden">
                  {data.packages?.map((pkg: string, i: number) => (
                    <div key={i}>\usepackage{`{${pkg}}`}</div>
                  ))}
                  <div className="mt-1 text-zinc-500">% Configuration...</div>
                </div>
              )}
            </div>
            <div className="space-y-2">
              <div className="h-2 w-full bg-zinc-100 rounded"></div>
              <div className="h-2 w-2/3 bg-zinc-100 rounded"></div>
            </div>
          </div>
        );

      case 'header':
      case 'footer':
        const isHeader = theme.category === 'header';
        return (
          <div className="w-[210px] h-[297px] bg-white shadow-lg rounded-sm relative border border-zinc-200 overflow-hidden flex flex-col">
            {isHeader && (
              <div className="p-4 space-y-1 relative z-10">
                {data.hasBackground && (
                  <div className="absolute inset-0 bg-zinc-50 -z-10"></div>
                )}
                <div className="flex justify-between items-center text-[8px] font-serif text-zinc-500">
                  <span>{data.leftText || 'Chapter 1'}</span>
                  <span className="flex-1 text-center">{data.centerText}</span>
                  <span>{data.rightText || '1'}</span>
                </div>
                {data.hasRule && <div className="h-[0.5px] bg-zinc-300"></div>}
                {data.hasDoubleRule && (
                  <div className="space-y-[1px]">
                    <div className="h-[0.5px] bg-zinc-900"></div>
                    <div className="h-[0.5px] bg-zinc-900"></div>
                  </div>
                )}
              </div>
            )}
            
            <div className="flex-1 p-8 space-y-3">
              <div className="h-2 w-full bg-zinc-50 rounded"></div>
              <div className="h-2 w-full bg-zinc-50 rounded"></div>
              <div className="h-2 w-3/4 bg-zinc-50 rounded"></div>
              <div className="h-2 w-full bg-zinc-50 rounded"></div>
              <div className="h-2 w-5/6 bg-zinc-50 rounded"></div>
              <div className="h-2 w-full bg-zinc-50 rounded"></div>
              <div className="h-2 w-full bg-zinc-50 rounded"></div>
              <div className="h-2 w-2/3 bg-zinc-50 rounded"></div>
            </div>

            {!isHeader && (
              <div className="p-4 space-y-1 relative z-10">
                {data.hasRule && <div className="h-[0.5px]" style={{ backgroundColor: data.accentColor || '#d1d5db' }}></div>}
                <div className="flex justify-between items-center text-[8px] font-serif text-zinc-500">
                  <span className="flex-1 text-left">{data.leftText || 'Institution Name'}</span>
                  <span className="flex-1 text-center">{data.centerText}</span>
                  <span className="flex-1 text-right">{data.rightText || 'Page 1'}</span>
                </div>
              </div>
            )}
          </div>
        );

      default:
        return <div className="text-zinc-300">No Preview Available</div>;
    }
  };

  return (
    <div 
      className="flex items-center justify-center w-full h-full"
      style={{ transform: `scale(${scale})` }}
    >
      {renderPreview()}
    </div>
  );
}
