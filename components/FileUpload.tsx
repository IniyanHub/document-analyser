import React, { useState } from 'react';
import { Upload, FileText, AlertCircle } from 'lucide-react';

interface FileUploadProps {
  onAnalyze: (data: { mimeType: string; data: string; fileName?: string } | { text: string }) => void;
  isAnalyzing: boolean;
}

export const FileUpload: React.FC<FileUploadProps> = ({ onAnalyze, isAnalyzing }) => {
  const [activeTab, setActiveTab] = useState<'upload' | 'paste'>('upload');
  const [textInput, setTextInput] = useState('');

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) { // 10MB limit
      alert("File is too large. Max 10MB.");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
        const base64String = reader.result as string;
        // Remove data URL prefix (e.g., "data:image/jpeg;base64,")
        const base64Data = base64String.split(',')[1];
        
        onAnalyze({
            mimeType: file.type,
            data: base64Data,
            fileName: file.name
        });
    };
    reader.readAsDataURL(file);
  };

  const handleTextSubmit = () => {
    if (!textInput.trim()) return;
    onAnalyze({ text: textInput });
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="flex border-b border-slate-200">
        <button
          onClick={() => setActiveTab('upload')}
          className={`flex-1 py-4 text-sm font-medium text-center transition ${
            activeTab === 'upload' 
              ? 'bg-indigo-50 text-indigo-700 border-b-2 border-indigo-600' 
              : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
          }`}
        >
          <div className="flex items-center justify-center gap-2">
            <Upload className="w-4 h-4" />
            Upload Document
          </div>
        </button>
        <button
          onClick={() => setActiveTab('paste')}
          className={`flex-1 py-4 text-sm font-medium text-center transition ${
            activeTab === 'paste' 
              ? 'bg-indigo-50 text-indigo-700 border-b-2 border-indigo-600' 
              : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
          }`}
        >
           <div className="flex items-center justify-center gap-2">
            <FileText className="w-4 h-4" />
            Paste Text
          </div>
        </button>
      </div>

      <div className="p-6 md:p-8">
        {activeTab === 'upload' ? (
          <div className="flex flex-col items-center justify-center border-2 border-dashed border-slate-300 rounded-xl bg-slate-50 hover:bg-slate-100 transition p-10 relative">
            {isAnalyzing ? (
                 <div className="flex flex-col items-center animate-pulse">
                    <div className="h-12 w-12 bg-indigo-200 rounded-full mb-4"></div>
                    <p className="text-indigo-800 font-medium">Analyzing document...</p>
                 </div>
            ) : (
                <>
                    <input
                        type="file"
                        accept=".pdf,image/png,image/jpeg,image/webp"
                        onChange={handleFileChange}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        disabled={isAnalyzing}
                    />
                    <div className="bg-white p-4 rounded-full shadow-sm mb-4">
                        <Upload className="w-8 h-8 text-indigo-600" />
                    </div>
                    <h3 className="text-lg font-medium text-slate-900 mb-1">
                        Click to upload or drag and drop
                    </h3>
                    <p className="text-sm text-slate-500 mb-4 text-center">
                        PDF, JPG, PNG (Max 10MB)
                    </p>
                    <div className="flex gap-2 text-xs text-slate-400 bg-white px-3 py-1 rounded-full border border-slate-200">
                        <span>Legal Notices</span>
                        <span>•</span>
                        <span>Contracts</span>
                        <span>•</span>
                        <span>Court Orders</span>
                    </div>
                </>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            <textarea
              className="w-full h-48 p-4 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 resize-none text-sm leading-relaxed"
              placeholder="Paste the legal text here (English, Hindi, Marathi, Tamil, etc.)..."
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              disabled={isAnalyzing}
            ></textarea>
            <div className="flex justify-end">
                <button 
                    onClick={handleTextSubmit}
                    disabled={isAnalyzing || !textInput.trim()}
                    className={`px-6 py-2.5 rounded-lg text-white font-medium shadow-sm transition-all
                        ${isAnalyzing || !textInput.trim() 
                            ? 'bg-slate-300 cursor-not-allowed' 
                            : 'bg-indigo-600 hover:bg-indigo-700 hover:shadow-md active:transform active:scale-95'
                        }`}
                >
                    {isAnalyzing ? 'Analyzing...' : 'Analyze Text'}
                </button>
            </div>
          </div>
        )}
        
        <div className="mt-6 flex items-start gap-3 p-4 bg-amber-50 text-amber-800 text-sm rounded-lg border border-amber-100">
            <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <p>
                <strong>Disclaimer:</strong> This is an AI-powered tool for educational purposes only. It is not a substitute for professional legal advice from a qualified advocate.
            </p>
        </div>
      </div>
    </div>
  );
};