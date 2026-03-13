import { LatexTheme } from '../types';

export const THEMES: LatexTheme[] = [
  {
    id: 'modern-box-1',
    title: 'Modern Blue Box',
    category: 'box',
    description: 'A clean, modern box using tcolorbox with a blue accent.',
    code: `\\usepackage[most]{tcolorbox}
\\newtcolorbox{modernbox}[1]{
  colback=blue!5!white,
  colframe=blue!75!black,
  fonttitle=\\bfseries,
  title=#1,
  arc=4pt,
  outer arc=4pt,
  boxrule=0.5pt,
  drop shadow
}`,
    previewType: 'css',
    previewData: { 
      bgColor: '#f0f7ff', 
      borderColor: '#1e40af', 
      titleColor: '#1e3a8a',
      title: 'Definition 1.1',
      content: 'Let $f$ be a continuous function on the interval $[a, b]$...'
    },
    difficulty: 'Beginner',
    packages: ['tcolorbox', 'xcolor']
  },
  {
    id: 'elegant-page-1',
    title: 'Elegant Page Border',
    category: 'page',
    description: 'A sophisticated page border design using tikz.',
    code: `\\usepackage{tikz}
\\usepackage[explicit]{titlesec}
\\usepackage{geometry}

\\geometry{margin=1in}

\\newcommand{\\MyPageBorder}{
  \\begin{tikzpicture}[remember picture,overlay]
    \\draw[line width=2pt, color=gray!30] 
      ([xshift=1cm,yshift=-1cm]current page.north west) 
      rectangle 
      ([xshift=-1cm,yshift=1cm]current page.south east);
  \\end{tikzpicture}
}`,
    previewType: 'css',
    previewData: {
      hasBorder: true,
      borderColor: '#d1d5db',
      borderWidth: '2px'
    },
    difficulty: 'Intermediate',
    packages: ['tikz', 'geometry']
  },
  {
    id: 'minimal-header',
    title: 'Minimalist Header',
    category: 'header',
    description: 'Simple and clean header with page number and section title.',
    code: `\\usepackage{fancyhdr}
\\pagestyle{fancy}
\\fancyhf{}
\\fancyhead[L]{\\leftmark}
\\fancyhead[R]{\\thepage}
\\renewcommand{\\headrulewidth}{0.4pt}`,
    previewType: 'css',
    previewData: {
      leftText: 'Chapter 1. Introduction',
      rightText: '12',
      hasRule: true
    },
    difficulty: 'Beginner',
    packages: ['fancyhdr']
  },
  {
    id: 'gradient-title',
    title: 'Modern Title Page',
    category: 'title',
    description: 'A bold title page with a structured layout.',
    code: `\\begin{titlepage}
  \\begin{center}
    \\vspace*{1cm}
    \\Huge\\textbf{Project Title}
    \\vspace{0.5cm}
    \\LARGE Subtitle or Description
    \\vfill
    \\line(1,0){400} \\\\
    [1cm]
    \\Large \\textbf{[Author Name]} \\\\
    \\normalsize Date
  \\end{center}
\\end{titlepage}`,
    previewType: 'css',
    previewData: {
      university: 'UNIVERSITY OF TECHNOLOGY',
      title: 'Deep Learning in Medical Imaging',
      subtitle: 'A Comprehensive Study on CNNs',
      author: '[Author Name]',
      date: 'June 2024'
    },
    difficulty: 'Beginner',
    packages: ['geometry']
  },
  {
    id: 'warning-box',
    title: 'Warning/Note Box',
    category: 'box',
    description: 'A highlighted box for warnings or important notes.',
    code: `\\newtcolorbox{warningbox}{
  colback=orange!5!white,
  colframe=orange!75!black,
  fonttitle=\\bfseries,
  title=Warning,
  left=10pt,
  right=10pt,
  top=10pt,
  bottom=10pt
}`,
    previewType: 'css',
    previewData: { 
      bgColor: '#fffaf0', 
      borderColor: '#c2410c', 
      titleColor: '#9a3412',
      title: 'Important Note',
      content: 'Please ensure all dependencies are installed before running the script.'
    },
    difficulty: 'Beginner',
    packages: ['tcolorbox']
  },
  {
    id: 'fancy-footer',
    title: 'Fancy Footer',
    category: 'footer',
    description: 'Footer with institution name and page numbering.',
    code: `\\fancyfoot[C]{[University Name] - PFE 2024}
\\fancyfoot[R]{\\thepage}
\\renewcommand{\\footrulewidth}{0.4pt}`,
    previewType: 'footer',
    previewData: {
      leftText: 'Institution Name',
      rightText: 'Page 1',
      accentColor: '#374151',
      hasRule: true
    },
    difficulty: 'Beginner',
    packages: ['fancyhdr']
  },
  {
    id: 'abstract-box',
    title: 'Abstract/Summary Box',
    category: 'box',
    description: 'A specialized box for the abstract or summary section.',
    code: `\\newtcolorbox{abstractbox}{
  colback=gray!5!white,
  colframe=gray!50!black,
  fonttitle=\\bfseries\\itshape,
  title=Abstract,
  enhanced,
  attach boxed title to top center={yshift=-2mm},
  boxed title style={colback=gray!50!black}
}`,
    previewType: 'css',
    previewData: { 
      bgColor: '#f9fafb', 
      borderColor: '#374151', 
      titleColor: '#111827',
      title: 'Abstract',
      content: 'This thesis explores the intersection of artificial intelligence and sustainable energy systems...',
      isAbstract: true
    },
    difficulty: 'Intermediate',
    packages: ['tcolorbox']
  },
  {
    id: 'chapter-style-1',
    title: 'Modern Chapter Header',
    category: 'page',
    description: 'A bold, modern style for chapter headings.',
    code: `\\usepackage{titlesec}
\\titleformat{\\chapter}[display]
  {\\normalfont\\huge\\bfseries}
  {\\filleft\\Large\\chaptertitlename\\ \\thechapter}
  {20pt}
  {\\Huge}
  [\\vspace{2ex}\\titlerule]`,
    previewType: 'css',
    previewData: {
      chapterNumber: '1',
      chapterTitle: 'Literature Review',
      hasRule: true
    },
    difficulty: 'Intermediate',
    packages: ['titlesec']
  },
  // BOXES
  {
    id: 'red-warning-box',
    title: 'Red Warning Box',
    category: 'box',
    description: 'A critical warning box using tcolorbox with red styling.',
    code: `\\newtcolorbox{warningbox}{
  colback=red!5!white,
  colframe=red!75!black,
  fonttitle=\\bfseries,
  title=Warning,
  arc=0pt,
  boxrule=1pt
}`,
    previewType: 'css',
    previewData: { bgColor: '#fef2f2', borderColor: '#b91c1c', titleColor: '#991b1b', title: 'Warning', content: 'This action is irreversible. Please proceed with caution.' },
    difficulty: 'Beginner',
    packages: ['tcolorbox']
  },
  {
    id: 'green-theorem-box',
    title: 'Green Theorem Box',
    category: 'box',
    description: 'A professional theorem box with green accents.',
    code: `\\newtcolorbox{theorembox}{
  colback=green!5!white,
  colframe=green!75!black,
  fonttitle=\\bfseries,
  title=Theorem 2.1,
  enhanced,
  drop shadow
}`,
    previewType: 'css',
    previewData: { bgColor: '#f0fdf4', borderColor: '#15803d', titleColor: '#166534', title: 'Theorem 2.1', content: 'For any right-angled triangle, the square of the hypotenuse is equal to...' },
    difficulty: 'Intermediate',
    packages: ['tcolorbox']
  },
  {
    id: 'yellow-remark-box',
    title: 'Yellow Remark Box',
    category: 'box',
    description: 'A soft yellow box for remarks or side notes.',
    code: `\\newtcolorbox{remarkbox}{
  colback=yellow!5!white,
  colframe=yellow!75!black,
  fonttitle=\\bfseries,
  title=Remark,
  leftrule=3pt
}`,
    previewType: 'css',
    previewData: { bgColor: '#fefce8', borderColor: '#a16207', titleColor: '#854d0e', title: 'Remark', content: 'Note that the constant $C$ depends only on the initial conditions.' },
    difficulty: 'Beginner',
    packages: ['tcolorbox']
  },
  {
    id: 'purple-example-box',
    title: 'Purple Example Box',
    category: 'box',
    description: 'A distinct purple box for examples.',
    code: `\\newtcolorbox{examplebox}{
  colback=purple!5!white,
  colframe=purple!75!black,
  fonttitle=\\bfseries,
  title=Example 3.2
}`,
    previewType: 'css',
    previewData: { bgColor: '#faf5ff', borderColor: '#7e22ce', titleColor: '#6b21a8', title: 'Example 3.2', content: 'Consider the following set of linear equations...' },
    difficulty: 'Beginner',
    packages: ['tcolorbox']
  },
  {
    id: 'gray-proposition-box',
    title: 'Gray Proposition Box',
    category: 'box',
    description: 'A neutral gray box for propositions.',
    code: `\\newtcolorbox{propbox}{
  colback=gray!5!white,
  colframe=gray!75!black,
  fonttitle=\\bfseries,
  title=Proposition
}`,
    previewType: 'css',
    previewData: { bgColor: '#f9fafb', borderColor: '#374151', titleColor: '#111827', title: 'Proposition', content: 'The mapping $T$ is a contraction if and only if...' },
    difficulty: 'Beginner',
    packages: ['tcolorbox']
  },
  {
    id: 'cyan-info-box',
    title: 'Cyan Info Box',
    category: 'box',
    description: 'A bright cyan box for general information.',
    code: `\\newtcolorbox{infobox}{
  colback=cyan!5!white,
  colframe=cyan!75!black,
  fonttitle=\\bfseries,
  title=Note
}`,
    previewType: 'css',
    previewData: { bgColor: '#ecfeff', borderColor: '#0e7490', titleColor: '#155e75', title: 'Note', content: 'Further details can be found in Appendix B.' },
    difficulty: 'Beginner',
    packages: ['tcolorbox']
  },
  {
    id: 'dark-definition-box',
    title: 'Dark Definition Box',
    category: 'box',
    description: 'A high-contrast dark box for definitions.',
    code: `\\newtcolorbox{darkbox}{
  colback=black!90!white,
  colframe=black,
  colupper=white,
  fonttitle=\\bfseries,
  title=Definition
}`,
    previewType: 'css',
    previewData: { bgColor: '#18181b', borderColor: '#000000', titleColor: '#ffffff', title: 'Definition', content: 'A set $S$ is said to be compact if every open cover has a finite subcover.' },
    difficulty: 'Intermediate',
    packages: ['tcolorbox']
  },
  {
    id: 'framed-proof-box',
    title: 'Framed Proof Box',
    category: 'box',
    description: 'A simple framed box for proofs.',
    code: `\\newtcolorbox{proofbox}{
  colback=white,
  colframe=black!30!white,
  fonttitle=\\bfseries\\itshape,
  title=Proof,
  after title={\\hfill\\square}
}`,
    previewType: 'css',
    previewData: { bgColor: '#ffffff', borderColor: '#d1d5db', titleColor: '#374151', title: 'Proof', content: 'By induction on $n$, we see that for $n=1$...' },
    difficulty: 'Beginner',
    packages: ['tcolorbox', 'amssymb']
  },
  // PAGE LAYOUTS
  {
    id: 'double-column-layout',
    title: 'Double Column Layout',
    category: 'page',
    description: 'Standard two-column page layout for papers.',
    code: `\\documentclass[twocolumn]{article}
\\usepackage{lipsum}
\\begin{document}
\\maketitle
\\lipsum[1-10]
\\end{document}`,
    previewType: 'css',
    previewData: { isDoubleColumn: true, chapterTitle: 'Research Findings' },
    difficulty: 'Intermediate',
    packages: ['lipsum']
  },
  {
    id: 'watermark-bg',
    title: 'Watermark Background',
    category: 'page',
    description: 'Adds a faint watermark to every page.',
    code: `\\usepackage{draftwatermark}
\\SetWatermarkText{CONFIDENTIAL}
\\SetWatermarkScale{1}`,
    previewType: 'css',
    previewData: { hasWatermark: true, watermarkText: 'CONFIDENTIAL' },
    difficulty: 'Intermediate',
    packages: ['draftwatermark']
  },
  {
    id: 'colored-chapter-page',
    title: 'Colored Chapter Page',
    category: 'page',
    description: 'Full page chapter header with a colored top bar.',
    code: `\\usepackage{xcolor}
\\usepackage{titlesec}
\\titleformat{\\chapter}[display]
  {\\fill\\Huge\\bfseries\\color{white}}
  {}
  {0pt}
  {\\begin{tcolorbox}[colback=blue!70!black,arc=0pt,outer arc=0pt,boxrule=0pt]
   \\chaptertitlename\\ \\thechapter\\vfill #1\\end{tcolorbox}}`,
    previewType: 'css',
    previewData: { hasColoredTopBar: true, topBarColor: '#1e3a8a', chapterNumber: '2', chapterTitle: 'Methodology' },
    difficulty: 'Advanced',
    packages: ['xcolor', 'titlesec', 'tcolorbox']
  },
  {
    id: 'lined-header-sep',
    title: 'Lined Header Separator',
    category: 'page',
    description: 'A clean horizontal rule under the header.',
    code: `\\usepackage{fancyhdr}
\\pagestyle{fancy}
\\renewcommand{\\headrulewidth}{1pt}`,
    previewType: 'css',
    previewData: { chapterTitle: 'Results', hasRule: true },
    difficulty: 'Beginner',
    packages: ['fancyhdr']
  },
  {
    id: 'margin-notes-layout',
    title: 'Margin Notes Layout',
    category: 'page',
    description: 'Layout with a wide margin for notes.',
    code: `\\usepackage{geometry}
\\geometry{marginparwidth=3cm, marginparsep=0.5cm, right=4cm}`,
    previewType: 'css',
    previewData: { hasMarginNotes: true, chapterTitle: 'Analysis' },
    difficulty: 'Intermediate',
    packages: ['geometry']
  },
  // TITLE PAGES
  {
    id: 'classic-uni-title',
    title: 'Classic University Title',
    category: 'title',
    description: 'Traditional university title page with logo placeholder.',
    code: `\\begin{titlepage}
  \\centering
  {\\scshape\\LARGE [University Name] \\par}
  \\vspace{1cm}
  {\\scshape\\Large Faculty of Science \\par}
  \\vspace{1.5cm}
  {\\huge\\bfseries Thesis Title \\par}
  \\vspace{2cm}
  {\\Large [Author Name] \\par}
  \\vfill
  {\\large \\today \\par}
\\end{titlepage}`,
    previewType: 'css',
    previewData: { university: '[University Name]', title: 'Quantum Computing', author: '[Author Name]', date: '2024' },
    difficulty: 'Beginner',
    packages: ['geometry']
  },
  {
    id: 'modern-minimal-title',
    title: 'Modern Minimalist Title',
    category: 'title',
    description: 'Clean, centered title with minimal elements.',
    code: `\\begin{titlepage}
  \\centering
  \\vspace*{5cm}
  {\\Huge\\bfseries My Project Title \\par}
  \\vspace{1cm}
  \\rule{0.4\\textwidth}{0.4pt} \\par
  \\vspace{1cm}
  {\\Large Subtitle of the project \\par}
\\end{titlepage}`,
    previewType: 'css',
    previewData: { title: 'Minimalist Design', subtitle: 'Less is More', hasRule: true },
    difficulty: 'Beginner',
    packages: ['geometry']
  },
  {
    id: 'two-color-title',
    title: 'Two-Color Title Page',
    category: 'title',
    description: 'Split background title page.',
    code: `\\usepackage{tikz}
\\begin{titlepage}
  \\begin{tikzpicture}[remember picture,overlay]
    \\fill[blue!90!black] (current page.north west) rectangle ([xshift=0.3\\paperwidth]current page.south west);
  \\end{tikzpicture}
  \\hspace{0.35\\paperwidth}
  \\begin{minipage}{0.6\\paperwidth}
    \\Huge\\bfseries Title
  \\end{minipage}
\\end{titlepage}`,
    previewType: 'css',
    previewData: { isSplit: true, leftBgColor: '#1e3a8a', title: 'Split Layout', author: '[Author Name]' },
    difficulty: 'Advanced',
    packages: ['tikz']
  },
  {
    id: 'algerian-uni-title',
    title: 'Algerian University Style',
    category: 'title',
    description: 'Standard layout for Algerian universities with top banner.',
    code: `\\begin{titlepage}
  \\begin{center}
    \\textbf{REPUBLIQUE ALGERIENNE DEMOCRATIQUE ET POPULAIRE} \\\\
    \\textbf{MINISTERE DE L'ENSEIGNEMENT SUPERIEUR} \\\\
    \\vspace{1cm}
    \\textbf{[University Name]}
  \\end{center}
\\end{titlepage}`,
    previewType: 'css',
    previewData: { hasBanner: true, bannerColor: '#065f46', university: '[University Name]', title: 'PFE Project', author: '[Author Name]' },
    difficulty: 'Beginner',
    packages: ['geometry']
  },
  {
    id: 'elegant-bordered-title',
    title: 'Elegant Bordered Title',
    category: 'title',
    description: 'Title page with a decorative double border.',
    code: `\\usepackage{tikz}
\\begin{titlepage}
  \\begin{tikzpicture}[remember picture,overlay]
    \\draw[line width=1pt] ([xshift=1cm,yshift=-1cm]current page.north west) rectangle ([xshift=-1cm,yshift=1cm]current page.south east);
    \\draw[line width=2pt] ([xshift=1.2cm,yshift=-1.2cm]current page.north west) rectangle ([xshift=-1.2cm,yshift=1.2cm]current page.south east);
  \\end{tikzpicture}
\\end{titlepage}`,
    previewType: 'css',
    previewData: { hasBorder: true, title: 'Bordered Elegance', author: '[Author Name]' },
    difficulty: 'Intermediate',
    packages: ['tikz']
  },
  // HEADERS
  {
    id: 'chapter-name-header',
    title: 'Chapter Name Header',
    category: 'header',
    description: 'Shows chapter number and name on the right.',
    code: `\\fancyhead[R]{\\thechapter. \\leftmark}`,
    previewType: 'css',
    previewData: { rightText: '1. Introduction', hasRule: true },
    difficulty: 'Beginner',
    packages: ['fancyhdr']
  },
  {
    id: 'double-line-header',
    title: 'Double Line Header',
    category: 'header',
    description: 'Two rules sandwiching the header text.',
    code: `\\fancyhead[C]{
  \\rule{\\textwidth}{0.4pt} \\\\
  \\vspace{2pt}
  My Header Text \\\\
  \\rule{\\textwidth}{0.4pt}
}`,
    previewType: 'css',
    previewData: { leftText: 'Double Rule', rightText: 'v1.0', hasRule: true },
    difficulty: 'Intermediate',
    packages: ['fancyhdr']
  },
  {
    id: 'colored-band-header',
    title: 'Colored Band Header',
    category: 'header',
    description: 'Colored bar with white text in header.',
    code: `\\fancyhead[C]{\\colorbox{blue}{\\makebox[\\textwidth]{\\color{white}Header Text}}}`,
    previewType: 'css',
    previewData: { leftText: 'Colored Band', rightText: 'PFE', hasRule: true },
    difficulty: 'Intermediate',
    packages: ['fancyhdr', 'xcolor']
  },
  // FOOTERS
  {
    id: 'page-dots-footer',
    title: 'Page Number with Dots',
    category: 'footer',
    description: 'Footer with dots leading to the page number.',
    code: `\\fancyfoot[C]{\\dotfill \\thepage \\dotfill}`,
    previewType: 'footer',
    previewData: {
      leftText: 'Institution Name',
      rightText: 'Page 1',
      accentColor: '#374151'
    },
    difficulty: 'Beginner',
    packages: ['fancyhdr']
  },
  {
    id: 'gradient-line-footer',
    title: 'Gradient Line Footer',
    category: 'footer',
    description: 'Footer with a rule that fades out.',
    code: `\\usepackage{tikz}
\\fancyfoot[C]{
  \\begin{tikzpicture}
    \\shade[left color=white,right color=black] (0,0) rectangle (\\textwidth,0.01);
  \\end{tikzpicture} \\\\
  \\thepage
}`,
    previewType: 'footer',
    previewData: {
      leftText: 'Institution Name',
      rightText: 'Page 1',
      accentColor: '#374151',
      hasRule: true
    },
    difficulty: 'Advanced',
    packages: ['fancyhdr', 'tikz']
  },
  {
    id: 'inst-name-footer',
    title: 'Institution Name Footer',
    category: 'footer',
    description: 'Formal footer with institution name.',
    code: `\\fancyfoot[L]{Department of Computer Science}
\\fancyfoot[R]{\\thepage}`,
    previewType: 'footer',
    previewData: { leftText: 'Dept. of Computer Science', rightText: 'Page 5' },
    difficulty: 'Beginner',
    packages: ['fancyhdr']
  },
  {
    id: 'fuchsia-def-box',
    title: 'Fuchsia Definition Box (PFE Style)',
    category: 'box',
    description: 'The exact tcolorbox style used for definitions in Algerian university PFEs — fuchsia/pink frame with light pink background.',
    code: `\\usepackage{tcolorbox}
\\begin{tcolorbox}[colback=Fuchsia!5!white, colframe=Fuchsia!75!black]
\\begin{defi}
Une fonction de hachage $H$ accepte un bloc de données de longueur variable $M$ en entrée et produit une valeur de hachage de taille fixe $h = H(M)$.
\\end{defi}
\\end{tcolorbox}`,
    previewType: 'css',
    previewData: { 
      bgColor: '#FDF2F8', 
      borderColor: '#CC2281', 
      title: 'Définition 1.1',
      content: 'Une fonction $H$ accepte une entrée $M$ et produit $h = H(M)$.'
    },
    difficulty: 'Intermediate',
    packages: ['tcolorbox', 'xcolor']
  },
  {
    id: 'purple-expl-box',
    title: 'Purple Example Box (PFE Style)',
    category: 'box',
    description: 'Used for examples in the PFE — purple frame with light purple background.',
    code: `\\begin{tcolorbox}[colback=purple!5!white, colframe=purple!75!black]
\\begin{expl}
MD5 est l'une des fonctions de hachage les plus courantes. Le message est complété pour garantir que sa longueur est un multiple de 512 bits.
\\end{expl}
\\end{tcolorbox}`,
    previewType: 'css',
    previewData: { 
      bgColor: '#F5F3FF', 
      borderColor: '#7B2FBE', 
      title: 'Exemple 1.1',
      content: 'MD5 est l\'une des fonctions de hachage les plus courantes.'
    },
    difficulty: 'Intermediate',
    packages: ['tcolorbox']
  },
  {
    id: 'violet-rem-box',
    title: 'Violet Remark Box (PFE Style)',
    category: 'box',
    description: 'Used for remarks and notes — violet frame with soft violet background.',
    code: `\\begin{tcolorbox}[colback=violet!5!white, colframe=violet!75!black]
\\begin{rem}
La différence entre la résistance à la seconde pré-image et la résistance aux collisions est que le premier protège un document spécifique existant.
\\end{rem}
\\end{tcolorbox}`,
    previewType: 'css',
    previewData: { 
      bgColor: '#F5F3FF', 
      borderColor: '#8B00FF', 
      title: 'Remarque',
      content: 'La différence entre la résistance à la seconde pré-image et la résistance aux collisions...'
    },
    difficulty: 'Intermediate',
    packages: ['tcolorbox']
  },
  {
    id: 'standalone-info-box',
    title: 'Standalone tcolorbox Info Block',
    category: 'box',
    description: 'A standalone colored tcolorbox block without a theorem environment — used for important statements.',
    code: `\\begin{tcolorbox}[colback=Fuchsia!5!white, colframe=Fuchsia!75!black]
La signature électronique est un mécanisme analogue à la signature manuscrite permettant de garantir l'intégrité d'un document électronique.
\\end{tcolorbox}`,
    previewType: 'css',
    previewData: { 
      bgColor: '#FDF2F8', 
      borderColor: '#CC2281',
      content: 'La signature électronique est un mécanisme analogue à la signature manuscrite permettant de garantir l\'intégrité d\'un document électronique.'
    },
    difficulty: 'Beginner',
    packages: ['tcolorbox']
  },
  {
    id: 'custom-theorem-env',
    title: 'Custom Theorem Environment',
    category: 'math',
    description: 'Custom numbered theorem using \\newtheorem — the standard PFE math structure.',
    code: `\\newtheorem{theorem}{Théorème}
\\begin{theorem}
Soit $p$ un nombre premier, $q = (p-1)/2$ est également premier. Soit $h: \\mathbb{Z}_q^2 \\times \\mathbb{Z} \\to \\mathbb{Z}_p$ définie par $h(m) = \\alpha^{r_0} \\beta^{r_1} \\mod p$. Cette fonction est fortement résistante aux collisions.
\\end{theorem}`,
    previewType: 'css',
    previewData: {
      type: 'theorem',
      label: 'Théorème 1.1',
      content: 'Soit $p$ un nombre premier, $q = (p-1)/2$ est également premier. Soit $h(m) = \\alpha^{r_0} \\beta^{r_1} \\mod p$.'
    },
    difficulty: 'Intermediate',
    packages: ['amsmath', 'amssymb', 'amsthm']
  },
  {
    id: 'numbered-equation',
    title: 'Numbered Equation Block',
    category: 'math',
    description: 'Standard LaTeX equation environment for numbered display math — used throughout the PFE.',
    code: `\\begin{equation}
    h = H(M)
\\label{eq:hash}
\\end{equation}
\\begin{equation}
    \\text{Merkle Root} = H(H(T_1, T_2), H(T_3, T_4))
\\end{equation}`,
    previewType: 'css',
    previewData: {
      type: 'equation',
      equations: [
        { text: 'h = H(M)', num: '1' },
        { text: 'Merkle Root = H(H(T₁, T₂), H(T₃, T₄))', num: '2' }
      ]
    },
    difficulty: 'Beginner',
    packages: ['amsmath']
  },
  {
    id: 'gathered-math',
    title: 'Gathered Multi-line Math',
    category: 'math',
    description: 'Multi-line math using gathered/array environments — used for modular arithmetic proofs.',
    code: `\\begin{equation}
\\begin{gathered}
    ac \\equiv bd \\pmod{m} \\\\
    a \\cdot c \\equiv b \\cdot d \\pmod{m}
\\end{gathered}
\\end{equation}`,
    previewType: 'css',
    previewData: {
      type: 'gathered',
      lines: [
        'ac ≡ bd (mod m)',
        'a · c ≡ b · d (mod m)'
      ]
    },
    difficulty: 'Intermediate',
    packages: ['amsmath']
  },
  {
    id: 'def-proof-pair',
    title: 'Definition + Proof tcolorbox Pair',
    category: 'math',
    description: 'The PFE pattern of a definition box followed by a proof — common in crypto math chapters.',
    code: `\\begin{tcolorbox}[colback=Fuchsia!5!white,colframe=Fuchsia!75!black]
\\begin{defi}
Une fonction $f: A \\to B$ est dite sans collisions s'il est impossible de trouver $(a, a') \\in A$ tels que $a \\neq a'$ et $f(a) = f(a')$.
\\end{defi}
\\end{tcolorbox}
\\begin{proof}
Supposons que pour $m = r_0 r_1$ and $m' = r_0' r_1'$, on ait $h(m) = h(m')$. Alors $\\alpha^{r_0-r_0'} = \\beta^{r_1'-r_1}$...
\\end{proof}`,
    previewType: 'css',
    previewData: {
      type: 'pair',
      boxTitle: 'Définition 1.2',
      boxContent: 'Une fonction $f$ est dite sans collisions s\'il est impossible de trouver $a \\neq a\'$ tels que $f(a) = f(a\')$.',
      boxBg: '#FDF2F8',
      boxFrame: '#CC2281',
      proofContent: 'Supposons que $h(m) = h(m\')$. Alors $\\alpha^{r_0-r_0\'} = \\beta^{r_1\'-r_1}$...'
    },
    difficulty: 'Advanced',
    packages: ['tcolorbox', 'amsmath', 'amsthm']
  },
  {
    id: 'chapter-quote',
    title: 'Chapter Opening Quote',
    category: 'structure',
    description: 'Centered inspirational quote at the chapter start — a common PFE stylistic choice.',
    code: `\\begin{center}
\\textit{"Cryptography is typically bypassed, not penetrated."}\\\\
--- [Author Name]
\\end{center}
\\vspace{0.4cm}`,
    previewType: 'css',
    previewData: {
      type: 'quote',
      text: 'Cryptography is typically bypassed, not penetrated.',
      author: '[Author Name]'
    },
    difficulty: 'Beginner',
    packages: []
  },
  {
    id: 'toc-chapter-entry',
    title: 'TOC Chapter Entry (tocchapter)',
    category: 'structure',
    description: 'Adding unnumbered chapters to the Table of Contents using \\addcontentsline — used for Intro, Conclusion, Bibliography.',
    code: `\\chapter*{Introduction}
\\addcontentsline{toc}{chapter}{Introduction}
% or with custom command:
\\newcommand{\\tocchapter}[1]{\\chapter*{#1}\\addcontentsline{toc}{chapter}{#1}}`,
    previewType: 'css',
    previewData: {
      type: 'toc',
      items: [
        { title: 'Introduction', page: '1', isChapter: true },
        { title: 'Chapitre 1: Fondamentaux', page: '3', isChapter: true },
        { title: 'Conclusion', page: '45', isChapter: true }
      ]
    },
    difficulty: 'Intermediate',
    packages: []
  },
  {
    id: 'theorem-commands-setup',
    title: 'Custom Theorem Commands Setup',
    category: 'structure',
    description: 'The full \\newtheorem block defining all environments used in an Algerian PFE: Définition, Théorème, Remarque, Lemme, Corollaire, Exemple, Proposition, Preuve, Notation.',
    code: `\\newtheorem{theorem}{Théorème}
\\newtheorem{acknowledgement}{Remerciements}
\\newtheorem{axiom}{Axiome}
\\newtheorem{coro}{Corollaire}
\\newtheorem{defi}{Définition}
\\newtheorem{expl}{Exemple}
\\newtheorem{lem}{Lemme}
\\newtheorem{propr}{Propriété}
\\newtheorem{nota}{Notation}
\\newtheorem{problem}{Problème}
\\newtheorem{prop}{Proposition}
\\newtheorem{rem}{Remarque}
\\newtheorem{sol}{Solution}`,
    previewType: 'css',
    previewData: {
      type: 'theoremList',
      labels: ['Définition', 'Théorème', 'Lemme', 'Corollaire', 'Remarque', 'Exemple', 'Proposition', 'Preuve']
    },
    difficulty: 'Intermediate',
    packages: ['amsthm']
  },
  {
    id: 'usthb-title-page',
    title: 'USTHB Title Page',
    category: 'title',
    description: 'The official Algerian USTHB university PFE title page with ministry header, faculty, logo placeholder, thesis type, and author block.',
    code: `\\begin{titlepage}
\\begin{center}
\\vspace*{-2.3cm}
Minist\\\`ere de l'Enseignement Sup\\'erieur et de la Recherche Scientifique\\\\
\\vspace{0.3cm}
[University Name]\\\\
Facult\\'e de Math\\'ematiques\\\\
\\vspace{1.2cm}
\\includegraphics[scale=0.4]{logo_usthb.jpg}\\\\
\\vspace{1cm}
{\\Large M\\'emoire de Licence}\\\\
\\vspace{0.2cm}
Alg\\\`ebre et Cryptographie\\\\
\\vspace{1cm}
\\begin{tabular}{c}
\\hline
\\Large L'Application des Fonctions de Hachage dans la Technologie de Blockchain\\\\
\\hline
\\end{tabular}\\\\
\\vspace{2cm}
Pr\\'esent\\'ee par: [Author 1] \\quad [Author 2]\\\\
\\vspace{0.8cm}
Encadr\\'ee par:\\\\
\\vspace{0.1cm}
[Supervisor Name]\\\\
\\vspace{2.8cm}
2024
\\end{center}
\\end{titlepage}`,
    previewType: 'css',
    previewData: {
      isUSTHB: true,
      ministry: "Ministère de l'Enseignement Supérieur et de la Recherche Scientifique",
      university: "[University Name]",
      faculty: "Faculté de Mathématiques",
      thesisType: "Mémoire de Licence",
      field: "Algèbre et Cryptographie",
      title: "L'Application des Fonctions de Hachage dans la Technologie de Blockchain",
      author: "[Author 1]    [Author 2]",
      supervisor: "[Supervisor Name]",
      date: "2024"
    },
    difficulty: 'Intermediate',
    packages: ['graphicx', 'geometry']
  },
  {
    id: 'custom-enumerate',
    title: 'Enumerate with Custom Labels',
    category: 'structure',
    description: 'Numbered enumerate list for steps/properties — used for blockchain verification steps and hash properties.',
    code: `\\begin{enumerate}
\\item[$\\bullet$] \\textbf{Résistance aux Collisions:} $H$ doit être sans collisions — il est pratiquement impossible de trouver $m \\neq m'$ avec $H(m) = H(m')$.
\\item[$\\bullet$] \\textbf{Résistance au Pré-image:} Étant donné $h$, il est impossible de trouver $m$ tel que $H(m) = h$.
\\item[$\\bullet$] \\textbf{Effet Avalanche:} Un changement d'un seul bit dans l'entrée entraîne un grand changement dans la sortie.
\\end{enumerate}`,
    previewType: 'css',
    previewData: {
      type: 'list',
      items: [
        { label: 'Résistance aux Collisions:', content: 'H doit être sans collisions.' },
        { label: 'Résistance au Pré-image:', content: 'Impossible de trouver m tel que H(m) = h.' },
        { label: 'Effet Avalanche:', content: 'Un changement d\'un bit entraîne un grand changement.' }
      ]
    },
    difficulty: 'Beginner',
    packages: ['enumitem']
  },
  {
    id: 'figure-float',
    title: 'Figure with Caption (figure[H])',
    category: 'structure',
    description: 'Standard figure environment using [H] placement from the float package — keeps figures exactly in place in the PFE.',
    code: `\\usepackage{float}
\\begin{figure}[H]
\\centering
\\includegraphics[scale=0.5]{blockchain.png}
\\caption{Structure des Blocs dans une Blockchain}
\\label{fig:blockchain}
\\end{figure}`,
    previewType: 'css',
    previewData: {
      type: 'figure',
      caption: 'Figure 2.1 — Structure des Blocs dans une Blockchain'
    },
    difficulty: 'Beginner',
    packages: ['float', 'graphicx']
  },
  {
    id: 'pfe-preamble',
    title: 'Preamble Packages (Full PFE Setup)',
    category: 'structure',
    description: 'The complete \\usepackage setup for an Algerian math PFE — includes AMS math, tcolorbox, float, inputenc, and theorem environments.',
    code: `\\documentclass[a4paper,12pt]{report}
\\usepackage[utf8]{inputenc}
\\usepackage[T1]{fontenc}
\\usepackage[french]{babel}
\\usepackage{amsmath, amssymb, amsfonts, amsbsy, amscd}
\\usepackage{tcolorbox}
\\usepackage{float}
\\usepackage{graphicx}
\\usepackage{geometry}
\\usepackage{fancyhdr}
\\geometry{a4paper, margin=2.5cm}
\\setcounter{tocdepth}{4}
\\setcounter{secnumdepth}{4}`,
    previewType: 'css',
    previewData: {
      type: 'preamble',
      packages: ['inputenc', 'fontenc', 'babel', 'amsmath', 'tcolorbox', 'float', 'geometry']
    },
    difficulty: 'Intermediate',
    packages: ['tcolorbox', 'amsmath', 'geometry', 'fancyhdr']
  },
  {
    id: 'colored-sidebar-box',
    title: 'Colored Side Bar Box',
    category: 'box',
    description: 'A box with a thick colored left border, perfect for side notes.',
    code: `\\newtcolorbox{sidebarbox}{
  colback=blue!5!white,
  colframe=blue!75!black,
  leftrule=4pt,
  arc=0pt,
  boxrule=0.5pt,
  title=Note
}`,
    previewType: 'box',
    previewData: { bgColor: '#f0f7ff', borderColor: '#1e40af', title: 'Note', hasSidebar: true },
    difficulty: 'Beginner',
    packages: ['tcolorbox']
  },
  {
    id: 'double-line-header-2',
    title: 'Double Line Header',
    category: 'header',
    description: 'A header with two horizontal lines for a classic look.',
    code: `\\usepackage{fancyhdr}
\\pagestyle{fancy}
\\fancyhead[L]{My Document}
\\fancyhead[R]{\\thepage}
\\renewcommand{\\headrulewidth}{1pt}
\\makeatletter
\\def\\headrule{{\\if@fancyplain\\let\\headrulewidth\\plainheadrulewidth\\fi
\\hrule\\@height\\headrulewidth\\@width\\headwidth\\vskip1pt
\\hrule\\@height\\headrulewidth\\@width\\headwidth\\vskip-\\headrulewidth\\vskip-1pt}}
\\makeatother`,
    previewType: 'header',
    previewData: { leftText: 'My Document', rightText: '1', hasDoubleRule: true },
    difficulty: 'Intermediate',
    packages: ['fancyhdr']
  },
  {
    id: 'gradient-title-page',
    title: 'Gradient Title Page',
    category: 'title',
    description: 'A modern title page with a subtle gradient background element.',
    code: `\\usepackage{tikz}
\\begin{titlepage}
  \\begin{tikzpicture}[remember picture,overlay]
    \\shade[top color=blue!20,bottom color=white] (current page.north west) rectangle (current page.south east);
  \\end{tikzpicture}
  \\centering
  \\vspace*{4cm}
  {\\Huge\\bfseries Thesis Title \\par}
  \\vspace{2cm}
  {\\Large Author Name \\par}
\\end{titlepage}`,
    previewType: 'title',
    previewData: { title: 'Gradient Thesis', author: 'Jane Doe', hasGradient: true, gradientColor: '#dbeafe' },
    difficulty: 'Advanced',
    packages: ['tikz']
  },
  {
    id: 'minimal-chapter-header',
    title: 'Minimal Chapter Header',
    category: 'page',
    description: 'A clean and minimal chapter header style.',
    code: `\\usepackage{titlesec}
\\titleformat{\\chapter}[hang]
  {\\huge\\bfseries}{\\thechapter.}{20pt}{\\huge}
\\titlespacing*{\\chapter}{0pt}{-20pt}{40pt}`,
    previewType: 'page',
    previewData: { chapterNumber: '1', chapterTitle: 'Introduction', isMinimal: true },
    difficulty: 'Beginner',
    packages: ['titlesec']
  },
  {
    id: 'two-column-layout-2',
    title: 'Two Column Layout',
    category: 'page',
    description: 'Standard academic two-column layout.',
    code: `\\documentclass[twocolumn]{article}
\\usepackage{lipsum}
\\begin{document}
\\section{Introduction}
\\lipsum[1-2]
\\end{document}`,
    previewType: 'page',
    previewData: { isDoubleColumn: true, chapterTitle: 'Research Paper' },
    difficulty: 'Beginner',
    packages: ['lipsum']
  },
  {
    id: 'elegant-theorem-box',
    title: 'Elegant Theorem Box',
    category: 'box',
    description: 'A sophisticated box for theorems with a small icon placeholder.',
    code: `\\newtcolorbox{eleganttheorem}{
  colback=white,
  colframe=gray!80!black,
  fonttitle=\\bfseries,
  title=Theorem,
  enhanced,
  attach boxed title to top left={xshift=3mm,yshift=-3mm,yshifttext=-1mm},
  boxed title style={colback=gray!80!black}
}`,
    previewType: 'box',
    previewData: { bgColor: '#ffffff', borderColor: '#1f2937', title: 'Theorem 1.1', isElegant: true },
    difficulty: 'Intermediate',
    packages: ['tcolorbox']
  },
  {
    id: 'modern-abstract-box',
    title: 'Modern Abstract Box',
    category: 'box',
    description: 'A clean, modern box for abstracts with rounded corners.',
    code: `\\newtcolorbox{modernabstract}{
  colback=zinc!5!white,
  colframe=zinc!80!black,
  arc=10pt,
  title=Abstract,
  fonttitle=\\bfseries
}`,
    previewType: 'box',
    previewData: { bgColor: '#f4f4f5', borderColor: '#27272a', title: 'Abstract', isModern: true },
    difficulty: 'Beginner',
    packages: ['tcolorbox']
  },
  {
    id: 'classic-bibliography',
    title: 'Classic Bibliography',
    category: 'structure',
    description: 'Standard bibliography setup using BibLaTeX.',
    code: `\\usepackage[style=numeric,sorting=none]{biblatex}
\\addbibresource{references.bib}
\\printbibliography[heading=bibintoc,title={References}]`,
    previewType: 'structure',
    previewData: { type: 'list', items: [{ label: '[1]', content: 'Knuth, D. E. (1984). The TeXbook.' }, { label: '[2]', content: 'Lamport, L. (1994). LaTeX: A Document Preparation System.' }] },
    difficulty: 'Intermediate',
    packages: ['biblatex']
  },
  {
    id: 'conference-poster-header',
    title: 'Conference Poster Header',
    category: 'header',
    description: 'Large, bold header suitable for academic posters.',
    code: `\\begin{center}
  {\\Huge\\bfseries Poster Title \\par}
  \\vspace{0.5cm}
  {\\Large Author 1, Author 2, Author 3 \\par}
  \\vspace{0.3cm}
  {\\large Institution Name \\par}
\\end{center}`,
    previewType: 'header',
    previewData: { centerText: 'Poster Title', rightText: 'Authors', isPoster: true },
    difficulty: 'Beginner',
    packages: []
  },
  {
    id: 'arabic-rtl-title',
    title: 'Arabic RTL Title Page',
    category: 'title',
    description: 'Title page layout for Right-to-Left languages like Arabic.',
    code: `\\usepackage[utf8]{inputenc}
\\usepackage[arabic,french,english]{babel}
\\begin{titlepage}
  \\begin{center}
    \\Huge\\textbf{عنوان المشروع} \\\\
    \\vspace{1cm}
    \\Large اسم المؤلف
  \\end{center}
\\end{titlepage}`,
    previewType: 'title',
    previewData: { title: 'عنوان المشروع', author: 'اسم المؤلف', isRTL: true },
    difficulty: 'Intermediate',
    packages: ['babel']
  },
  {
    id: 'shadow-box-theme',
    title: 'Shadow Box',
    category: 'box',
    description: 'A box with a soft drop shadow for emphasis.',
    code: `\\newtcolorbox{shadowbox}{
  colback=white,
  colframe=black!10!white,
  enhanced,
  drop shadow,
  boxrule=0.5pt
}`,
    previewType: 'box',
    previewData: { bgColor: '#ffffff', borderColor: '#e5e7eb', hasShadow: true },
    difficulty: 'Intermediate',
    packages: ['tcolorbox']
  },
  {
    id: 'dashed-border-box',
    title: 'Dashed Border Box',
    category: 'box',
    description: 'A box with a dashed border, useful for optional content.',
    code: `\\newtcolorbox{dashedbox}{
  colback=white,
  colframe=black!30!white,
  borderline={0.5pt}{0pt}{dashed},
  boxrule=0pt
}`,
    previewType: 'box',
    previewData: { bgColor: '#ffffff', borderColor: '#9ca3af', isDashed: true },
    difficulty: 'Intermediate',
    packages: ['tcolorbox']
  },
  {
    id: 'glossy-header',
    title: 'Glossy Header',
    category: 'header',
    description: 'A header with a subtle gradient background.',
    code: `\\usepackage{fancyhdr}
\\usepackage{tikz}
\\fancyhead[C]{
  \\begin{tikzpicture}[remember picture,overlay]
    \\fill[gray!10] (current page.north west) rectangle ([yshift=-2cm]current page.north east);
  \\end{tikzpicture}
  Header Text
}`,
    previewType: 'header',
    previewData: { centerText: 'Glossy Header', hasBackground: true },
    difficulty: 'Advanced',
    packages: ['fancyhdr', 'tikz']
  },
  {
    id: 'simple-page-number-footer',
    title: 'Simple Page Number Footer',
    category: 'footer',
    description: 'Minimalist footer showing only the page number.',
    code: `\\fancyfoot[C]{\\thepage}`,
    previewType: 'footer',
    previewData: { rightText: 'Page 1', isMinimal: true },
    difficulty: 'Beginner',
    packages: ['fancyhdr']
  },
  {
    id: 'social-icons-footer',
    title: 'Social Icons Footer',
    category: 'footer',
    description: 'Footer with placeholders for social media or contact icons.',
    code: `\\usepackage{fontawesome5}
\\fancyfoot[L]{\\faEnvelope\\ info@example.com}
\\fancyfoot[R]{\\faGithub\\ github.com/user}`,
    previewType: 'footer',
    previewData: { leftText: '✉ info@example.com', rightText: '🔗 github.com/user' },
    difficulty: 'Intermediate',
    packages: ['fancyhdr', 'fontawesome5']
  },
  {
    id: 'boxed-chapter-title',
    title: 'Boxed Chapter Title',
    category: 'page',
    description: 'Chapter title enclosed in a stylish box.',
    code: `\\usepackage{titlesec}
\\titleformat{\\chapter}[display]
  {\\normalfont\\huge\\bfseries}
  {\\tcolorbox[colback=black,coltext=white,boxrule=0pt,arc=0pt,auto outer arc,width=2cm,center] \\Large\\chaptertitlename\\ \\thechapter \\endtcolorbox}
  {20pt}
  {\\Huge}`,
    previewType: 'page',
    previewData: { chapterNumber: '1', chapterTitle: 'Introduction', isBoxed: true },
    difficulty: 'Advanced',
    packages: ['titlesec', 'tcolorbox']
  },
  {
    id: 'full-page-image-title',
    title: 'Full Page Image Title',
    category: 'title',
    description: 'Title page with a full-page background image placeholder.',
    code: `\\usepackage{wallpaper}
\\begin{titlepage}
  \\CenterWallPaper{1}{background.jpg}
  \\centering
  \\vspace*{10cm}
  {\\Huge\\color{white}\\bfseries Project Title \\par}
\\end{titlepage}`,
    previewType: 'title',
    previewData: { title: 'Visual Project', hasBackgroundImage: true },
    difficulty: 'Intermediate',
    packages: ['wallpaper']
  },
  {
    id: 'compact-list-structure',
    title: 'Compact List Structure',
    category: 'structure',
    description: 'A compact list style for dense information.',
    code: `\\usepackage{enumitem}
\\setlist[itemize]{noitemsep, topsep=0pt}`,
    previewType: 'structure',
    previewData: { type: 'list', items: [{ label: '•', content: 'Item 1' }, { label: '•', content: 'Item 2' }, { label: '•', content: 'Item 3' }] },
    difficulty: 'Beginner',
    packages: ['enumitem']
  },
  {
    id: 'multi-author-title',
    title: 'Multi-Author Title Page',
    category: 'title',
    description: 'Title page designed for multiple authors and affiliations.',
    code: `\\usepackage{authblk}
\\title{Collaborative Research}
\\author[1]{Author A}
\\author[2]{Author B}
\\affil[1]{University X}
\\affil[2]{University Y}`,
    previewType: 'title',
    previewData: { title: 'Collaborative Research', author: 'Author A & Author B', hasAffiliations: true },
    difficulty: 'Intermediate',
    packages: ['authblk']
  },
  {
    id: 'clean-appendix-style',
    title: 'Clean Appendix Style',
    category: 'page',
    description: 'A clean style for appendix sections.',
    code: `\\appendix
\\chapter{Supplementary Data}
\\lipsum[1]`,
    previewType: 'page',
    previewData: { chapterNumber: 'A', chapterTitle: 'Supplementary Data', isAppendix: true },
    difficulty: 'Beginner',
    packages: ['lipsum']
  }
];
