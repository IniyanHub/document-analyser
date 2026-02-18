import React from 'react';
import { X, Upload, BrainCircuit, FileText, CheckCircle2 } from 'lucide-react';

interface HowItWorksProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HowItWorks: React.FC<HowItWorksProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const steps = [
    {
      icon: <Upload className="w-6 h-6 text-white" />,
      color: "bg-blue-500",
      title: "1. Upload Document",
      desc: "Upload a PDF, Image, or paste text from any legal document (Contract, Notice, Govt Order)."
    },
    {
      icon: <BrainCircuit className="w-6 h-6 text-white" />,
      color: "bg-purple-500",
      title: "2. AI Analysis",
      desc: "Our advanced AI scans the document, detects the language, and identifies key legal clauses instantly."
    },
    {
      icon: <FileText className="w-6 h-6 text-white" />,
      color: "bg-indigo-500",
      title: "3. Get Summary",
      desc: "Receive a simple, jargon-free summary with explained terms, obligations, and risks."
    },
    {
      icon: <CheckCircle2 className="w-6 h-6 text-white" />,
      color: "bg-emerald-500",
      title: "4. Take Action",
      desc: "Follow the recommended next steps to handle the legal situation effectively."
    }
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />
      
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl z-10 relative overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-slate-900">How it Works</h2>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-full transition text-slate-400 hover:text-slate-600"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-8">
            <div className="grid md:grid-cols-2 gap-8 relative">
                {/* Connecting Line (Desktop) */}
                <div className="hidden md:block absolute top-8 left-8 right-8 h-0.5 bg-slate-100 -z-10"></div>
                
                {steps.map((step, idx) => (
                    <div key={idx} className="flex flex-col items-center text-center group">
                        <div className={`${step.color} w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg mb-4 transform group-hover:scale-110 transition duration-300`}>
                            {step.icon}
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 mb-2">{step.title}</h3>
                        <p className="text-slate-600 text-sm leading-relaxed">{step.desc}</p>
                    </div>
                ))}
            </div>

            <div className="mt-10 p-4 bg-amber-50 rounded-xl border border-amber-100 text-amber-800 text-sm flex gap-3">
                <div className="mt-0.5 font-bold">Note:</div>
                <p>
                    Document Analyser supports multiple Indian languages including Hindi, Tamil, Telugu, and Marathi. 
                    It is designed for informational purposes and should not replace professional legal counsel.
                </p>
            </div>
        </div>
        
        <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-end">
            <button 
                onClick={onClose}
                className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition"
            >
                Got it
            </button>
        </div>
      </div>
    </div>
  );
};