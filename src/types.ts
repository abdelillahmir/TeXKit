export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export interface LatexTheme {
  id: string;
  title: string;
  category: 'box' | 'page' | 'title' | 'header' | 'footer' | 'math' | 'structure';
  description: string;
  code: string;
  previewType: 'css' | 'icon' | 'footer' | 'box' | 'page' | 'title' | 'math' | 'structure' | 'header';
  previewData?: any;
  difficulty: Difficulty;
  packages: string[];
}

export type Category = LatexTheme['category'] | 'all';
