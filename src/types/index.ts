export interface DigitalTwinState {
  studentName: string;
  academicLevel: string;
  major: string;
  cognitiveFatigue: number; // 0 - 100%
  learningVelocity: number; // Concept nodes/week
  retentionIndex: number; // 0 - 100%
  knowledgeDepthScore: number; // 0 - 1000
  overallMastery: number; // 0 - 100%
  interviewReadiness: number; // 0 - 100%
  codingProficiency: number; // 0 - 100%
  weakConcepts: string[];
  strongConcepts: string[];
  lastActive: string;
  recommendedFocus: string;
}

export interface KnowledgeNode {
  id: string;
  title: string;
  category: string;
  masteryLevel: number; // 0 - 100
  complexity: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  prerequisites: string[]; // Node IDs
  nextNodes: string[]; // Node IDs
  summary: string;
  estimatedHours: number;
  retentionDaysLeft: number;
}

export interface Flashcard {
  id: string;
  conceptId: string;
  question: string;
  answer: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  lastReviewed: string;
  nextReviewDate: string;
  stabilityScore: number; // 0 - 1.0
  repetitionCount: number;
}

export interface CareerGoal {
  targetRole: string;
  requiredSkills: string[];
  currentMatchedSkills: string[];
  skillGap: string[];
  atsScore: number;
  readinessPercentage: number;
}

export interface ResumeAnalysisResult {
  overallAtsScore: number;
  strengthPoints: string[];
  criticalGaps: string[];
  formattingRating: string;
  keywordMatchPercentage: number;
  recommendedProjects: string[];
  improvedSummary: string;
}

export interface InterviewQuestion {
  id: string;
  role: string;
  topic: string;
  questionText: string;
  difficulty: 'Entry' | 'Mid' | 'Senior' | 'Architect';
  keyPointsToCover: string[];
}

export interface InterviewEvaluation {
  questionId: string;
  userAnswer: string;
  overallScore: number; // 0 - 100
  technicalAccuracy: number; // 0 - 100
  clarityAndStructure: number; // 0 - 100
  confidenceScore: number; // 0 - 100
  missingConcepts: string[];
  strongPoints: string[];
  actionableFeedback: string;
}

export interface CodeAnalysisResult {
  timeComplexity: string;
  spaceComplexity: string;
  codeQualityScore: number; // 0 - 100
  vulnerabilities: string[];
  refactoredCode: string;
  explanation: string;
  performanceImprovements: string[];
}

export interface CoursePredictor {
  courseCode: string;
  courseName: string;
  credits: number;
  targetGrade: string;
  predictedGrade: string;
  confidenceScore: number;
  highRiskTopics: string[];
  requiredStudyHoursPerWeek: number;
}

export interface TerminalLog {
  id: string;
  timestamp: string;
  command: string;
  output: string;
  type: 'system' | 'ai' | 'error' | 'success';
}

export interface BlueprintDoc {
  id: string;
  filename: string;
  title: string;
  category: string;
  content: string;
  readTimeMinutes: number;
}
