import React, { useState } from 'react';
import {
  Activity,
  Sparkles,
  RotateCw,
  CheckCircle2,
  AlertTriangle,
  Clock,
  BookOpen,
  ArrowRight,
  Flame,
  Award,
} from 'lucide-react';
import { Flashcard } from '../../types';
import { safeFetchJson } from '../../utils/api';

interface MemoryEngineViewProps {
  flashcards: Flashcard[];
  onUpdateFlashcard: (cardId: string, difficulty: 'Easy' | 'Medium' | 'Hard') => void;
}

export const MemoryEngineView: React.FC<MemoryEngineViewProps> = ({
  flashcards,
  onUpdateFlashcard,
}) => {
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isPredicting, setIsPredicting] = useState(false);
  const [retentionData, setRetentionData] = useState<{
    overallRetentionRate: number;
    cardsDueCount: number;
    retentionCurve: Array<{ day: number; predictedRetention: number; withoutReview: number }>;
  }>({
    overallRetentionRate: 74.5,
    cardsDueCount: flashcards.length,
    retentionCurve: [
      { day: 0, predictedRetention: 100, withoutReview: 100 },
      { day: 1, predictedRetention: 95, withoutReview: 72 },
      { day: 2, predictedRetention: 91, withoutReview: 58 },
      { day: 3, predictedRetention: 88, withoutReview: 48 },
      { day: 5, predictedRetention: 85, withoutReview: 38 },
      { day: 7, predictedRetention: 82, withoutReview: 31 },
      { day: 10, predictedRetention: 80, withoutReview: 24 },
      { day: 14, predictedRetention: 78, withoutReview: 18 },
    ],
  });

  const currentCard = flashcards[activeCardIndex] || flashcards[0];

  const handleRecalculateRetention = async () => {
    setIsPredicting(true);
    try {
      const data = await safeFetchJson('/api/ai/memory/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ flashcards }),
      });

      if (data?.success && data?.data) {
        setRetentionData({
          overallRetentionRate: data.data.overallRetentionRate ?? 78,
          cardsDueCount: data.data.cardsDueCount ?? flashcards.length,
          retentionCurve: data.data.retentionCurve || retentionData.retentionCurve,
        });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsPredicting(false);
    }
  };

  const handleGradeCard = (difficulty: 'Easy' | 'Medium' | 'Hard') => {
    if (currentCard) {
      onUpdateFlashcard(currentCard.id, difficulty);
    }
    setIsFlipped(false);
    setActiveCardIndex((prev) => (prev + 1) % flashcards.length);
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-6 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs mb-1">
            <Activity className="w-4 h-4" />
            <span>Ebbinghaus Memory Prediction & Spaced Repetition</span>
          </div>
          <h2 className="text-xl font-bold text-slate-100 font-sans">
            Cognitive Retention Studio ({flashcards.length} Flashcards in Queue)
          </h2>
          <p className="text-xs text-slate-400 font-mono mt-0.5">
            Optimize neural stability using algorithmic spaced repetition intervals.
          </p>
        </div>

        <button
          onClick={handleRecalculateRetention}
          disabled={isPredicting}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-600 hover:from-emerald-400 hover:to-cyan-500 text-slate-950 font-bold text-xs shadow-lg transition-all cursor-pointer font-mono disabled:opacity-50"
        >
          <Sparkles className="w-3.5 h-3.5 fill-slate-950" />
          {isPredicting ? 'Recalculating Curve...' : 'Re-Sync Memory Engine'}
        </button>
      </div>

      {/* Main Flashcard Practice & Curve Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Flashcard Practice Studio (Left 2 cols) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="p-6 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 space-y-4">
            <div className="flex items-center justify-between font-mono text-xs text-slate-400">
              <span className="flex items-center gap-1.5 text-cyan-400 font-bold">
                <BookOpen className="w-4 h-4" />
                CARD {activeCardIndex + 1} OF {flashcards.length}
              </span>
              <span>Concept: <strong className="text-slate-200">{currentCard?.conceptId || 'Core'}</strong></span>
            </div>

            {/* Interactive Flip Flashcard */}
            <div
              onClick={() => setIsFlipped(!isFlipped)}
              className="min-h-64 p-8 rounded-2xl bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 border border-cyan-500/30 flex flex-col items-center justify-center text-center cursor-pointer hover:border-cyan-400 transition-all shadow-[0_0_30px_rgba(6,182,212,0.1)] relative group"
            >
              <span className="absolute top-4 right-4 text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">
                Click to {isFlipped ? 'Show Question' : 'Reveal Answer'}
              </span>

              {!isFlipped ? (
                <div className="space-y-3">
                  <div className="text-xs font-mono text-cyan-400 uppercase tracking-wider font-bold">
                    QUESTION
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-100 max-w-xl font-sans leading-relaxed">
                    {currentCard?.question}
                  </h3>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="text-xs font-mono text-emerald-400 uppercase tracking-wider font-bold">
                    ANSWER & REASONING
                  </div>
                  <p className="text-sm sm:text-base text-slate-200 max-w-xl font-mono leading-relaxed">
                    {currentCard?.answer}
                  </p>
                </div>
              )}
            </div>

            {/* Self-Rating Controls */}
            {isFlipped && (
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono space-y-2">
                <div className="text-center text-xs text-slate-400">
                  Rate recall difficulty to adjust SRS stability score:
                </div>
                <div className="grid grid-cols-3 gap-3 pt-1">
                  <button
                    onClick={() => handleGradeCard('Hard')}
                    className="px-3 py-2 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold transition-all cursor-pointer"
                  >
                    Hard (Review in 12h)
                  </button>
                  <button
                    onClick={() => handleGradeCard('Medium')}
                    className="px-3 py-2 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-bold transition-all cursor-pointer"
                  >
                    Medium (Review in 3d)
                  </button>
                  <button
                    onClick={() => handleGradeCard('Easy')}
                    className="px-3 py-2 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold transition-all cursor-pointer"
                  >
                    Easy (Review in 7d)
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Ebbinghaus Curve & Metrics (Right col) */}
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 space-y-4">
            <h3 className="text-sm font-mono font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
              <Flame className="w-4 h-4 text-emerald-400" />
              Retention Curve Projection
            </h3>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3 font-mono text-xs">
              <div className="flex justify-between text-slate-300">
                <span>Predicted Retention:</span>
                <span className="text-emerald-400 font-bold">{retentionData.overallRetentionRate}%</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Memory Decay Rate:</span>
                <span className="text-cyan-400 font-bold">-1.8% / day</span>
              </div>
            </div>

            {/* Visual Retention Curve Histogram */}
            <div className="space-y-2 pt-2">
              <div className="text-[11px] font-mono text-slate-400 flex justify-between">
                <span>14-Day Retention Curve</span>
                <span className="text-slate-500">Day 0 &rarr; Day 14</span>
              </div>

              <div className="space-y-1.5">
                {retentionData.retentionCurve.map((point) => (
                  <div key={point.day} className="flex items-center gap-2 text-[10px] font-mono">
                    <span className="w-12 text-slate-500 text-right">Day {point.day}:</span>
                    <div className="flex-1 bg-slate-800 rounded-full h-2 overflow-hidden relative">
                      <div
                        className="h-full bg-emerald-500 rounded-full"
                        style={{ width: `${point.predictedRetention}%` }}
                      />
                    </div>
                    <span className="w-10 text-emerald-400 font-bold">{point.predictedRetention}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
