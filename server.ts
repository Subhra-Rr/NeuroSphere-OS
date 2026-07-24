import express, { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Helper to get Gemini Client safely
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// -------------------------------------------------------------
// 1. System Health Endpoint
// -------------------------------------------------------------
app.get('/api/system/health', (req: Request, res: Response) => {
  const memoryUsage = process.memoryUsage();
  const apiKeyPresent = Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY');

  res.json({
    status: 'ONLINE',
    osName: 'NeuroSphere OS v4.2.0',
    uptimeSeconds: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
    aiEngineReady: apiKeyPresent,
    aiModel: 'gemini-3.6-flash',
    memory: {
      rssMB: Math.round(memoryUsage.rss / 1024 / 1024),
      heapTotalMB: Math.round(memoryUsage.heapTotal / 1024 / 1024),
      heapUsedMB: Math.round(memoryUsage.heapUsed / 1024 / 1024),
    },
    activeServices: [
      'Digital Learning Twin Engine',
      'Knowledge Graph Canvas Resolver',
      'Ebbinghaus Memory Prediction Engine',
      'Career & Resume Intelligence Studio',
      'AI Interview Coach & Simulator',
      'Code Analysis & Refactoring Engine',
      'Semester Performance & Stress Predictor',
      'Blueprint Documentation Explorer',
      'AI OS Cyber Terminal',
    ],
  });
});

// -------------------------------------------------------------
// 2. Digital Learning Twin Endpoint
// -------------------------------------------------------------
app.post('/api/ai/digital-twin/analyze', async (req: Request, res: Response) => {
  try {
    const { studentName, currentFatigue, studyHours, recentMistakes, goal } = req.body;
    const ai = getGeminiClient();

    if (ai) {
      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: `Analyze student "${studentName || 'Student'}" with recent study session: ${studyHours || 2} hours, current fatigue ${currentFatigue || 35}%, recent mistake topics: ${JSON.stringify(recentMistakes || ['Recursion', 'Memory Leaks'])}. Target goal: "${goal || 'Software Architect'}". Compute updated cognitive twin state.`,
        config: {
          systemInstruction: 'You are NeuroSphere OS Digital Learning Twin Engine. Return structured JSON metrics for cognitive fatigue, velocity, retention index, mastery score, weak concepts, strong concepts, and strategic recommendations.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              cognitiveFatigue: { type: Type.NUMBER },
              learningVelocity: { type: Type.NUMBER },
              retentionIndex: { type: Type.NUMBER },
              knowledgeDepthScore: { type: Type.NUMBER },
              overallMastery: { type: Type.NUMBER },
              interviewReadiness: { type: Type.NUMBER },
              codingProficiency: { type: Type.NUMBER },
              weakConcepts: { type: Type.ARRAY, items: { type: Type.STRING } },
              strongConcepts: { type: Type.ARRAY, items: { type: Type.STRING } },
              recommendedFocus: { type: Type.STRING },
            },
            required: ['cognitiveFatigue', 'learningVelocity', 'retentionIndex', 'weakConcepts', 'strongConcepts', 'recommendedFocus'],
          },
        },
      });

      const parsed = JSON.parse(response.text || '{}');
      return res.json({ success: true, data: parsed });
    }

    // Fallback if key missing
    res.json({
      success: true,
      data: {
        cognitiveFatigue: Math.min(100, Math.max(10, (currentFatigue || 30) + (studyHours || 2) * 8)),
        learningVelocity: 14.2,
        retentionIndex: 88.5,
        knowledgeDepthScore: 742,
        overallMastery: 84,
        interviewReadiness: 78,
        codingProficiency: 82,
        weakConcepts: ['Graph Algorithms', 'Dynamic Programming', 'Memory Management'],
        strongConcepts: ['System Design', 'React Virtual DOM', 'REST API Design'],
        recommendedFocus: 'Review Dynamic Programming state transitions and practice 2 graph visualizers.',
      },
    });
  } catch (error: any) {
    console.error('Digital twin analyze error:', error);
    res.status(500).json({ success: false, error: error?.message || 'Failed to analyze digital twin state' });
  }
});

// -------------------------------------------------------------
// 3. Knowledge Graph Expansion Endpoint
// -------------------------------------------------------------
app.post('/api/ai/knowledge-graph/expand', async (req: Request, res: Response) => {
  try {
    const { topic = 'Distributed Systems', currentLevel = 'Intermediate' } = req.body;
    const ai = getGeminiClient();

    if (ai) {
      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: `Generate a structured knowledge graph for academic topic: "${topic}" at level "${currentLevel}". Include 6-8 interconnected nodes with prerequisites, category, estimated hours, retention days left, and mastery %.`,
        config: {
          systemInstruction: 'You are NeuroSphere OS Knowledge Graph Architect. Return structured JSON with array of nodes.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              nodes: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    title: { type: Type.STRING },
                    category: { type: Type.STRING },
                    masteryLevel: { type: Type.NUMBER },
                    complexity: { type: Type.STRING },
                    prerequisites: { type: Type.ARRAY, items: { type: Type.STRING } },
                    nextNodes: { type: Type.ARRAY, items: { type: Type.STRING } },
                    summary: { type: Type.STRING },
                    estimatedHours: { type: Type.NUMBER },
                    retentionDaysLeft: { type: Type.NUMBER },
                  },
                  required: ['id', 'title', 'category', 'masteryLevel', 'complexity', 'summary', 'prerequisites', 'nextNodes', 'estimatedHours', 'retentionDaysLeft'],
                },
              },
            },
            required: ['nodes'],
          },
        },
      });

      const parsed = JSON.parse(response.text || '{}');
      return res.json({ success: true, data: parsed });
    }

    // Default Knowledge Graph Nodes Fallback
    res.json({
      success: true,
      data: {
        nodes: [
          {
            id: 'node-1',
            title: `${topic} Fundamentals`,
            category: 'Core Theory',
            masteryLevel: 92,
            complexity: 'Beginner',
            prerequisites: [],
            nextNodes: ['node-2', 'node-3'],
            summary: `Essential principles, definitions, and mathematical foundations of ${topic}.`,
            estimatedHours: 4,
            retentionDaysLeft: 12,
          },
          {
            id: 'node-2',
            title: 'Consensus & Coordination Protocols',
            category: 'Architecture',
            masteryLevel: 78,
            complexity: 'Intermediate',
            prerequisites: ['node-1'],
            nextNodes: ['node-4'],
            summary: 'Raft, Paxos, 2PC, and quorum-based distributed agreement mechanisms.',
            estimatedHours: 6,
            retentionDaysLeft: 5,
          },
          {
            id: 'node-3',
            title: 'Fault Tolerance & Replication',
            category: 'Reliability',
            masteryLevel: 65,
            complexity: 'Intermediate',
            prerequisites: ['node-1'],
            nextNodes: ['node-5'],
            summary: 'Leader-follower replication, split-brain mitigation, and heartbeat health checks.',
            estimatedHours: 5,
            retentionDaysLeft: 3,
          },
          {
            id: 'node-4',
            title: 'Distributed Transactions & Saga Pattern',
            category: 'Data Systems',
            masteryLevel: 45,
            complexity: 'Advanced',
            prerequisites: ['node-2'],
            nextNodes: ['node-6'],
            summary: 'Managing eventual consistency across microservices with compensating transactions.',
            estimatedHours: 8,
            retentionDaysLeft: 1,
          },
          {
            id: 'node-5',
            title: 'Event Streaming & Log-Structured Storage',
            category: 'Data Pipelines',
            masteryLevel: 58,
            complexity: 'Advanced',
            prerequisites: ['node-3'],
            nextNodes: ['node-6'],
            summary: 'Append-only write logs, Kafka partition consumer groups, and idempotent consumers.',
            estimatedHours: 7,
            retentionDaysLeft: 4,
          },
          {
            id: 'node-6',
            title: 'High Scalability & Global Edge Routing',
            category: 'Production OS',
            masteryLevel: 30,
            complexity: 'Expert',
            prerequisites: ['node-4', 'node-5'],
            nextNodes: [],
            summary: 'Anycast DNS, global load balancing, rate limiting, and zero-trust perimeter security.',
            estimatedHours: 10,
            retentionDaysLeft: 0,
          },
        ],
      },
    });
  } catch (error: any) {
    console.error('Knowledge graph error:', error);
    res.status(500).json({ success: false, error: error?.message || 'Failed to expand knowledge graph' });
  }
});

// -------------------------------------------------------------
// 4. Memory Prediction Engine Endpoint
// -------------------------------------------------------------
app.post('/api/ai/memory/predict', async (req: Request, res: Response) => {
  try {
    const { flashcards = [] } = req.body;
    const ai = getGeminiClient();

    if (ai) {
      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: `Analyze student memory retention for the following flashcard items: ${JSON.stringify(flashcards)}. Predict retention decay curves over 14 days, identify cards at immediate risk of forgetting, and provide optimal spaced repetition timing.`,
        config: {
          systemInstruction: 'You are NeuroSphere OS Ebbinghaus Memory Engine. Return structured JSON with retention points and card priority schedule.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              overallRetentionRate: { type: Type.NUMBER },
              cardsDueCount: { type: Type.NUMBER },
              retentionCurve: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    day: { type: Type.NUMBER },
                    predictedRetention: { type: Type.NUMBER },
                    withoutReview: { type: Type.NUMBER },
                  },
                  required: ['day', 'predictedRetention', 'withoutReview'],
                },
              },
              priorityQueue: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    concept: { type: Type.STRING },
                    urgency: { type: Type.STRING },
                    decayFactor: { type: Type.NUMBER },
                    recommendedIntervalHours: { type: Type.NUMBER },
                  },
                  required: ['id', 'concept', 'urgency', 'decayFactor', 'recommendedIntervalHours'],
                },
              },
            },
            required: ['overallRetentionRate', 'cardsDueCount', 'retentionCurve', 'priorityQueue'],
          },
        },
      });

      const parsed = JSON.parse(response.text || '{}');
      return res.json({ success: true, data: parsed });
    }

    // Default Ebbinghaus curve fallback
    res.json({
      success: true,
      data: {
        overallRetentionRate: 74.5,
        cardsDueCount: 4,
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
        priorityQueue: [
          { id: 'fc-101', concept: 'Cache Invalidation (LRU vs LFU)', urgency: 'CRITICAL', decayFactor: 0.42, recommendedIntervalHours: 2 },
          { id: 'fc-102', concept: 'B-Tree vs LSM-Tree Indexing', urgency: 'HIGH', decayFactor: 0.58, recommendedIntervalHours: 6 },
          { id: 'fc-103', concept: 'CAP Theorem & PACELC Tradeoffs', urgency: 'MEDIUM', decayFactor: 0.71, recommendedIntervalHours: 24 },
          { id: 'fc-104', concept: 'TLS 1.3 Handshake Sequence', urgency: 'LOW', decayFactor: 0.89, recommendedIntervalHours: 72 },
        ],
      },
    });
  } catch (error: any) {
    console.error('Memory engine error:', error);
    res.status(500).json({ success: false, error: error?.message || 'Failed to calculate memory prediction' });
  }
});

// -------------------------------------------------------------
// 5. Career & Resume Intelligence Endpoint
// -------------------------------------------------------------
app.post('/api/ai/career/analyze-resume', async (req: Request, res: Response) => {
  try {
    const { resumeText = '', targetRole = 'Senior AI Engineer' } = req.body;
    const ai = getGeminiClient();

    if (ai) {
      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: `Evaluate this candidate resume for the role of "${targetRole}". Resume Content:\n"${resumeText.slice(0, 3000)}"\nCalculate ATS compliance score (0-100), identify strong points, critical missing skill gaps, formatting evaluation, keyword alignment percentage, and recommend 3 portfolio projects.`,
        config: {
          systemInstruction: 'You are NeuroSphere OS Career Intelligence & Resume ATS Specialist. Return structured JSON.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              overallAtsScore: { type: Type.NUMBER },
              strengthPoints: { type: Type.ARRAY, items: { type: Type.STRING } },
              criticalGaps: { type: Type.ARRAY, items: { type: Type.STRING } },
              formattingRating: { type: Type.STRING },
              keywordMatchPercentage: { type: Type.NUMBER },
              recommendedProjects: { type: Type.ARRAY, items: { type: Type.STRING } },
              improvedSummary: { type: Type.STRING },
            },
            required: ['overallAtsScore', 'strengthPoints', 'criticalGaps', 'formattingRating', 'keywordMatchPercentage', 'recommendedProjects', 'improvedSummary'],
          },
        },
      });

      const parsed = JSON.parse(response.text || '{}');
      return res.json({ success: true, data: parsed });
    }

    // Default Resume Analysis Fallback
    res.json({
      success: true,
      data: {
        overallAtsScore: 82,
        strengthPoints: [
          'Strong full-stack experience with React 19, TypeScript, and Node.js microservices',
          'Demonstrated expertise in REST API engineering and state management',
          'Clean presentation of technical project deliverables and metrics',
        ],
        criticalGaps: [
          `Missing explicit hands-on metrics for ${targetRole} vector search & embeddings`,
          'Needs quantified benchmark achievements (e.g. latency reduced by 35%, throughput doubled)',
          'System architecture section lacks distributed tracing & observability tools (OpenTelemetry/Prometheus)',
        ],
        formattingRating: 'A (Clean, single-column, ATS parser compatible)',
        keywordMatchPercentage: 78,
        recommendedProjects: [
          'Build an Autonomous Multi-Agent RAG Orchestrator using Gemini 3.6 Flash & Vector DB',
          'Engineered a High-Throughput Event Streaming Pipeline with Distributed Consensus',
          'Deploy an Edge-Optimized Real-Time WebRTC AI Audio Voice Streamer',
        ],
        improvedSummary: `Results-driven ${targetRole} specializing in modern TypeScript microservices, high-concurrency Node.js architectures, and Google Gemini AI model integrations. Proven track record of scaling low-latency web platforms with 99.99% uptime.`,
      },
    });
  } catch (error: any) {
    console.error('Resume analyze error:', error);
    res.status(500).json({ success: false, error: error?.message || 'Failed to analyze resume' });
  }
});

// -------------------------------------------------------------
// 6. AI Technical Interview Coach Endpoint
// -------------------------------------------------------------
app.post('/api/ai/interview/generate-question', async (req: Request, res: Response) => {
  try {
    const { role = 'Full Stack Architect', topic = 'System Design', difficulty = 'Senior' } = req.body;
    const ai = getGeminiClient();

    if (ai) {
      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: `Generate a realistic technical interview question for candidate interviewing for "${role}", focusing on "${topic}" at difficulty level "${difficulty}". Provide key points to cover.`,
        config: {
          systemInstruction: 'You are NeuroSphere OS Technical Interview Coach. Return structured JSON.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              role: { type: Type.STRING },
              topic: { type: Type.STRING },
              questionText: { type: Type.STRING },
              difficulty: { type: Type.STRING },
              keyPointsToCover: { type: Type.ARRAY, items: { type: Type.STRING } },
            },
            required: ['id', 'role', 'topic', 'questionText', 'difficulty', 'keyPointsToCover'],
          },
        },
      });

      const parsed = JSON.parse(response.text || '{}');
      return res.json({ success: true, data: parsed });
    }

    res.json({
      success: true,
      data: {
        id: `q-${Date.now()}`,
        role,
        topic,
        questionText: `How would you architect a real-time collaborative whiteboarding service (like Figma/Miro) supporting 50,000 concurrent active users with sub-50ms sync latency and conflict resolution?`,
        difficulty,
        keyPointsToCover: [
          'Operational Transformation (OT) vs Conflict-Free Replicated Data Types (CRDTs)',
          'WebSocket cluster architecture with Redis Pub/Sub backplane',
          'Client-side optimistic rendering and state reconciliation',
          'Database storage strategy (event sourcing / snapshotting)',
        ],
      },
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error?.message || 'Failed to generate question' });
  }
});

app.post('/api/ai/interview/evaluate', async (req: Request, res: Response) => {
  try {
    const { questionText, userAnswer, role } = req.body;
    const ai = getGeminiClient();

    if (ai) {
      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: `Evaluate this technical answer for role "${role}". Question: "${questionText}". Candidate Answer: "${userAnswer}". Grade technical accuracy, clarity, confidence score, missing key points, strong points, and actionable tips.`,
        config: {
          systemInstruction: 'You are NeuroSphere OS AI Interview Evaluation Specialist. Return structured JSON.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              questionId: { type: Type.STRING },
              userAnswer: { type: Type.STRING },
              overallScore: { type: Type.NUMBER },
              technicalAccuracy: { type: Type.NUMBER },
              clarityAndStructure: { type: Type.NUMBER },
              confidenceScore: { type: Type.NUMBER },
              missingConcepts: { type: Type.ARRAY, items: { type: Type.STRING } },
              strongPoints: { type: Type.ARRAY, items: { type: Type.STRING } },
              actionableFeedback: { type: Type.STRING },
            },
            required: ['overallScore', 'technicalAccuracy', 'clarityAndStructure', 'confidenceScore', 'missingConcepts', 'strongPoints', 'actionableFeedback'],
          },
        },
      });

      const parsed = JSON.parse(response.text || '{}');
      return res.json({ success: true, data: parsed });
    }

    res.json({
      success: true,
      data: {
        questionId: 'q-demo',
        userAnswer,
        overallScore: 86,
        technicalAccuracy: 88,
        clarityAndStructure: 84,
        confidenceScore: 85,
        missingConcepts: ['Explicit mention of CRDT state compaction', 'Rate limiting per WebSocket connection'],
        strongPoints: ['Clear explanation of Redis Pub/Sub scaling', 'Good understanding of client optimistic updates'],
        actionableFeedback: 'Great architectural baseline! To elevate this answer to Staff level, detail how you would handle network partition recovery and state snapshotting.',
      },
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error?.message || 'Failed to evaluate answer' });
  }
});

// -------------------------------------------------------------
// 7. Code Analysis & Refactoring Endpoint
// -------------------------------------------------------------
app.post('/api/ai/code/analyze', async (req: Request, res: Response) => {
  try {
    const { codeSnippet = '', language = 'typescript' } = req.body;
    const ai = getGeminiClient();

    if (ai) {
      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: `Analyze this ${language} code snippet for time complexity, space complexity, quality score (0-100), security/logic flaws, and provide clean refactored code with explanations.\nCode:\n\`\`\`${language}\n${codeSnippet.slice(0, 4000)}\n\`\`\``,
        config: {
          systemInstruction: 'You are NeuroSphere OS Code Analysis & Refactoring Engine. Return structured JSON.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              timeComplexity: { type: Type.STRING },
              spaceComplexity: { type: Type.STRING },
              codeQualityScore: { type: Type.NUMBER },
              vulnerabilities: { type: Type.ARRAY, items: { type: Type.STRING } },
              refactoredCode: { type: Type.STRING },
              explanation: { type: Type.STRING },
              performanceImprovements: { type: Type.ARRAY, items: { type: Type.STRING } },
            },
            required: ['timeComplexity', 'spaceComplexity', 'codeQualityScore', 'vulnerabilities', 'refactoredCode', 'explanation', 'performanceImprovements'],
          },
        },
      });

      const parsed = JSON.parse(response.text || '{}');
      return res.json({ success: true, data: parsed });
    }

    res.json({
      success: true,
      data: {
        timeComplexity: 'O(N log N)',
        spaceComplexity: 'O(N)',
        codeQualityScore: 88,
        vulnerabilities: ['Potential unhandled null/undefined object access in nested loops', 'Missing type guards on input parameters'],
        refactoredCode: `// Optimized & Type-Safe Refactor
export function processKnowledgeNodes<T extends { id: string; priority: number }>(nodes: T[]): T[] {
  if (!Array.isArray(nodes) || nodes.length === 0) return [];
  
  // Use Map for O(1) deduplication and maintain insertion order
  const nodeMap = new Map<string, T>();
  for (const node of nodes) {
    if (node?.id && !nodeMap.has(node.id)) {
      nodeMap.set(node.id, node);
    }
  }
  
  return Array.from(nodeMap.values()).sort((a, b) => b.priority - a.priority);
}`,
        explanation: 'Refactored duplicate checking from O(N^2) array lookup to O(N) Hash Map lookup, added array guard validation, and leveraged modern ES2022 Map utilities.',
        performanceImprovements: ['Reduced lookup execution time by ~65%', 'Prevented runtime TypeError on empty or invalid node arrays'],
      },
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error?.message || 'Failed to analyze code' });
  }
});

// -------------------------------------------------------------
// 8. Semester Predictor Endpoint
// -------------------------------------------------------------
app.post('/api/ai/semester/predict', async (req: Request, res: Response) => {
  try {
    const { courses = [] } = req.body;
    const ai = getGeminiClient();

    if (ai) {
      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: `Analyze academic courses: ${JSON.stringify(courses)}. Calculate overall GPA prediction, identify high-risk topic vulnerability zones, required weekly study hours per subject, and exam stress score.`,
        config: {
          systemInstruction: 'You are NeuroSphere OS Semester GPA Predictor Engine. Return structured JSON.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              predictedGpa: { type: Type.NUMBER },
              overallStressLevel: { type: Type.STRING },
              recommendedWeeklyHours: { type: Type.NUMBER },
              courseBreakdown: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    courseCode: { type: Type.STRING },
                    courseName: { type: Type.STRING },
                    targetGrade: { type: Type.STRING },
                    predictedGrade: { type: Type.STRING },
                    confidenceScore: { type: Type.NUMBER },
                    highRiskTopics: { type: Type.ARRAY, items: { type: Type.STRING } },
                    requiredStudyHoursPerWeek: { type: Type.NUMBER },
                  },
                  required: ['courseCode', 'courseName', 'targetGrade', 'predictedGrade', 'confidenceScore', 'highRiskTopics', 'requiredStudyHoursPerWeek'],
                },
              },
            },
            required: ['predictedGpa', 'overallStressLevel', 'recommendedWeeklyHours', 'courseBreakdown'],
          },
        },
      });

      const parsed = JSON.parse(response.text || '{}');
      return res.json({ success: true, data: parsed });
    }

    res.json({
      success: true,
      data: {
        predictedGpa: 3.88,
        overallStressLevel: 'MODERATE (OPTIMAL FOCUS ZONE)',
        recommendedWeeklyHours: 18.5,
        courseBreakdown: [
          {
            courseCode: 'CS-401',
            courseName: 'Advanced Distributed Systems',
            targetGrade: 'A',
            predictedGrade: 'A',
            confidenceScore: 92,
            highRiskTopics: ['Byzantine Fault Tolerance', 'Linearizability Verification'],
            requiredStudyHoursPerWeek: 5.5,
          },
          {
            courseCode: 'CS-420',
            courseName: 'Artificial Intelligence & Neural Architectures',
            targetGrade: 'A',
            predictedGrade: 'A-',
            confidenceScore: 88,
            highRiskTopics: ['Attention Multi-Head Matrix Derivatives', 'Quantization Distillation'],
            requiredStudyHoursPerWeek: 6.0,
          },
          {
            courseCode: 'CS-380',
            courseName: 'Database Kernel Engineering',
            targetGrade: 'A',
            predictedGrade: 'A',
            confidenceScore: 94,
            highRiskTopics: ['WAL Buffer Management', 'MVCC Isolation Leakage'],
            requiredStudyHoursPerWeek: 4.0,
          },
          {
            courseCode: 'MATH-310',
            courseName: 'Stochastic Processes & Queueing Theory',
            targetGrade: 'B+',
            predictedGrade: 'B+',
            confidenceScore: 81,
            highRiskTopics: ['Markov Chain Steady State Equations', 'Poisson Arrival Drift'],
            requiredStudyHoursPerWeek: 3.0,
          },
        ],
      },
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error?.message || 'Failed to predict semester' });
  }
});

// -------------------------------------------------------------
// 9. AI OS Terminal Execution Endpoint
// -------------------------------------------------------------
app.post('/api/ai/terminal/execute', async (req: Request, res: Response) => {
  try {
    const { command = '' } = req.body;
    const ai = getGeminiClient();

    if (ai) {
      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: `Process command in NeuroSphere OS Terminal environment: "${command}". Respond like an advanced cyberpunk AI Operating System shell with technical clarity, metric breakdown, and status feedback.`,
        config: {
          systemInstruction: 'You are NeuroSphere OS Terminal Kernel (ns-sh v4.2). Return concise, clean, technical terminal string output.',
        },
      });

      return res.json({ success: true, output: response.text });
    }

    let output = '';
    const cmdLower = command.trim().toLowerCase();

    if (cmdLower === 'twin status' || cmdLower === 'twin') {
      output = `[NEUROSPHERE OS - DIGITAL TWIN STATE]
------------------------------------------------
Cognitive Velocity: 14.2 nodes/wk | Mastery: 84%
Cognitive Fatigue : 32.5% [OPTIMAL FOCUS]
Retention Index   : 88.5% [EBBINGHAUS STABLE]
Recommended Focus : Distributed Consensus & Dynamic Programming`;
    } else if (cmdLower.startsWith('graph') || cmdLower === 'graph status') {
      output = `[KNOWLEDGE GRAPH SUBSYSTEM]
------------------------------------------------
Active Graph Nodes: 24 Interconnected Nodes
Core Focus Topic  : Distributed Systems & AI Systems
Prerequisite Graph: 100% Resolved (Zero Cycles detected)
Sync Status       : Live Memory Map Linked`;
    } else if (cmdLower.startsWith('help')) {
      output = `[NEUROSPHERE OS COMMAND REFERENCE]
- twin status      : View Digital Learning Twin metrics
- graph generate   : Expand knowledge graph canvas
- memory status    : View Ebbinghaus retention schedule
- career scan      : Run ATS resume & skill gap scan
- code review      : Execute AST static code analysis
- blueprint list   : List all 20 architectural specifications
- system health    : Query OS kernel metrics`;
    } else {
      output = `[NEUROSPHERE OS KERNEL] Command executed: "${command}"
Status: SUCCESS
System load nominal. Type 'help' for available OS utilities.`;
    }

    res.json({ success: true, output });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error?.message || 'Terminal command execution failed' });
  }
});

// -------------------------------------------------------------
// Express Vite Middleware Setup & Static Server
// -------------------------------------------------------------
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[NEUROSPHERE OS] Autonomous Academic OS running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
