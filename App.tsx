import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { FileUpload } from './components/FileUpload';
import { AnalysisDisplay } from './components/AnalysisDisplay';
import { HistoryModal } from './components/HistoryModal';
import { HowItWorks } from './components/HowItWorks';
import { AnalysisResult, HistoryItem } from './types';
import { analyzeDocument } from './services/geminiService';
import { BrainCircuit } from 'lucide-react';

const App: React.FC = () => {
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  
  // Modal States
  const [showHistory, setShowHistory] = useState(false);
  const [showHowItWorks, setShowHowItWorks] = useState(false);
  
  // History State
  const [history, setHistory] = useState<HistoryItem[]>([]);

  // Load history from localStorage on mount
  useEffect(() => {
    const savedHistory = localStorage.getItem('document_analyser_history');
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory));
      } catch (e) {
        console.error("Failed to parse history", e);
      }
    }
  }, []);

  const saveToHistory = (newResult: AnalysisResult, label: string) => {
    const newItem: HistoryItem = {
      id: Date.now().toString(),
      timestamp: Date.now(),
      label: label,
      result: newResult
    };
    
    const updatedHistory = [newItem, ...history];
    setHistory(updatedHistory);
    localStorage.setItem('document_analyser_history', JSON.stringify(updatedHistory));
  };

  const clearHistory = () => {
    if (window.confirm("Are you sure you want to clear your analysis history?")) {
        setHistory([]);
        localStorage.removeItem('document_analyser_history');
    }
  };

  const handleAnalysis = async (input: { mimeType: string; data: string; fileName?: string } | { text: string }) => {
    setAnalyzing(true);
    setError(null);
    try {
      const data = await analyzeDocument(input);
      setResult(data);
      
      // Determine label for history
      let label = "Text Snippet Analysis";
      if ('fileName' in input && input.fileName) {
        label = input.fileName;
      } else if ('text' in input) {
        const textPreview = input.text.slice(0, 30).replace(/\n/g, ' ');
        label = `Text: ${textPreview}...`;
      }
      
      saveToHistory(data, label);

    } catch (err: any) {
      setError("We encountered an issue analyzing the document. Please try again or check your API key.");
      console.error(err);
    } finally {
      setAnalyzing(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setError(null);
  };

  const restoreHistoryItem = (item: HistoryItem) => {
    setResult(item.result);
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      <Header 
        onShowHistory={() => setShowHistory(true)}
        onShowHowItWorks={() => setShowHowItWorks(true)}
      />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {!result && (
          <div className="text-center mb-12 animate-fade-in-up">
            <div className="inline-flex items-center justify-center p-3 bg-indigo-100 rounded-2xl mb-6 transform rotate-3">
                 <BrainCircuit className="w-10 h-10 text-indigo-600" />
            </div>
            <h2 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">
              Legal Documents, <span className="text-indigo-600">Simplified.</span>
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Upload contracts, notices, or court orders in any Indian language. 
              Get instant summaries, clause breakdowns, and actionable advice.
            </p>
            <div className="mt-6">
                <button 
                    onClick={() => setShowHowItWorks(true)}
                    className="text-indigo-600 font-medium hover:underline flex items-center gap-1 mx-auto"
                >
                    Learn how it works &rarr;
                </button>
            </div>
          </div>
        )}

        {error && (
            <div className="mb-8 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-center gap-2" role="alert">
                <span className="font-bold">Error:</span> {error}
            </div>
        )}

        {!result ? (
          <FileUpload onAnalyze={handleAnalysis} isAnalyzing={analyzing} />
        ) : (
          <AnalysisDisplay result={result} onReset={handleReset} />
        )}
      </main>
      
      <footer className="bg-white border-t border-slate-200 mt-auto">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 text-sm">© 2024 Document Analyser. Free tool for citizen empowerment.</p>
            <div className="flex gap-4 text-sm text-slate-400">
                <a href="#" className="hover:text-indigo-600">Privacy Policy</a>
                <a href="#" className="hover:text-indigo-600">Terms of Use</a>
            </div>
        </div>
      </footer>

      {/* Modals */}
      <HistoryModal 
        isOpen={showHistory} 
        onClose={() => setShowHistory(false)} 
        history={history}
        onSelect={restoreHistoryItem}
        onClear={clearHistory}
      />
      
      <HowItWorks 
        isOpen={showHowItWorks} 
        onClose={() => setShowHowItWorks(false)} 
      />

    </div>
  );
};

export default App;