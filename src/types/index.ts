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

// Authentication & Role-Based Access Control
export type UserRole =
  | 'Student'
  | 'Faculty'
  | 'Mentor'
  | 'Recruiter'
  | 'Administrator'
  | 'Alumni'
  | 'TeachingAssistant'
  | 'Professor'
  | 'AIAgent';

export interface UserPreferences {
  targetRole?: string;
  primaryTechStack?: string[];
  preferredMentor?: string;
  dailyStudyHours?: number;
  wellnessAlerts?: boolean;
  themeStyle?: 'cyberpunk' | 'neon_slate' | 'minimal_light';
}

export interface UserSession {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  token: string;
  avatarUrl?: string;
  givenName?: string;
  preferences?: UserPreferences;
  permissions: string[];
}

export interface SecurityAuditLog {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  ip: string;
  status: 'SUCCESS' | 'BLOCKED' | 'WARNING';
  details: string;
}

// AI Study Planner & Revision
export interface StudyScheduleItem {
  id: string;
  day: string;
  timeSlot: string;
  topic: string;
  courseCode: string;
  focusType: 'New Concept' | 'Ebbinghaus SRS Review' | 'Coding Practice' | 'Exam Prep';
  durationMinutes: number;
  completed: boolean;
}

export interface HabitTrackerItem {
  id: string;
  title: string;
  category: 'Cognitive' | 'Coding' | 'Revision' | 'Wellness';
  streakDays: number;
  targetDailyMinutes: number;
  completedToday: boolean;
}

// Semantic RAG Search Engine
export interface RagSearchResult {
  documentTitle: string;
  filename: string;
  snippet: string;
  cosineSimilarityScore: number;
  category: string;
}

// Notes & Assignments
export interface StudentNote {
  id: string;
  title: string;
  courseCode: string;
  content: string;
  tags: string[];
  lastUpdated: string;
  aiSummarizedKeyPoints?: string[];
}

export interface StudentAssignment {
  id: string;
  title: string;
  courseCode: string;
  dueDate: string;
  status: 'Pending' | 'In Review' | 'Submitted' | 'Graded';
  grade?: string;
  aiPreGradeEstimate?: string;
  feedbackSnippet?: string;
}

// Placement & Skill Radar
export interface SkillRadarMetric {
  subject: string;
  currentProficiency: number; // 0 - 100
  targetIndustryBenchmark: number; // 0 - 100
}

export interface PlacementStage {
  id: string;
  companyName: string;
  role: string;
  stage: 'Applied' | 'Online Assessment' | 'Technical Round' | 'System Design' | 'Offer Extended';
  date: string;
  atsMatchScore: number;
  notes: string;
}

// Gamification Engine
export interface AchievementBadge {
  id: string;
  title: string;
  description: string;
  category: 'Mastery' | 'Consistency' | 'System Architect' | 'Code Ninja';
  iconName: string;
  unlocked: boolean;
  unlockedAt?: string;
  xpReward: number;
}

export interface GamificationState {
  xpPoints: number;
  level: number;
  levelTitle: string;
  currentStreak: number;
  badges: AchievementBadge[];
}

// AI Project Builder
export interface ProjectRoadmapMilestone {
  stepNumber: number;
  phaseName: string;
  deliverables: string[];
  recommendedTechStack: string[];
  estimatedDays: number;
}

export interface ProjectArchitectureBlueprint {
  projectTitle: string;
  description: string;
  architectureType: string; // e.g. "Microservices / Serverless", "Full-Stack Vite + Express"
  folderTree: string;
  roadmap: ProjectRoadmapMilestone[];
  securityConsiderations: string[];
}

// AI Research Lab & Knowledge Vault
export interface ResearchPaper {
  id: string;
  title: string;
  authors: string[];
  venue: string;
  year: number;
  abstractSnippet: string;
  tags: string[];
  keyContributions: string[];
  researchGapsIdentified: string[];
}

// Open Source Tracker & Portfolio Generator
export interface GitHubRepository {
  id: string;
  name: string;
  description: string;
  starsCount: number;
  forksCount: number;
  pullRequestsOpen: number;
  openIssues: number;
  primaryLanguage: string;
  lastCommitHash: string;
  lastCommitMessage: string;
}

export interface GeneratedPortfolio {
  title: string;
  studentName: string;
  headline: string;
  summary: string;
  featuredProjects: string[];
  skillTags: string[];
  pdfDownloadUrl?: string;
}

// Team Collaboration & Campus Intelligence
export interface TeamKanbanTask {
  id: string;
  title: string;
  assignee: string;
  status: 'Backlog' | 'In Progress' | 'Peer Review' | 'Done';
  priority: 'High' | 'Medium' | 'Low';
}

export interface CampusEvent {
  id: string;
  title: string;
  category: 'Hackathon' | 'Guest Lecture' | 'Lab Workshop' | 'Career Fair';
  date: string;
  location: string;
  organizer: string;
  attendingCount: number;
}

// Admin Portal & System Metrics
export interface SystemHealthMetrics {
  cpuUsagePercentage: number;
  memoryUsageMb: number;
  activeJwtSessions: number;
  geminiApiRequestsTotal: number;
  vectorEmbeddingsStored: number;
  databaseStatus: 'Healthy' | 'Degraded' | 'Offline';
}

// System Architecture Studio & Canvas
export type SystemNodeType = 'frontend' | 'backend' | 'database' | 'cache' | 'ai' | 'queue' | 'loadbalancer' | 'gateway';

export interface SystemComponentNode {
  id: string;
  name: string;
  type: SystemNodeType;
  x: number;
  y: number;
  status: 'optimal' | 'warning' | 'critical';
  latencyMs: number;
  throughputRps: number;
  monthlyCostUsd: number;
  specs: string;
}

export interface SystemComponentEdge {
  id: string;
  sourceId: string;
  targetId: string;
  protocol: 'HTTPS' | 'gRPC' | 'WebSocket' | 'Kafka' | 'SQL' | 'Redis';
  bandwidthMbps: number;
}

export interface SystemArchitectureAnalysis {
  overallHealthScore: number;
  totalMonthlyCostUsd: number;
  estimatedMaxRps: number;
  avgLatencyMs: number;
  singlePointsOfFailure: string[];
  bottlenecks: string[];
  aiRecommendations: string[];
}

// Focus Engine & Binaural Synth
export interface FocusSessionLog {
  id: string;
  timestamp: string;
  durationMinutes: number;
  focusType: 'Pomodoro 25m' | 'Deep Focus 50m' | 'Power Sprint 15m';
  soundscapeUsed: string;
  binauralFreqHz: number;
  fatigueDelta: number;
  productivityScore: number;
}

// Notification Center Alerts
export interface AppNotification {
  id: string;
  title: string;
  message: string;
  category: 'Deadline' | 'Revision' | 'System' | 'Campus' | 'Achievement';
  priority: 'Critical' | 'High' | 'Normal' | 'Info';
  timestamp: string;
  isRead: boolean;
  actionTabId?: string;
  actionLabel?: string;
}



