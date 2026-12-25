import React from 'react';
import { ArrowUp, Heart, Code2 } from 'lucide-react';
import { personalData } from '../data';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white border-t border-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-7xl 2xl:max-w-[1500px] mx-auto px-4 sm:px-8 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-indigo-600 text-white">
            <Code2 className="w-3.5 h-3.5" />
          </div>
          <span className="font-bold text-gray-900 tracking-tight">
            Aditya<span className="text-indigo-600">.</span>
          </span>
         
        </div>

        <div className="flex items-center gap-6 text-xs text-gray-500">
          <span>Engineered with React & Tailwind CSS</span>
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 p-2 rounded-full border border-gray-200 text-gray-600 hover:text-indigo-600 hover:border-indigo-200 hover:bg-indigo-50/50 transition-colors"
            aria-label="Back to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
