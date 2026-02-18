import React from 'react';
import { History, HelpCircle } from 'lucide-react';

interface HeaderProps {
  onShowHistory: () => void;
  onShowHowItWorks: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onShowHistory, onShowHowItWorks }) => {
  return (
    <header className="bg-indigo-900 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => window.location.reload()}>
          <div className="bg-white p-1 rounded-lg h-12 w-12 flex items-center justify-center overflow-hidden">
             {/* Tamil Nadu Government Emblem */}
             <img 
                src="https://upload.wikimedia.org/wikipedia/commons/8/81/TamilNadu_Logo.svg" 
                alt="Tamil Nadu Government Emblem" 
                className="h-full w-auto object-contain"
             />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">Document Analyser</h1>
            <p className="text-xs text-indigo-200">Legal AI Assistant for India</p>
          </div>
        </div>
        
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
          <button onClick={onShowHowItWorks} className="flex items-center gap-2 hover:text-indigo-200 transition">
            <HelpCircle className="w-4 h-4" />
            How it Works
          </button>
          
          <button 
            onClick={onShowHistory}
            className="flex items-center gap-2 bg-indigo-800 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition shadow-sm border border-indigo-700"
          >
            <History className="w-4 h-4" />
            History
          </button>
        </nav>

        {/* Mobile menu simple version */}
        <div className="md:hidden flex items-center gap-4">
             <button onClick={onShowHistory} className="p-2 hover:bg-indigo-800 rounded-lg">
                <History className="w-5 h-5" />
             </button>
        </div>
      </div>
    </header>
  );
};