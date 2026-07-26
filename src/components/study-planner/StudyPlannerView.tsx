import React, { useState } from 'react';
import {
  Calendar,
  Sparkles,
  CheckCircle2,
  Clock,
  Flame,
  Award,
  Plus,
  BookOpen,
  Target,
  RefreshCw,
  Zap,
} from 'lucide-react';
import { StudyScheduleItem, HabitTrackerItem } from '../../types';
import { safeFetchJson } from '../../utils/api';

export const StudyPlannerView: React.FC = () => {
  const [availableHours, setAvailableHours] = useState(4);
  const [targetGpa, setTargetGpa] = useState(3.9);
  const [isGenerating, setIsGenerating] = useState(false);

  const [schedule, setSchedule] = useState<StudyScheduleItem[]>([
    {
      id: 's-1',
      day: 'Monday',
      timeSlot: '09:00 - 10:30',
      topic: 'Raft Consensus & Joint Membership Shifts',
      courseCode: 'CS-401',
      focusType: 'New Concept',
      durationMinutes: 90,
      completed: true,
    },
    {
      id: 's-2',
      day: 'Monday',
      timeSlot: '14:00 - 15:00',
      topic: 'Ebbinghaus Flashcard SRS Retention Review',
      courseCode: 'CS-380',
      focusType: 'Ebbinghaus SRS Review',
      durationMinutes: 60,
      completed: false,
    },
    {
      id: 's-3',
      day: 'Tuesday',
      timeSlot: '10:00 - 11:30',
      topic: 'Attention Matrix Derivatives & KV Cache',
      courseCode: 'CS-420',
      focusType: 'New Concept',
      durationMinutes: 90,
      completed: false,
    },
    {
      id: 's-4',
      day: 'Wednesday',
      timeSlot: '15:00 - 17:00',
      topic: 'Dynamic Programming & Graph Algorithmic Coding',
      courseCode: 'CS-301',
      focusType: 'Coding Practice',
      durationMinutes: 120,
      completed: false,
    },
    {
      id: 's-5',
      day: 'Thursday',
      timeSlot: '11:00 - 12:30',
      topic: 'Stochastic Processes & Queueing Models',
      courseCode: 'MATH-310',
      focusType: 'Exam Prep',
      durationMinutes: 90,
      completed: false,
    },
  ]);

  const [habits, setHabits] = useState<HabitTrackerItem[]>([
    {
      id: 'h-1',
      title: '30m Daily Spaced Repetition Review',
      category: 'Revision',
      streakDays: 14,
      targetDailyMinutes: 30,
      completedToday: true,
    },
    {
      id: 'h-2',
      title: '1 Technical LeetCode/System Design Problem',
      category: 'Coding',
      streakDays: 9,
      targetDailyMinutes: 45,
      completedToday: true,
    },
    {
      id: 'h-3',
      title: 'Read 1 Blueprint Architecture Spec',
      category: 'Cognitive',
      streakDays: 5,
      targetDailyMinutes: 20,
      completedToday: false,
    },
    {
      id: 'h-4',
      title: 'Sleep 8 Hours & Hydration Tracking',
      category: 'Wellness',
      streakDays: 12,
      targetDailyMinutes: 480,
      completedToday: true,
    },
  ]);

  const handleGeneratePlanner = async () => {
    setIsGenerating(true);
    try {
      const data = await safeFetchJson('/api/ai/planner/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          availableHoursPerDay: availableHours,
          targetGpa,
          weakTopics: ['Dynamic Programming', 'B-Tree Indexing'],
        }),
      });

      if (data?.success && data?.data) {
        if (data.data.schedule) setSchedule(data.data.schedule);
        if (data.data.habits) setHabits(data.data.habits);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  const toggleScheduleItem = (id: string) => {
    setSchedule((prev) =>
      prev.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item))
    );
  };

  const toggleHabit = (id: string) => {
    setHabits((prev) =>
      prev.map((h) =>
        h.id === id
          ? {
              ...h,
              completedToday: !h.completedToday,
              streakDays: !h.completedToday ? h.streakDays + 1 : Math.max(0, h.streakDays - 1),
            }
          : h
      )
    );
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-6 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs mb-1">
            <Calendar className="w-4 h-4" />
            <span>Autonomous AI Study Planner & Habit Engine</span>
          </div>
          <h2 className="text-xl font-bold text-slate-100 font-sans">
            Smart Revision Scheduler & Habit Tracker
          </h2>
          <p className="text-xs text-slate-400 font-mono mt-0.5">
            Optimize weekly cognitive study load synced directly with Ebbinghaus memory decay curves.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs">
            <span className="text-slate-400">Available:</span>
            <select
              value={availableHours}
              onChange={(e) => setAvailableHours(Number(e.target.value))}
              className="bg-transparent text-cyan-400 font-bold focus:outline-none cursor-pointer"
            >
              <option value={2}>2 hrs/day</option>
              <option value={4}>4 hrs/day</option>
              <option value={6}>6 hrs/day</option>
              <option value={8}>8 hrs/day</option>
            </select>
          </div>

          <button
            onClick={handleGeneratePlanner}
            disabled={isGenerating}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-slate-950 font-bold text-xs shadow-lg transition-all cursor-pointer font-mono disabled:opacity-50"
          >
            <Sparkles className="w-3.5 h-3.5 fill-slate-950" />
            {isGenerating ? 'Generating Schedule...' : 'Auto-Schedule via Gemini'}
          </button>
        </div>
      </div>

      {/* Main Grid: Weekly Schedule & Habit Tracker */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Timetable Schedule */}
        <div className="lg:col-span-2 space-y-4">
          <div className="p-6 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800 space-y-4">
            <div className="flex items-center justify-between text-xs font-mono text-slate-300">
              <span className="flex items-center gap-1.5 text-cyan-400 font-bold">
                <Clock className="w-4 h-4" />
                AI-OPTIMIZED WEEKLY REVISION CALENDAR
              </span>
              <span className="text-slate-500">
                {schedule.filter((s) => s.completed).length} / {schedule.length} Completed
              </span>
            </div>

            <div className="space-y-2.5 font-mono text-xs">
              {schedule.map((item) => (
                <div
                  key={item.id}
                  onClick={() => toggleScheduleItem(item.id)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                    item.completed
                      ? 'bg-slate-950/60 border-slate-800 text-slate-500 line-through'
                      : 'bg-slate-950 border-slate-800 text-slate-200 hover:border-cyan-500/40 shadow-sm'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <button className="mt-0.5">
                      <CheckCircle2
                        className={`w-4 h-4 ${
                          item.completed ? 'text-emerald-400 fill-emerald-400/20' : 'text-slate-600'
                        }`}
                      />
                    </button>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 text-[10px] font-bold border border-cyan-500/20">
                          {item.courseCode} &bull; {item.focusType}
                        </span>
                        <span className="text-[10px] text-slate-500">{item.day} ({item.timeSlot})</span>
                      </div>
                      <div className="text-sm font-bold text-slate-100 mt-1 font-sans">
                        {item.topic}
                      </div>
                    </div>
                  </div>

                  <span className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-purple-300 text-[11px] font-bold shrink-0">
                    {item.durationMinutes} mins
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Col: Habit Tracker & Streak Engine */}
        <div className="space-y-4">
          <div className="p-6 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800 space-y-4">
            <div className="flex items-center justify-between text-xs font-mono text-slate-300">
              <span className="flex items-center gap-1.5 text-emerald-400 font-bold">
                <Flame className="w-4 h-4 text-emerald-400" />
                HABIT & STREAK MATRIX
              </span>
              <span className="text-emerald-400 font-bold">14 DAY STREAK</span>
            </div>

            <div className="space-y-3 font-mono text-xs">
              {habits.map((habit) => (
                <div
                  key={habit.id}
                  onClick={() => toggleHabit(habit.id)}
                  className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                    habit.completedToday
                      ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-200'
                      : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <div className="space-y-0.5">
                    <div className="text-xs font-bold font-sans text-slate-100">
                      {habit.title}
                    </div>
                    <div className="text-[10px] text-slate-500">
                      Category: {habit.category} &bull; Target: {habit.targetDailyMinutes}m
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-xs font-bold text-amber-400 flex items-center gap-1">
                      <Flame className="w-3.5 h-3.5" />
                      {habit.streakDays}d
                    </span>
                    <CheckCircle2
                      className={`w-4 h-4 ${
                        habit.completedToday ? 'text-emerald-400' : 'text-slate-600'
                      }`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
