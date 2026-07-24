import { BlueprintDoc } from '../types';

export const BLUEPRINT_DOCUMENTS: BlueprintDoc[] = [
  {
    id: '01',
    filename: '01_PRODUCT_VISION.md',
    title: 'Product Vision & Core Philosophy',
    category: 'Vision & Strategy',
    readTimeMinutes: 6,
    content: `# NeuroSphere OS: Product Vision & Core Philosophy

## Executive Summary
**NeuroSphere OS** is "The Autonomous Academic Operating System" engineered to redefine how human minds acquire, consolidate, retain, and operationalize complex technical knowledge. 

Traditional Learning Management Systems (LMS) act as passive static document repositories. NeuroSphere OS introduces a paradigm shift: an **Autonomous Digital Learning Twin** that models every student's cognitive velocity, memory retention curves, skill gaps, coding patterns, and career readiness in real time.

## Primary Objective
Create an adaptive AI learning ecosystem that constructs a dynamic **Digital Learning Twin** for every student, understanding:
- **Cognitive Velocity**: Learning speed & comprehension rate across abstract vs. applied topics.
- **Memory Retention**: Ebbinghaus decay function predictions per concept.
- **Knowledge & Skill Graphs**: Interconnected prerequisite dependencies and mastery depth.
- **Career Synchronization**: Real-time industry skill gap tracking & automated ATS resume alignment.
- **Interactive Evaluation**: Real-time AI technical interview coaching & deep code refactoring.

## Core Philosophical Tenets
1. **Zero AI Slop**: Precision visual design, mathematical typography scaling, high contrast glassmorphism, zero unnecessary visual noise.
2. **Server-Authoritative Intelligence**: All AI reasoning is executed server-side via Google's Gemini models (\`@google/genai\`), maintaining key security and client speed.
3. **Continuous Self-Optimization**: The system actively re-calculates study timetables and high-risk topic queues after every learning session.
`
  },
  {
    id: '02',
    filename: '02_SOFTWARE_REQUIREMENTS_SPECIFICATION.md',
    title: 'Software Requirements Specification (SRS)',
    category: 'Requirements',
    readTimeMinutes: 10,
    content: `# Software Requirements Specification (SRS)

## 1. Functional Requirements

### FR-01: Digital Learning Twin
- **FR-01.1**: The system shall compute a real-time Cognitive Fatigue Score (0-100%) based on study session duration, mistake rate, and interaction latency.
- **FR-01.2**: The system shall dynamically generate personalized focus recommendations every session.

### FR-02: Knowledge Graph Engine
- **FR-02.1**: The system shall render an interactive visual concept graph with node prerequisites and mastery color coding.
- **FR-02.2**: The system shall allow automated node expansion using Gemini AI queries for any subject.

### FR-03: Memory Prediction Engine
- **FR-03.1**: The system shall calculate memory stability $S$ and retention $R = e^{-t/S}$ using updated Ebbinghaus decay formulas.
- **FR-03.2**: The system shall trigger automated review alerts before retention drops below 60%.

### FR-04: Career & Resume Intelligence
- **FR-04.1**: The system shall parse uploaded or typed resumes against target roles (e.g. AI Architect, Distributed Systems Lead).
- **FR-04.2**: The system shall generate an ATS score breakdown, identified skill gaps, and custom portfolio project recommendations.

### FR-05: AI Technical Interview Coach
- **FR-05.1**: The system shall conduct interactive multi-turn interview simulations with real-time scoring.
- **FR-05.2**: The system shall evaluate candidate responses for technical accuracy, clarity, and structural depth.

### FR-06: Code & Project Analysis Engine
- **FR-06.1**: The system shall analyze code for time/space complexity, edge case vulnerabilities, and produce refactored snippets.

## 2. Non-Functional Requirements
- **NFR-01 (Performance)**: Client UI transitions must maintain 60 FPS animation smoothness using motion/react.
- **NFR-02 (Security)**: API keys must remain server-side in \`process.env.GEMINI_API_KEY\`.
- **NFR-03 (Accessibility)**: WCAG 2.1 AA compliant color contrast ratios and full keyboard navigation.
`
  },
  {
    id: '03',
    filename: '03_SYSTEM_ARCHITECTURE.md',
    title: 'System Architecture & Data Flows',
    category: 'Architecture',
    readTimeMinutes: 8,
    content: `# System Architecture & Data Flows

## Architectural Overview
NeuroSphere OS uses a **Modular Full-Stack Monolith Architecture** with Express backend and Vite/React frontend, optimized for single-container deployment on Google Cloud Run.

\`\`\`
[ Client (React 19 + Vite) ]
          │
          │ REST API / JSON Payload
          ▼
[ Express Server (server.ts) ]
    ├── System Health Engine
    ├── Memory Engine Calculator
    ├── Knowledge Graph Resolver
    └── Gemini AI Orchestrator (@google/genai)
          │
          ▼
[ Google Gemini 3.6 Flash Engine ]
\`\`\`

## Data Flow Pipeline
1. **User Interaction**: Student completes a card review or submits code.
2. **Server Middleware**: Express verifies request headers, sanitizes payloads, and routes to appropriate domain handler.
3. **Gemini SDK Dispatch**: Server invokes \`ai.models.generateContent\` using model \`gemini-3.6-flash\` with structured JSON response schemas.
4. **State Update**: Digital Learning Twin updates retention indexes, cognitive velocity metrics, and mastery nodes.
`
  },
  {
    id: '04',
    filename: '04_TECH_STACK.md',
    title: 'Technology Stack & Specifications',
    category: 'Architecture',
    readTimeMinutes: 5,
    content: `# Technology Stack Specifications

## Frontend Layer
- **Framework**: React 19 + Vite 6
- **Styling**: Tailwind CSS v4 + Cyberpunk Glassmorphism Design System
- **Icons**: Lucide-React
- **Animations**: Motion (\`motion/react\` v12)
- **Language**: TypeScript 5.8 (Strict Mode)

## Backend Layer
- **Runtime**: Node.js ES Modules / CommonJS bundled via Esbuild
- **Server**: Express 4.21
- **TypeScript Runner**: \`tsx\` for Dev execution
- **AI SDK**: \`@google/genai\` v2.4 (Model: \`gemini-3.6-flash\`)

## Build & Production Packaging
- **Dev Script**: \`tsx server.ts\`
- **Build Script**: \`vite build && esbuild server.ts --bundle --platform=node --format=cjs --packages=external --sourcemap --outfile=dist/server.cjs\`
- **Start Script**: \`node dist/server.cjs\`
`
  },
  {
    id: '05',
    filename: '05_FOLDER_STRUCTURE.md',
    title: 'Domain-Driven Folder Structure',
    category: 'Architecture',
    readTimeMinutes: 4,
    content: `# Domain-Driven Folder Structure

\`\`\`
/
├── metadata.json                 # Platform metadata & permissions
├── package.json                  # Scripts & dependencies
├── server.ts                     # Express server & Gemini API handlers
├── vite.config.ts                # Vite config with HMR controls
├── src/
│   ├── main.tsx                  # React entry point
│   ├── App.tsx                   # Main layout container
│   ├── index.css                 # Global Tailwind CSS imports
│   ├── types/                    # Shared TypeScript interfaces
│   │   └── index.ts
│   ├── docs/                     # Blueprint markdown documents library
│   │   └── blueprintFiles.ts
│   ├── utils/                    # Shared helpers (math, formatting)
│   │   └── index.ts
│   └── components/
│       ├── common/               # Header, Nav, Command Palette
│       ├── digital-twin/         # Digital Learning Twin module
│       ├── knowledge-graph/      # Interactive graph visualizer
│       ├── memory-engine/        # Ebbinghaus review studio
│       ├── career-resume/        # ATS analyzer & skill gap
│       ├── interview-coach/      # AI Interview simulator
│       ├── code-analysis/        # Code refactoring engine
│       ├── semester-predictor/   # GPA & exam stress forecaster
│       ├── blueprint-explorer/   # Blueprint docs reader
│       └── terminal/             # Cyber OS Terminal
\`\`\`
`
  },
  {
    id: '06',
    filename: '06_DATABASE_DESIGN.md',
    title: 'Database Schema & Data Models',
    category: 'Database',
    readTimeMinutes: 7,
    content: `# Database Schema & Data Models

## Multi-Modal Storage Model
NeuroSphere OS combines relational structure with graph linkages and document states:

### 1. User & Digital Twin Profile
- \`student_id\`: UUID (Primary Key)
- \`name\`: String
- \`cognitive_fatigue\`: Float (0.0 - 100.0)
- \`learning_velocity\`: Float
- \`retention_index\`: Float
- \`mastery_score\`: Integer
- \`last_active_at\`: Timestamp

### 2. Knowledge Graph Nodes
- \`node_id\`: String (Primary Key)
- \`title\`: String
- \`category\`: String
- \`mastery_level\`: Integer (0-100)
- \`prerequisites\`: Array<String>
- \`retention_days_left\`: Integer

### 3. Memory Spaced Repetition (SRS) Items
- \`card_id\`: UUID
- \`concept_id\`: Foreign Key -> Knowledge Nodes
- \`question\`: Text
- \`answer\`: Text
- \`stability_score\`: Float
- \`repetition_count\`: Integer
- \`next_review_due\`: Timestamp
`
  },
  {
    id: '07',
    filename: '07_API_SPECIFICATION.md',
    title: 'REST API Specifications',
    category: 'API Specification',
    readTimeMinutes: 8,
    content: `# REST API Specifications

## 1. Digital Twin Services
- **POST \`/api/ai/digital-twin/analyze\`**
  - **Body**: \`{ studyHours: number, mistakes: string[], currentFatigue: number }\`
  - **Response**: Updated \`DigitalTwinState\` JSON object.

## 2. Knowledge Graph Services
- **POST \`/api/ai/knowledge-graph/expand\`**
  - **Body**: \`{ topic: string, currentLevel: string }\`
  - **Response**: \`{ nodes: KnowledgeNode[] }\`

## 3. Memory Prediction Engine
- **POST \`/api/ai/memory/predict\`**
  - **Body**: \`{ flashcards: Flashcard[] }\`
  - **Response**: \`{ retentionCurve: Array<{day: number, retention: number}>, priorityQueue: Flashcard[] }\`

## 4. Career & Resume Intelligence
- **POST \`/api/ai/career/analyze-resume\`**
  - **Body**: \`{ resumeText: string, targetRole: string }\`
  - **Response**: \`ResumeAnalysisResult\` JSON object.

## 5. AI Interview Coach
- **POST \`/api/ai/interview/generate-question\`**
  - **Body**: \`{ role: string, topic: string, difficulty: string }\`
  - **Response**: \`InterviewQuestion\` object.
- **POST \`/api/ai/interview/evaluate\`**
  - **Body**: \`{ questionText: string, userAnswer: string, role: string }\`
  - **Response**: \`InterviewEvaluation\` object.

## 6. Code & Project Analysis Engine
- **POST \`/api/ai/code/analyze\`**
  - **Body**: \`{ codeSnippet: string, language: string }\`
  - **Response**: \`CodeAnalysisResult\` object.
`
  },
  {
    id: '08',
    filename: '08_AI_ARCHITECTURE.md',
    title: 'AI Architecture & Prompt Engineering',
    category: 'AI Pipeline',
    readTimeMinutes: 9,
    content: `# AI Architecture & Gemini Integration

## Gemini 3.6 Flash Integration Pattern
NeuroSphere OS utilizes Google's official \`@google/genai\` TypeScript SDK strictly on the backend.

\`\`\`typescript
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build'
    }
  }
});
\`\`\`

## System Instructions & JSON Schemas
To guarantee reliable parsing and eliminate format failures, every AI route uses \`responseMimeType: "application/json"\` with explicit \`responseSchema\` definitions.
`
  },
  {
    id: '09',
    filename: '09_FRONTEND_DESIGN_SYSTEM.md',
    title: 'Frontend Design System & Cyber Aesthetics',
    category: 'Frontend & UI',
    readTimeMinutes: 6,
    content: `# Frontend Design System & Cyber Aesthetics

## Color Palette
- **Background**: Cyber Dark Slate (\`#090d16\` / \`bg-slate-950\`)
- **Card Glass Canvas**: \`bg-slate-900/60 backdrop-blur-xl border border-slate-800/80\`
- **Primary Cyber Accent**: Neon Cyan (\`text-cyan-400\`, \`bg-cyan-500\`)
- **Secondary Accent**: Quantum Purple (\`text-purple-400\`, \`bg-purple-500\`)
- **Success Accent**: Emerald Glow (\`text-emerald-400\`, \`bg-emerald-500\`)
- **Warning/Alert Accent**: Amber Ember (\`text-amber-400\`, \`bg-amber-500\`)

## Typography Rules
- Display Headings: High-contrast bold tracking-tight (\`font-bold tracking-tight text-slate-100\`)
- Code & Tech Badges: Monospace clean typography (\`font-mono text-xs\`)
`
  },
  {
    id: '10',
    filename: '10_BACKEND_ARCHITECTURE.md',
    title: 'Backend Middleware & Resilience Architecture',
    category: 'Backend',
    readTimeMinutes: 5,
    content: `# Backend Middleware & Resilience Architecture

## Middleware Sequence
1. **JSON Parsing & Body Size Limits**: Handles up to 10MB payloads.
2. **Error Handling Middleware**: Catch-all boundary that safely formats error responses without leaking stack traces in production.
3. **Vite Development Asset Pipeline**: Mounted dynamically when \`process.env.NODE_ENV !== "production"\`.
4. **Static Express Server**: Fallback index.html router for SPA behavior in production mode.
`
  },
  {
    id: '11',
    filename: '11_SECURITY_ARCHITECTURE.md',
    title: 'Security Architecture & Hardening',
    category: 'Security',
    readTimeMinutes: 7,
    content: `# Security Architecture & Hardening

## Defense Matrix
1. **Zero Client Secret Exposure**: \`GEMINI_API_KEY\` is read purely in \`server.ts\`.
2. **Input Sanitization**: User prompt payloads are truncated and validated to prevent prompt injection attacks.
3. **HTTP Header Guard**: Sets frame options, cross-origin resource policy, and disables powered-by headers.
`
  },
  {
    id: '12',
    filename: '12_DEVOPS_AND_DEPLOYMENT.md',
    title: 'DevOps & Cloud Run Containerization',
    category: 'DevOps',
    readTimeMinutes: 5,
    content: `# DevOps & Deployment Strategy

## Single Port Enforcement
The Cloud Run deployment infrastructure routes all traffic through port **3000**.
Express server binds to host \`0.0.0.0\` on port \`3000\`.

## Production Build Workflow
\`npm run build\` compiles the React SPA into \`dist/\` and bundles \`server.ts\` into \`dist/server.cjs\` using Esbuild.
`
  },
  {
    id: '13',
    filename: '13_TESTING_STRATEGY.md',
    title: 'Testing Strategy & Quality Assurance',
    category: 'Testing',
    readTimeMinutes: 6,
    content: `# Testing Strategy & Quality Assurance

## Automated Type-Checking & Verification
- **Linter**: \`npm run lint\` (\`tsc --noEmit\`) ensures zero TypeScript type errors across frontend and backend.
- **Build Verification**: \`compile_applet\` builds the entire production artifact.
- **Runtime Sanity Checks**: Health check endpoint (\`/api/system/health\`) monitors API availability and memory usage.
`
  },
  {
    id: '14',
    filename: '14_CODING_STANDARDS.md',
    title: 'Coding Standards & Architectural Mandates',
    category: 'Standards',
    readTimeMinutes: 4,
    content: `# Coding Standards & Guidelines

## TypeScript Mandates
- **No \`any\` Types**: Strict typing across interfaces.
- **Imports at Top**: All imports declared at module root.
- **Component Modularity**: Single-file components capped under 300 lines; complex components decomposed cleanly.
`
  },
  {
    id: '15',
    filename: '15_PERFORMANCE_GUIDELINES.md',
    title: 'Performance Guidelines & Optimization',
    category: 'Performance',
    readTimeMinutes: 5,
    content: `# Performance Guidelines & Metrics

## SLA Targets
- **UI Responsiveness**: Keypress to state updates under 16ms (60 FPS).
- **AI Route Generation**: Fallback cache or streaming responses within 1.5 seconds.
- **Bundle Memory Overhead**: Minimizing initial JS bundle footprints via efficient asset loading.
`
  },
  {
    id: '16',
    filename: '16_ACCESSIBILITY_GUIDELINES.md',
    title: 'Accessibility & Usability Guidelines',
    category: 'Accessibility',
    readTimeMinutes: 4,
    content: `# Accessibility Guidelines (WCAG 2.1 AA)

- **Contrast Ratios**: Minimum 4.5:1 text contrast ratio across dark mode glass components.
- **Focus Indicators**: Visible focus rings (\`focus:ring-2 focus:ring-cyan-500\`) on all interactive controls.
- **Keyboard Shortcuts**: Global \`Cmd+K\` / \`Ctrl+K\` modal launcher for power users.
`
  },
  {
    id: '17',
    filename: '17_PRODUCT_ROADMAP.md',
    title: 'Product Roadmap & Phase Execution',
    category: 'Roadmap',
    readTimeMinutes: 6,
    content: `# NeuroSphere OS: Product Roadmap

- **Phase 1**: Architecture & Core OS Shell (Completed)
- **Phase 2**: Digital Learning Twin Cognitive Engine (Completed)
- **Phase 3**: Knowledge Graph Canvas & AI Node Generator (Completed)
- **Phase 4**: Memory Prediction Engine & Ebbinghaus Simulator (Completed)
- **Phase 5**: Career & Resume ATS Intelligence Studio (Completed)
- **Phase 6**: AI Technical Interview Coach (Completed)
- **Phase 7**: Code Analysis & Refactoring Engine (Completed)
- **Phase 8**: Semester & GPA Stress Predictor (Completed)
- **Phase 9**: Interactive Blueprint Explorer & Spec Documentation (Completed)
- **Phase 10**: AI OS Cyber Terminal & Command Line Interface (Completed)
`
  },
  {
    id: '18',
    filename: '18_IMPLEMENTATION_TASKS.md',
    title: 'Implementation Task Breakdown',
    category: 'Tasks',
    readTimeMinutes: 5,
    content: `# Implementation Task Matrix

| Task ID | Component Domain | Status | Validation |
|---|---|---|---|
| T-01 | Express Backend Engine | Verified | Node 3000 Server |
| T-02 | Gemini AI SDK Integration | Verified | Server-side @google/genai |
| T-03 | Digital Twin Dashboard | Verified | Real-time state gauge |
| T-04 | Knowledge Graph Canvas | Verified | Interactive Node Map |
| T-05 | Ebbinghaus Memory Engine | Verified | SRS Flashcard Studio |
| T-06 | Career ATS Resume Analyzer | Verified | Skill Gap Matrix |
| T-07 | AI Technical Interviewer | Verified | Interactive Gemini Coach |
| T-08 | Code & Refactor Engine | Verified | Complexity Analyzer |
| T-09 | Semester GPA Predictor | Verified | Grade Forecast Tool |
| T-10 | Blueprint Spec Library | Verified | 20 Spec Reader |
| T-11 | AI OS Terminal | Verified | Interactive Shell |
`
  },
  {
    id: '19',
    filename: '19_GOOGLE_AI_STUDIO_PROMPTS.md',
    title: 'Google AI Studio Prompt Library',
    category: 'Prompts',
    readTimeMinutes: 7,
    content: `# Google AI Studio Prompt Library

## Prompt 01: Knowledge Graph Generator
\`\`\`text
Analyze the academic topic "{TOPIC}" and generate a structured JSON knowledge graph.
Return 6-8 connected nodes specifying title, category, mastery level (0-100), prerequisites, and retention days left.
\`\`\`

## Prompt 02: Code Complexity & Refactor Engine
\`\`\`text
Analyze the provided code for time complexity, space complexity, security flaws, and code quality.
Provide refactored idiomatic code with clean formatting.
\`\`\`

## Prompt 03: Technical Interview Evaluator
\`\`\`text
Evaluate the user's interview answer for the role "{ROLE}" and question "{QUESTION}".
Provide technical accuracy rating (0-100), clarity score, missing key concepts, and actionable feedback.
\`\`\`
`
  },
  {
    id: '20',
    filename: '20_FINAL_DEPLOYMENT_GUIDE.md',
    title: 'Final Production Deployment Guide',
    category: 'Deployment',
    readTimeMinutes: 6,
    content: `# Final Production Deployment Guide

## Step-by-step Execution Checklist
1. **Environment Variables**:
   Ensure \`GEMINI_API_KEY\` is configured in Secrets panel.
2. **Build Test**:
   Execute \`npm run build\` to confirm bundle generation (\`dist/index.html\` + \`dist/server.cjs\`).
3. **Container Launch**:
   Execute \`npm start\` (\`node dist/server.cjs\`) to launch production server on host \`0.0.0.0:3000\`.
4. **Health Check Verification**:
   Verify response from \`GET /api/system/health\`.
`
  }
];
