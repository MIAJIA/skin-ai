import React from 'react';
import { Language } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  language: Language;
  setLanguage: (lang: Language) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, language, setLanguage }) => {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-stone-50 text-stone-800 selection:bg-stone-200">
      <header className="py-6 px-6 border-b border-stone-200 bg-white/50 backdrop-blur-sm sticky top-0 z-10 no-print">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-stone-800"></div>
            <h1 className="text-xl font-serif font-light tracking-wide">styla <span className="text-stone-400">skin-ai</span></h1>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setLanguage(language === 'en' ? 'zh' : 'en')}
              className="text-xs font-medium px-3 py-1 rounded border border-stone-200 hover:bg-stone-100 transition-colors"
            >
              <span className={language === 'en' ? 'text-stone-900 font-bold' : 'text-stone-400'}>EN</span>
              <span className="text-stone-300 mx-1">|</span>
              <span className={language === 'zh' ? 'text-stone-900 font-bold' : 'text-stone-400'}>中</span>
            </button>
            <div className="text-xs font-medium text-stone-400 uppercase tracking-widest hidden sm:block">
              Beta
            </div>
          </div>
        </div>
      </header>

      <main className="flex-grow w-full max-w-4xl mx-auto px-4 sm:px-6 py-8">
        {children}
      </main>

      <footer className="py-8 text-center text-stone-400 text-sm border-t border-stone-200 mt-12 no-print">
        <p>&copy; {new Date().getFullYear()} Styla Skin-AI. Minimum Effective Dose.</p>
      </footer>
    </div>
  );
};