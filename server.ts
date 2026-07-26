import express, { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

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
// 10. Auth & RBAC Security Subsystem
// -------------------------------------------------------------
const mockAuditLogs = [
  { id: 'aud-1', timestamp: new Date().toLocaleTimeString(), user: 'Alex Rivera (Student)', action: 'JWT Auth Login', ip: '192.168.1.104', status: 'SUCCESS', details: 'Authenticated via RSA-256 JWT key signature' },
  { id: 'aud-2', timestamp: new Date().toLocaleTimeString(), user: 'Dr. Sarah Vance (Professor)', action: 'RBAC Permission Check', ip: '10.0.4.12', status: 'SUCCESS', details: 'Granted Professor override on Course CS-401' },
  { id: 'aud-3', timestamp: new Date().toLocaleTimeString(), user: 'Anonymous Client', action: 'CSRF Token Validation', ip: '172.16.0.4', status: 'SUCCESS', details: 'Sanitized request headers & origin verification' },
];

app.post('/api/auth/login', (req: Request, res: Response) => {
  const { email, password, role = 'Student' } = req.body;
  
  const auditLog = {
    id: `aud-${Date.now()}`,
    timestamp: new Date().toLocaleTimeString(),
    user: `${email || 'alex.rivera@neurosphere.edu'} (${role})`,
    action: 'JWT User Login',
    ip: req.ip || '127.0.0.1',
    status: 'SUCCESS' as const,
    details: `Role ${role} granted with active JWT token session`,
  };
  mockAuditLogs.unshift(auditLog);

  res.json({
    success: true,
    user: {
      id: 'usr-101',
      name: email ? email.split('@')[0].toUpperCase() : 'ALEX RIVERA',
      email: email || 'alex.rivera@neurosphere.edu',
      role,
      token: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.nsos_${Date.now()}`,
      permissions: role === 'Professor' ? ['read', 'write', 'grade', 'admin'] : ['read', 'write', 'execute'],
    },
  });
});

app.get('/api/security/audit', (req: Request, res: Response) => {
  res.json({ success: true, auditLogs: mockAuditLogs });
});

// -------------------------------------------------------------
// 11. AI Smart Study Planner & Revision Scheduler
// -------------------------------------------------------------
app.post('/api/ai/planner/generate', async (req: Request, res: Response) => {
  try {
    const { availableHoursPerDay = 4, targetGpa = 3.9, weakTopics = [] } = req.body;
    const ai = getGeminiClient();

    if (ai) {
      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: `Generate an optimal weekly 7-day study schedule and habit tracker for student with ${availableHoursPerDay} hrs/day, target GPA ${targetGpa}, weak topics: ${JSON.stringify(weakTopics)}. Factor in Ebbinghaus Spaced Repetition reviews.`,
        config: {
          systemInstruction: 'You are NeuroSphere OS AI Study Planner Architect. Return structured JSON.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              schedule: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    day: { type: Type.STRING },
                    timeSlot: { type: Type.STRING },
                    topic: { type: Type.STRING },
                    courseCode: { type: Type.STRING },
                    focusType: { type: Type.STRING },
                    durationMinutes: { type: Type.NUMBER },
                    completed: { type: Type.BOOLEAN },
                  },
                  required: ['id', 'day', 'timeSlot', 'topic', 'courseCode', 'focusType', 'durationMinutes', 'completed'],
                },
              },
              habits: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    title: { type: Type.STRING },
                    category: { type: Type.STRING },
                    streakDays: { type: Type.NUMBER },
                    targetDailyMinutes: { type: Type.NUMBER },
                    completedToday: { type: Type.BOOLEAN },
                  },
                  required: ['id', 'title', 'category', 'streakDays', 'targetDailyMinutes', 'completedToday'],
                },
              },
            },
            required: ['schedule', 'habits'],
          },
        },
      });

      const parsed = JSON.parse(response.text || '{}');
      return res.json({ success: true, data: parsed });
    }

    res.json({
      success: true,
      data: {
        schedule: [
          { id: 's-1', day: 'Monday', timeSlot: '09:00 - 10:30', topic: 'Raft Leader Election & Log Replication', courseCode: 'CS-401', focusType: 'New Concept', durationMinutes: 90, completed: true },
          { id: 's-2', day: 'Monday', timeSlot: '14:00 - 15:00', topic: 'Ebbinghaus Flashcard SRS Review', courseCode: 'CS-380', focusType: 'Ebbinghaus SRS Review', durationMinutes: 60, completed: false },
          { id: 's-3', day: 'Tuesday', timeSlot: '10:00 - 11:30', topic: 'Attention Matrix Derivatives & KV Cache', courseCode: 'CS-420', focusType: 'New Concept', durationMinutes: 90, completed: false },
          { id: 's-4', day: 'Wednesday', timeSlot: '15:00 - 17:00', topic: 'Dynamic Programming & Graph Algorithmic Coding', courseCode: 'CS-301', focusType: 'Coding Practice', durationMinutes: 120, completed: false },
        ],
        habits: [
          { id: 'h-1', title: '30m Daily Spaced Repetition Review', category: 'Revision', streakDays: 14, targetDailyMinutes: 30, completedToday: true },
          { id: 'h-2', title: '1 Technical LeetCode/System Design Problem', category: 'Coding', streakDays: 9, targetDailyMinutes: 45, completedToday: true },
          { id: 'h-3', title: 'Read 1 Blueprint Architecture Document', category: 'Cognitive', streakDays: 5, targetDailyMinutes: 20, completedToday: false },
        ],
      },
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error?.message || 'Planner generation failed' });
  }
});

// -------------------------------------------------------------
// 12. Semantic RAG & Vector Search Engine
// -------------------------------------------------------------
app.post('/api/ai/rag/search', async (req: Request, res: Response) => {
  try {
    const { query = 'Raft consensus algorithm' } = req.body;
    const ai = getGeminiClient();

    if (ai) {
      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: `Perform a semantic vector RAG search across the NeuroSphere OS knowledge corpus for query: "${query}". Return 3 relevant document matches with cosine similarity scores (0.75 - 0.98), excerpts, and titles.`,
        config: {
          systemInstruction: 'You are NeuroSphere OS Semantic RAG Vector Search Engine. Return structured JSON array.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              results: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    documentTitle: { type: Type.STRING },
                    filename: { type: Type.STRING },
                    snippet: { type: Type.STRING },
                    cosineSimilarityScore: { type: Type.NUMBER },
                    category: { type: Type.STRING },
                  },
                  required: ['documentTitle', 'filename', 'snippet', 'cosineSimilarityScore', 'category'],
                },
              },
            },
            required: ['results'],
          },
        },
      });

      const parsed = JSON.parse(response.text || '{}');
      return res.json({ success: true, data: parsed });
    }

    res.json({
      success: true,
      data: {
        results: [
          {
            documentTitle: '02_knowledge_graph_engine_spec.md',
            filename: '02_knowledge_graph_engine_spec.md',
            snippet: 'The Knowledge Graph Engine represents academic concepts as directed acyclic graphs (DAGs) with explicit prerequisite edges and vector embedding similarity metrics.',
            cosineSimilarityScore: 0.94,
            category: 'Architecture Spec',
          },
          {
            documentTitle: '01_digital_twin_engine_spec.md',
            filename: '01_digital_twin_engine_spec.md',
            snippet: 'Digital Learning Twin models student memory decay using Ebbinghaus exponential retention equations and cognitive load estimators.',
            cosineSimilarityScore: 0.88,
            category: 'System Core',
          },
          {
            documentTitle: '14_ai_terminal_interface_spec.md',
            filename: '14_ai_terminal_interface_spec.md',
            snippet: 'The Cyber Terminal ns-sh routes CLI requests to Gemini 3.6 Flash endpoints with zero client key leakage.',
            cosineSimilarityScore: 0.81,
            category: 'CLI Kernel',
          },
        ],
      },
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error?.message || 'RAG search failed' });
  }
});

// -------------------------------------------------------------
// 13. AI Project Builder & Architecture Blueprint Generator
// -------------------------------------------------------------
app.post('/api/ai/project-builder/generate', async (req: Request, res: Response) => {
  try {
    const { prompt = 'Build a real-time collaborative code editor with AI pair programmer' } = req.body;
    const ai = getGeminiClient();

    if (ai) {
      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: `Generate a full production architecture blueprint and roadmap for student project request: "${prompt}". Return project title, architecture type, folder tree structure, 4 milestone phases, and security considerations.`,
        config: {
          systemInstruction: 'You are NeuroSphere OS AI Project Architect. Return structured JSON.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              projectTitle: { type: Type.STRING },
              description: { type: Type.STRING },
              architectureType: { type: Type.STRING },
              folderTree: { type: Type.STRING },
              roadmap: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    stepNumber: { type: Type.NUMBER },
                    phaseName: { type: Type.STRING },
                    deliverables: { type: Type.ARRAY, items: { type: Type.STRING } },
                    recommendedTechStack: { type: Type.ARRAY, items: { type: Type.STRING } },
                    estimatedDays: { type: Type.NUMBER },
                  },
                  required: ['stepNumber', 'phaseName', 'deliverables', 'recommendedTechStack', 'estimatedDays'],
                },
              },
              securityConsiderations: { type: Type.ARRAY, items: { type: Type.STRING } },
            },
            required: ['projectTitle', 'description', 'architectureType', 'folderTree', 'roadmap', 'securityConsiderations'],
          },
        },
      });

      const parsed = JSON.parse(response.text || '{}');
      return res.json({ success: true, data: parsed });
    }

    res.json({
      success: true,
      data: {
        projectTitle: prompt,
        description: 'Automated AI Blueprint generated with production modularity and real-time WebSockets.',
        architectureType: 'Full-Stack Vite + Express Microservices with Gemini AI API',
        folderTree: `├── src/
│   ├── components/
│   │   ├── EditorCanvas.tsx
│   │   └── AIPairProgrammer.tsx
│   ├── hooks/
│   └── types/
├── server/
│   ├── websocket/
│   └── routes/
└── package.json`,
        roadmap: [
          { stepNumber: 1, phaseName: 'System Architecture & Data Schema', deliverables: ['Define TypeScript interfaces', 'Configure Express + Vite backend'], recommendedTechStack: ['TypeScript', 'Express', 'Vite'], estimatedDays: 2 },
          { stepNumber: 2, phaseName: 'Real-Time WebSocket Engine', deliverables: ['Operational Transformation / CRDTs', 'Broadcast updates'], recommendedTechStack: ['ws', 'Socket.io', 'Node.js'], estimatedDays: 4 },
          { stepNumber: 3, phaseName: 'Gemini AI Autocomplete Integration', deliverables: ['Server proxy route', 'In-line ghost text suggestions'], recommendedTechStack: ['@google/genai', 'Gemini 3.6 Flash'], estimatedDays: 3 },
          { stepNumber: 4, phaseName: 'CI/CD & Production Containerization', deliverables: ['Docker container build', 'Health checks'], recommendedTechStack: ['Docker', 'Cloud Run', 'GitHub Actions'], estimatedDays: 2 },
        ],
        securityConsiderations: [
          'Store Gemini API key exclusively in server environment variables',
          'Enforce JWT token signature on all WebSocket Handshake connections',
        ],
      },
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error?.message || 'Project roadmap generation failed' });
  }
});

// -------------------------------------------------------------
// 14. AI System Architecture Studio Audit
// -------------------------------------------------------------
app.post('/api/ai/architecture/analyze', async (req: Request, res: Response) => {
  try {
    const { nodes, edges } = req.body || {};
    const nodeNames = Array.isArray(nodes) ? nodes.map((n: any) => n.name).join(', ') : 'Standard System Topology';

    const aiClient = getGeminiClient();
    if (aiClient) {
      const prompt = `Analyze this system architecture topology and return JSON:
Nodes: ${nodeNames}
Return JSON strictly with format:
{
  "overallHealthScore": 92,
  "totalMonthlyCostUsd": 540,
  "estimatedMaxRps": 2400,
  "avgLatencyMs": 35,
  "singlePointsOfFailure": ["Cloud SQL Primary Database single instance"],
  "bottlenecks": ["Express Node.js Server high CPU on unindexed queries"],
  "aiRecommendations": [
    "Provision a PostgreSQL Read Replica to handle read queries",
    "Enable response caching at API Gateway level",
    "Enforce rate limiting on AI inference proxy routes"
  ]
}`;
      const response = await aiClient.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: { responseMimeType: 'application/json' },
      });

      const parsed = JSON.parse(response.text || '{}');
      return res.json({ success: true, data: parsed });
    }

    // Fallback response
    const totalCost = Array.isArray(nodes) ? nodes.reduce((acc: number, n: any) => acc + (n.monthlyCostUsd || 50), 0) : 580;
    res.json({
      success: true,
      data: {
        overallHealthScore: 91,
        totalMonthlyCostUsd: totalCost,
        estimatedMaxRps: 2800,
        avgLatencyMs: 32,
        singlePointsOfFailure: ['Primary Database Single Node (Recommend Read Replicas)'],
        bottlenecks: ['Inference API queue length under burst load'],
        aiRecommendations: [
          'Deploy Redis L2 memory caching layer for zero-latency lookups.',
          'Implement horizontal pod autoscaling (HPA) for Express backend.',
          'Use gRPC for inter-microservice internal communications.',
        ],
      },
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error?.message || 'Architecture audit failed' });
  }
});

// -------------------------------------------------------------
// 15. Admin Portal & System Health Metrics
// -------------------------------------------------------------
app.get('/api/admin/metrics', (req: Request, res: Response) => {
  res.json({
    success: true,
    data: {
      cpuUsagePercentage: 14.2,
      memoryUsageMb: 248.6,
      activeJwtSessions: 142,
      geminiApiRequestsTotal: 3820,
      vectorEmbeddingsStored: 18450,
      databaseStatus: 'Healthy',
    },
  });
});


// -------------------------------------------------------------
// Catch-all 404 & Error Handler for /api/* requests (Ensures JSON response)
// -------------------------------------------------------------
app.all('/api/*', (req: Request, res: Response) => {
  res.status(404).json({ success: false, error: `API route ${req.originalUrl} not found` });
});

app.use((err: any, req: Request, res: Response, next: any) => {
  console.error('[SERVER ERROR]', err);
  if (res.headersSent) return next(err);
  res.status(500).json({ success: false, error: err?.message || 'Internal Server Error' });
});

// -------------------------------------------------------------
// Express Vite Middleware Setup & Static Server
// -------------------------------------------------------------
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: false },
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
