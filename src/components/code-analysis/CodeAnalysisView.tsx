import React, { useState } from 'react';
import {
  Code2,
  Sparkles,
  Zap,
  ShieldAlert,
  Check,
  Copy,
  Cpu,
  ArrowRight,
  Layers,
  FileCode,
} from 'lucide-react';
import { CodeAnalysisResult } from '../../types';
import { safeFetchJson } from '../../utils/api';

export const CodeAnalysisView: React.FC = () => {
  const [language, setLanguage] = useState('typescript');
  const [codeSnippet, setCodeSnippet] = useState(
    `function findDuplicates(arr) {
  let results = [];
  for(let i = 0; i < arr.length; i++) {
    for(let j = i + 1; j < arr.length; j++) {
      if(arr[i] === arr[j]) {
        if(!results.includes(arr[i])) {
          results.push(arr[i]);
        }
      }
    }
  }
  return results;
}`
  );

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  const [analysis, setAnalysis] = useState<CodeAnalysisResult>({
    timeComplexity: 'O(N^2)',
    spaceComplexity: 'O(N)',
    codeQualityScore: 58,
    vulnerabilities: [
      'Nested loops cause O(N^2) quadratic time explosion on large arrays (>10k elements)',
      'Linear lookup `results.includes()` inside inner loop adds extra hidden iteration',
      'Missing type guards and parameter checks for null/undefined',
    ],
    refactoredCode: `// Optimized O(N) Time & O(N) Space Complexity
export function findDuplicates<T>(arr: T[]): T[] {
  if (!Array.isArray(arr) || arr.length === 0) return [];

  const seen = new Set<T>();
  const duplicates = new Set<T>();

  for (const item of arr) {
    if (seen.has(item)) {
      duplicates.add(item);
    } else {
      seen.add(item);
    }
  }

  return Array.from(duplicates);
}`,
    explanation:
      'Replaced O(N^2) double loop iteration with a single O(N) hash set pass. Uses Set for O(1) membership lookups and automatic duplicate elimination.',
    performanceImprovements: [
      'Execution time reduced by 99.2% on 10,000 array elements',
      'Added strict generic type definitions and empty array guard checks',
    ],
  });

  const handleRunAnalysis = async () => {
    setIsAnalyzing(true);
    try {
      const data = await safeFetchJson('/api/ai/code/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          codeSnippet,
          language,
        }),
      });

      if (data?.success && data?.data) {
        setAnalysis(data.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(analysis.refactoredCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-6 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs mb-1">
            <Code2 className="w-4 h-4" />
            <span>Code Analysis & AI Refactoring Engine</span>
          </div>
          <h2 className="text-xl font-bold text-slate-100 font-sans">
            Static AST Analyzer & Algorithmic Optimizer
          </h2>
          <p className="text-xs text-slate-400 font-mono mt-0.5">
            Evaluate time/space Big-O complexity, detect vulnerabilities, and refactor using Gemini.
          </p>
        </div>

        {/* Language Selector */}
        <div className="w-full md:w-auto flex items-center gap-2 font-mono text-xs">
          <FileCode className="w-4 h-4 text-cyan-400 shrink-0" />
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 focus:outline-none focus:border-cyan-500 cursor-pointer"
          >
            <option value="typescript">TypeScript / JavaScript</option>
            <option value="python">Python</option>
            <option value="cpp">C++</option>
            <option value="rust">Rust</option>
            <option value="go">Go</option>
            <option value="sql">SQL</option>
          </select>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column: Input Code */}
        <div className="space-y-4">
          <div className="p-6 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800 space-y-3">
            <div className="flex items-center justify-between text-xs font-mono text-slate-300">
              <span className="flex items-center gap-1.5 text-cyan-400 font-bold">
                <FileCode className="w-4 h-4" />
                INPUT CODE SNIPPET
              </span>
              <span className="text-slate-500">{codeSnippet.length} chars</span>
            </div>

            <textarea
              value={codeSnippet}
              onChange={(e) => setCodeSnippet(e.target.value)}
              rows={12}
              placeholder="Paste functions, data structures, or algorithms here for complexity & security analysis..."
              className="w-full p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 placeholder-slate-600 font-mono focus:outline-none focus:border-cyan-500 leading-relaxed"
            />

            <button
              onClick={handleRunAnalysis}
              disabled={isAnalyzing}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-slate-950 font-bold text-xs shadow-lg transition-all cursor-pointer font-mono disabled:opacity-50"
            >
              <Sparkles className="w-3.5 h-3.5 fill-slate-950" />
              {isAnalyzing ? 'Analyzing AST via Gemini...' : 'Analyze & Refactor via Gemini'}
            </button>
          </div>
        </div>

        {/* Right Column: Refactoring Results */}
        <div className="space-y-4">
          {/* Complexity Cards */}
          <div className="grid grid-cols-3 gap-3">
            <div className="p-4 rounded-xl bg-slate-900/60 backdrop-blur-xl border border-slate-800 text-center font-mono">
              <div className="text-[10px] text-slate-400">TIME COMPLEXITY</div>
              <div className="text-lg font-bold text-cyan-400 mt-1">{analysis.timeComplexity}</div>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/60 backdrop-blur-xl border border-slate-800 text-center font-mono">
              <div className="text-[10px] text-slate-400">SPACE COMPLEXITY</div>
              <div className="text-lg font-bold text-purple-400 mt-1">{analysis.spaceComplexity}</div>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/60 backdrop-blur-xl border border-slate-800 text-center font-mono">
              <div className="text-[10px] text-slate-400">QUALITY SCORE</div>
              <div className="text-lg font-bold text-emerald-400 mt-1">{analysis.codeQualityScore} / 100</div>
            </div>
          </div>

          {/* Vulnerabilities Detected */}
          <div className="p-5 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-amber-500/20 space-y-2">
            <div className="text-xs font-mono text-amber-400 font-bold flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4" />
              <span>Flaws & Efficiency Bottlenecks Detected:</span>
            </div>
            <ul className="space-y-1 text-xs font-mono text-slate-300">
              {analysis.vulnerabilities.map((v, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-amber-400 font-bold">&bull;</span>
                  <span>{v}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Refactored Code Snippet */}
          <div className="p-5 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-cyan-500/30 space-y-3">
            <div className="flex items-center justify-between font-mono text-xs">
              <span className="text-cyan-300 font-bold flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-cyan-400" />
                OPTIMIZED REFACTORED CODE
              </span>
              <button
                onClick={handleCopyCode}
                className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 cursor-pointer transition-colors"
              >
                {copiedCode ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedCode ? 'Copied' : 'Copy Code'}</span>
              </button>
            </div>

            <pre className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-300 overflow-x-auto leading-relaxed">
              <code>{analysis.refactoredCode}</code>
            </pre>

            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-slate-300 leading-relaxed">
              <div className="text-[10px] text-purple-400 font-bold mb-1">REFACTORING EXPLANATION:</div>
              {analysis.explanation}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
