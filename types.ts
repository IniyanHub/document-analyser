export interface LegalClause {
  clauseNumber: string;
  title: string;
  originalText: string;
  explanation: string;
  importance: 'High' | 'Medium' | 'Low';
}

export interface LegalTerm {
  term: string;
  definition: string;
}

export interface AuthenticityCheck {
  status: 'Original' | 'Fake' | 'Suspicious' | 'Unknown';
  confidenceScore: number; // 0 to 100
  reasoning: string;
  indicators: string[]; // List of signs observed (e.g., "Correct Emblem", "Mismatched Fonts")
}

export interface AnalysisResult {
  documentType: string;
  language: string;
  authenticityCheck: AuthenticityCheck;
  summary: string;
  clauses: LegalClause[];
  legalTerms: LegalTerm[];
  obligations: string[];
  penalties: string[];
  nextSteps: string[];
}

export interface FileInput {
  mimeType: string;
  data: string; // Base64 string
  text?: string; // Raw text if pasted
}

export interface HistoryItem {
  id: string;
  timestamp: number;
  label: string;
  result: AnalysisResult;
}