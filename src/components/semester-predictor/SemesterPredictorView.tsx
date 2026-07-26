import React, { useState } from 'react';
import {
  GraduationCap,
  Sparkles,
  Award,
  AlertTriangle,
  Clock,
  CheckCircle2,
  TrendingUp,
  Plus,
  Trash2,
} from 'lucide-react';
import { CoursePredictor } from '../../types';
import { safeFetchJson } from '../../utils/api';

export const SemesterPredictorView: React.FC = () => {
  const [courses, setCourses] = useState<CoursePredictor[]>([
    {
      courseCode: 'CS-401',
      courseName: 'Advanced Distributed Systems',
      credits: 4,
      targetGrade: 'A',
      predictedGrade: 'A',
      confidenceScore: 92,
      highRiskTopics: ['Byzantine Fault Tolerance', 'Linearizability Verification'],
      requiredStudyHoursPerWeek: 5.5,
    },
    {
      courseCode: 'CS-420',
      courseName: 'Artificial Intelligence & Neural Architectures',
      credits: 4,
      targetGrade: 'A',
      predictedGrade: 'A-',
      confidenceScore: 88,
      highRiskTopics: ['Attention Multi-Head Matrix Derivatives', 'Quantization Distillation'],
      requiredStudyHoursPerWeek: 6.0,
    },
    {
      courseCode: 'CS-380',
      courseName: 'Database Kernel Engineering',
      credits: 3,
      targetGrade: 'A',
      predictedGrade: 'A',
      confidenceScore: 94,
      highRiskTopics: ['WAL Buffer Management', 'MVCC Isolation Leakage'],
      requiredStudyHoursPerWeek: 4.0,
    },
    {
      courseCode: 'MATH-310',
      courseName: 'Stochastic Processes & Queueing Theory',
      credits: 3,
      targetGrade: 'B+',
      predictedGrade: 'B+',
      confidenceScore: 81,
      highRiskTopics: ['Markov Chain Steady State Equations', 'Poisson Arrival Drift'],
      requiredStudyHoursPerWeek: 3.0,
    },
  ]);

  const [predictedGpa, setPredictedGpa] = useState(3.88);
  const [overallStressLevel, setOverallStressLevel] = useState('MODERATE (OPTIMAL FOCUS ZONE)');
  const [weeklyHours, setWeeklyHours] = useState(18.5);
  const [isPredicting, setIsPredicting] = useState(false);

  const handlePredictGpa = async () => {
    setIsPredicting(true);
    try {
      const data = await safeFetchJson('/api/ai/semester/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ courses }),
      });

      if (data?.success && data?.data) {
        setPredictedGpa(data.data.predictedGpa ?? 3.88);
        setOverallStressLevel(data.data.overallStressLevel || 'MODERATE (OPTIMAL FOCUS ZONE)');
        setWeeklyHours(data.data.recommendedWeeklyHours ?? 18.5);
        if (data.data.courseBreakdown) {
          setCourses(data.data.courseBreakdown);
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsPredicting(false);
    }
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-6 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs mb-1">
            <GraduationCap className="w-4 h-4" />
            <span>Academic Semester & GPA Stress Predictor</span>
          </div>
          <h2 className="text-xl font-bold text-slate-100 font-sans">
            Semester Grade Forecast Engine
          </h2>
          <p className="text-xs text-slate-400 font-mono mt-0.5">
            Model course outcomes, exam vulnerabilities, and optimal weekly study allocations.
          </p>
        </div>

        <button
          onClick={handlePredictGpa}
          disabled={isPredicting}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-slate-950 font-bold text-xs shadow-lg transition-all cursor-pointer font-mono disabled:opacity-50"
        >
          <Sparkles className="w-3.5 h-3.5 fill-slate-950" />
          {isPredicting ? 'Calculating Forecast...' : 'Forecast GPA via Gemini'}
        </button>
      </div>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800/80">
          <div className="flex items-center justify-between text-xs font-mono text-slate-400">
            <span>PREDICTED GPA</span>
            <Award className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-3xl font-extrabold text-cyan-400 font-mono mt-2">
            {predictedGpa} <span className="text-xs text-slate-500 font-normal">/ 4.00</span>
          </div>
          <p className="text-[11px] text-slate-400 font-mono mt-1">High probability of Magna Cum Laude honors</p>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800/80">
          <div className="flex items-center justify-between text-xs font-mono text-slate-400">
            <span>RECOMMENDED WEEKLY STUDY</span>
            <Clock className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-3xl font-extrabold text-purple-400 font-mono mt-2">
            {weeklyHours} <span className="text-xs text-slate-500 font-normal">Hours / wk</span>
          </div>
          <p className="text-[11px] text-slate-400 font-mono mt-1">Distributed across 4 core engineering courses</p>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800/80">
          <div className="flex items-center justify-between text-xs font-mono text-slate-400">
            <span>EXAM STRESS ZONE</span>
            <TrendingUp className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-sm font-bold text-emerald-400 font-mono mt-3">
            {overallStressLevel}
          </div>
          <p className="text-[11px] text-slate-400 font-mono mt-1">Cognitive load balanced effectively</p>
        </div>
      </div>

      {/* Course Breakdown Table */}
      <div className="p-6 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800 space-y-4">
        <h3 className="text-xs font-mono font-bold text-slate-200 uppercase tracking-wider">
          Enrolled Academic Courses & Vulnerability Analysis
        </h3>

        <div className="grid grid-cols-1 gap-4 font-mono text-xs">
          {courses.map((course, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-slate-700 transition-all"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 text-[10px] font-bold border border-cyan-500/20">
                    {course.courseCode} &bull; {course.credits} Credits
                  </span>
                  <span className="text-slate-400 font-semibold">{course.courseName}</span>
                </div>

                <div className="flex items-center gap-2 text-slate-400 text-[11px] pt-1">
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                  <span>Vulnerable Topics: <strong className="text-amber-300">{course.highRiskTopics.join(', ')}</strong></span>
                </div>
              </div>

              <div className="flex items-center gap-6 self-start md:self-auto">
                <div className="text-center">
                  <div className="text-[10px] text-slate-500">TARGET / PREDICTED</div>
                  <div className="text-sm font-bold text-slate-200">
                    {course.targetGrade} &rarr; <span className="text-cyan-400">{course.predictedGrade}</span>
                  </div>
                </div>

                <div className="text-center">
                  <div className="text-[10px] text-slate-500">CONFIDENCE</div>
                  <div className="text-sm font-bold text-emerald-400">{course.confidenceScore}%</div>
                </div>

                <div className="text-center">
                  <div className="text-[10px] text-slate-500">STUDY / WK</div>
                  <div className="text-sm font-bold text-purple-400">{course.requiredStudyHoursPerWeek} hrs</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
