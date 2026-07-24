import React, { useState } from 'react';
import {
  Mic,
  MicOff,
  Sparkles,
  Award,
  CheckCircle2,
  AlertCircle,
  Play,
  RotateCcw,
  Send,
  HelpCircle,
  Target,
  Clock,
} from 'lucide-react';
import { InterviewQuestion, InterviewEvaluation } from '../../types';

export const InterviewCoachView: React.FC = () => {
  const [role, setRole] = useState('Full Stack AI Architect');
  const [topic, setTopic] = useState('System Design & Concurrency');
  const [difficulty, setDifficulty] = useState<'Entry' | 'Mid' | 'Senior' | 'Architect'>('Senior');

  const [currentQuestion, setCurrentQuestion] = useState<InterviewQuestion>({
    id: 'q-101',
    role: 'Full Stack AI Architect',
    topic: 'System Design & Concurrency',
    difficulty: 'Senior',
    questionText: 'How would you design a low-latency collaborative document editor (like Google Docs) supporting 100,000 active concurrent WebSocket connections with zero data divergence?',
    keyPointsToCover: [
      'Operational Transformation (OT) vs Conflict-Free Replicated Data Types (CRDTs)',
      'Redis Pub/Sub WebSocket cluster distribution',
      'Client-side optimistic rendering & version vector sync',
      'Snapshotting & event-sourcing persistence',
    ],
  });

  const [userAnswer, setUserAnswer] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isEvaluating, setIsEvaluating] = useState(false);

  const [evaluation, setEvaluation] = useState<InterviewEvaluation | null>(null);

  const handleGenerateQuestion = async () => {
    setIsGenerating(true);
    setEvaluation(null);
    setUserAnswer('');

    try {
      const res = await fetch('/api/ai/interview/generate-question', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role, topic, difficulty }),
      });

      const data = await res.json();
      if (data?.success && data?.data) {
        setCurrentQuestion(data.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleEvaluateAnswer = async () => {
    if (!userAnswer.trim()) return;
    setIsEvaluating(true);

    try {
      const res = await fetch('/api/ai/interview/evaluate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          questionText: currentQuestion.questionText,
          userAnswer,
          role,
        }),
      });

      const data = await res.json();
      if (data?.success && data?.data) {
        setEvaluation(data.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsEvaluating(false);
    }
  };

  // Toggle Speech Dictation if browser supports Web Speech API
  const handleToggleVoiceDictation = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert('Web Speech Recognition API is not supported in this browser. You can type your answer directly.');
      return;
    }

    if (isListening) {
      setIsListening(false);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onstart = () => setIsListening(true);
      recognition.onend = () => setIsListening(false);

      recognition.onresult = (event: any) => {
        let transcript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }
        setUserAnswer((prev) => prev + ' ' + transcript);
      };

      recognition.start();
    } catch (e) {
      console.error(e);
      setIsListening(false);
    }
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header Controls */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-6 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs mb-1">
            <Mic className="w-4 h-4 animate-pulse" />
            <span>AI Technical & Behavioral Interview Coach</span>
          </div>
          <h2 className="text-xl font-bold text-slate-100 font-sans">
            Real-Time Interview Room
          </h2>
          <p className="text-xs text-slate-400 font-mono mt-0.5">
            Simulate technical interviews with real-time Gemini answer grading.
          </p>
        </div>

        {/* Target Position & Difficulty */}
        <div className="w-full md:w-auto flex flex-wrap items-center gap-2">
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 font-mono focus:outline-none"
          >
            <option value="Full Stack AI Architect">Full Stack AI Architect</option>
            <option value="Distributed Systems Staff Engineer">Distributed Systems Staff Engineer</option>
            <option value="Quantum Algorithm Developer">Quantum Algorithm Developer</option>
            <option value="Machine Learning Lead">Machine Learning Lead</option>
          </select>

          <button
            onClick={handleGenerateQuestion}
            disabled={isGenerating}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-slate-950 font-bold text-xs shadow-lg transition-all cursor-pointer font-mono disabled:opacity-50"
          >
            <Sparkles className="w-3.5 h-3.5 fill-slate-950" />
            {isGenerating ? 'Generating Question...' : 'New Question via Gemini'}
          </button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column: Question & Candidate Answer */}
        <div className="space-y-4">
          {/* Question Card */}
          <div className="p-6 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-cyan-500/30 space-y-4 shadow-[0_0_20px_rgba(6,182,212,0.1)]">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-bold">
                {currentQuestion.topic}
              </span>
              <span className="text-slate-400 font-bold">LEVEL: {currentQuestion.difficulty}</span>
            </div>

            <h3 className="text-base sm:text-lg font-bold text-slate-100 font-sans leading-relaxed">
              &quot;{currentQuestion.questionText}&quot;
            </h3>

            <div className="pt-2 border-t border-slate-800/80">
              <div className="text-[11px] font-mono text-slate-400 mb-1.5 font-bold">
                RECOMMENDED ARCHITECTURAL CONCEPTS TO COVER:
              </div>
              <ul className="space-y-1 text-xs font-mono text-slate-300">
                {currentQuestion.keyPointsToCover.map((pt, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="text-cyan-400 font-bold">&bull;</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Answer Box */}
          <div className="p-6 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800 space-y-3">
            <div className="flex items-center justify-between text-xs font-mono text-slate-300">
              <span className="text-slate-200 font-bold">CANDIDATE RESPONSE</span>

              {/* Dictation Button */}
              <button
                onClick={handleToggleVoiceDictation}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-lg border text-xs font-mono transition-all cursor-pointer ${
                  isListening
                    ? 'bg-rose-500/20 text-rose-300 border-rose-500/40 animate-pulse'
                    : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700'
                }`}
              >
                {isListening ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5 text-cyan-400" />}
                <span>{isListening ? 'Listening...' : 'Voice Dictate'}</span>
              </button>
            </div>

            <textarea
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              rows={6}
              placeholder="State your technical answer, system design architecture, tradeoffs, or type/dictate your response here..."
              className="w-full p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 placeholder-slate-600 font-mono focus:outline-none focus:border-cyan-500 leading-relaxed"
            />

            <button
              onClick={handleEvaluateAnswer}
              disabled={isEvaluating || !userAnswer.trim()}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-slate-950 font-bold text-xs shadow-lg transition-all cursor-pointer font-mono disabled:opacity-50"
            >
              <Send className="w-3.5 h-3.5 fill-slate-950" />
              {isEvaluating ? 'Evaluating Response via Gemini...' : 'Submit Answer for Gemini AI Evaluation'}
            </button>
          </div>
        </div>

        {/* Right Column: AI Evaluation Score & Feedback */}
        <div className="space-y-4">
          {evaluation ? (
            <div className="p-6 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-purple-500/30 space-y-5 shadow-[0_0_30px_rgba(168,85,247,0.1)]">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2 text-xs font-mono text-purple-300 font-bold">
                  <Award className="w-4 h-4 text-purple-400" />
                  <span>GEMINI EVALUATION REPORT</span>
                </div>
                <div className="text-2xl font-extrabold text-purple-400 font-mono">
                  {evaluation.overallScore} / 100
                </div>
              </div>

              {/* Sub-scores */}
              <div className="grid grid-cols-3 gap-3 font-mono text-center">
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                  <div className="text-[10px] text-slate-500">ACCURACY</div>
                  <div className="text-lg font-bold text-cyan-400 mt-0.5">{evaluation.technicalAccuracy}%</div>
                </div>

                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                  <div className="text-[10px] text-slate-500">CLARITY</div>
                  <div className="text-lg font-bold text-purple-400 mt-0.5">{evaluation.clarityAndStructure}%</div>
                </div>

                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                  <div className="text-[10px] text-slate-500">CONFIDENCE</div>
                  <div className="text-lg font-bold text-emerald-400 mt-0.5">{evaluation.confidenceScore}%</div>
                </div>
              </div>

              {/* Strong Points */}
              <div className="space-y-2">
                <div className="text-xs font-mono text-emerald-400 font-bold flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Strong Architectural Highlights:</span>
                </div>
                <ul className="space-y-1 text-xs font-mono text-slate-300 pl-2">
                  {evaluation.strongPoints.map((pt, i) => (
                    <li key={i}>&bull; {pt}</li>
                  ))}
                </ul>
              </div>

              {/* Missing Concepts */}
              <div className="space-y-2">
                <div className="text-xs font-mono text-amber-400 font-bold flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4" />
                  <span>Missing Key Concepts:</span>
                </div>
                <ul className="space-y-1 text-xs font-mono text-slate-300 pl-2">
                  {evaluation.missingConcepts.map((pt, i) => (
                    <li key={i}>&bull; {pt}</li>
                  ))}
                </ul>
              </div>

              {/* Actionable Feedback */}
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                <div className="text-[10px] font-mono text-purple-300 font-bold">ACTIONABLE FEEDBACK</div>
                <p className="text-xs font-mono text-slate-200 leading-relaxed">
                  {evaluation.actionableFeedback}
                </p>
              </div>
            </div>
          ) : (
            <div className="min-h-80 p-8 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800 flex flex-col items-center justify-center text-center space-y-3 font-mono text-slate-400">
              <Sparkles className="w-10 h-10 text-purple-400/50 animate-pulse" />
              <div className="text-sm font-bold text-slate-300">Awaiting Answer Submission</div>
              <p className="text-xs text-slate-500 max-w-sm">
                Type or dictate your technical response on the left and click &quot;Submit Answer&quot; to receive instant Gemini AI evaluation metrics.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
