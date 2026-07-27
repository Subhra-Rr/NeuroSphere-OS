import React, { useState, useEffect } from 'react';
import { Header } from './components/common/Header';
import { Navigation } from './components/common/Navigation';
import { CommandPalette } from './components/common/CommandPalette';
import { CyberLoginScreen } from './components/auth/CyberLoginScreen';
import { OSEntranceGreeting } from './components/common/OSEntranceGreeting';
import { ProfileSettingsModal } from './components/profile/ProfileSettingsModal';
import { DigitalTwinView } from './components/digital-twin/DigitalTwinView';
import { AIAgentSuiteView } from './components/assistant/AIAgentSuiteView';
import { ProjectMarketplaceView } from './components/marketplace/ProjectMarketplaceView';
import { AIWhiteboardView } from './components/architecture-studio/AIWhiteboardView';
import { PersonalCloudDriveView } from './components/workspace-notes/PersonalCloudDriveView';
import { KnowledgeGraphView } from './components/knowledge-graph/KnowledgeGraphView';
import { MemoryEngineView } from './components/memory-engine/MemoryEngineView';
import { CareerResumeView } from './components/career-resume/CareerResumeView';
import { InterviewCoachView } from './components/interview-coach/InterviewCoachView';
import { CodeAnalysisView } from './components/code-analysis/CodeAnalysisView';
import { SemesterPredictorView } from './components/semester-predictor/SemesterPredictorView';
import { BlueprintExplorerView } from './components/blueprint-explorer/BlueprintExplorerView';
import { AITerminalView } from './components/terminal/AITerminalView';
import { StudyPlannerView } from './components/study-planner/StudyPlannerView';
import { WorkspaceNotesView } from './components/workspace-notes/WorkspaceNotesView';
import { PlacementRadarView } from './components/placement-radar/PlacementRadarView';
import { ProjectBuilderView } from './components/project-builder/ProjectBuilderView';
import { ResearchLabView } from './components/research-lab/ResearchLabView';
import { OpenSourcePortfolioView } from './components/open-source-portfolio/OpenSourcePortfolioView';
import { TeamCampusView } from './components/team-campus/TeamCampusView';
import { AdminAnalyticsView } from './components/admin-analytics/AdminAnalyticsView';
import { ArchitectureStudioView } from './components/architecture-studio/ArchitectureStudioView';
import { FocusEngineView } from './components/focus-engine/FocusEngineView';
import { PersonalAssistantDrawer } from './components/assistant/PersonalAssistantDrawer';
import { SecurityAuthModal } from './components/security-auth/SecurityAuthModal';
import { NotificationCenter, INITIAL_NOTIFICATIONS } from './components/common/NotificationCenter';
import { DigitalTwinState, KnowledgeNode, Flashcard, UserSession, AppNotification } from './types';
import { loadUserSession, clearUserSession, saveUserSession } from './utils/sessionStorage';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return Boolean(localStorage.getItem('neurosphere_session_v2') || localStorage.getItem('neurosphere_session'));
  });

  const [activeTab, setActiveTab] = useState<string>('twin');
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState<boolean>(false);
  const [isSecurityModalOpen, setIsSecurityModalOpen] = useState<boolean>(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState<boolean>(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState<boolean>(false);
  const [showGreeting, setShowGreeting] = useState<boolean>(true);
  const [isAssistantOpen, setIsAssistantOpen] = useState<boolean>(true);
  const [selectedBlueprintId, setSelectedBlueprintId] = useState<string>('01');

  // Notifications State
  const [notifications, setNotifications] = useState<AppNotification[]>(() => {
    const saved = localStorage.getItem('neurosphere_notifications');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {}
    }
    return INITIAL_NOTIFICATIONS;
  });

  useEffect(() => {
    localStorage.setItem('neurosphere_notifications', JSON.stringify(notifications));
  }, [notifications]);

  const handleMarkAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    );
  };

  const handleMarkAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  const handleDeleteNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const handleAddNotification = (
    notif: Omit<AppNotification, 'id' | 'timestamp' | 'isRead'>
  ) => {
    const newNotif: AppNotification = {
      ...notif,
      id: `notif-${Date.now()}`,
      timestamp: 'Just now',
      isRead: false,
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };


  // User Session & Encrypted Persistence State
  const [userSession, setUserSession] = useState<UserSession>(() => {
    return loadUserSession();
  });

  // Digital Learning Twin State
  const [twinState, setTwinState] = useState<DigitalTwinState>(() => ({
    studentName: userSession.name || 'S. D. Sabat',
    academicLevel: 'Senior Undergraduate / Masters Candidate',
    major: 'Computer Science & AI Systems Architecture',
    cognitiveFatigue: 32,
    learningVelocity: 14.2,
    retentionIndex: 88.5,
    knowledgeDepthScore: 742,
    overallMastery: 84,
    interviewReadiness: 78,
    codingProficiency: 82,
    weakConcepts: ['Graph Algorithms', 'Dynamic Programming', 'Memory Leak Profiling'],
    strongConcepts: ['System Design', 'React Virtual DOM', 'REST API Architecture'],
    lastActive: 'Just now',
    recommendedFocus: 'Review Dynamic Programming state transitions and practice 2 graph visualizers.',
  }));

  // Synchronize student name across Digital Twin and UI views whenever session changes
  useEffect(() => {
    if (userSession?.name) {
      setTwinState((prev) => ({
        ...prev,
        studentName: userSession.name,
      }));
    }
  }, [userSession?.name]);

  const handleLoginSuccess = (session: UserSession) => {
    setUserSession(session);
    setTwinState((prev) => ({
      ...prev,
      studentName: session.name,
    }));
    setIsAuthenticated(true);
    setShowGreeting(true);
  };

  const handleLogout = () => {
    clearUserSession();
    setIsAuthenticated(false);
  };

  // Initial Knowledge Nodes
  const [nodes, setNodes] = useState<KnowledgeNode[]>([
    {
      id: 'node-1',
      title: 'Distributed Systems & Raft Consensus',
      category: 'System Architecture',
      masteryLevel: 88,
      complexity: 'Intermediate',
      prerequisites: [],
      nextNodes: ['node-2'],
      summary: 'Leader election, log replication, safety invariants, and joint consensus membership changes.',
      estimatedHours: 6,
      retentionDaysLeft: 12,
    },
    {
      id: 'node-2',
      title: 'B-Tree & LSM-Tree Storage Kernels',
      category: 'Database Internals',
      masteryLevel: 75,
      complexity: 'Advanced',
      prerequisites: ['node-1'],
      nextNodes: ['node-3'],
      summary: 'Write-Ahead Logging (WAL), SSables, Memtable flushing, and compactions in LSM engines.',
      estimatedHours: 8,
      retentionDaysLeft: 5,
    },
    {
      id: 'node-3',
      title: 'Attention Matrix & Transformer Derivatives',
      category: 'AI & Neural Networks',
      masteryLevel: 92,
      complexity: 'Advanced',
      prerequisites: [],
      nextNodes: [],
      summary: 'Scaled dot-product attention equations, multi-head projection matrices, and KV-caching.',
      estimatedHours: 10,
      retentionDaysLeft: 14,
    },
  ]);

  // Initial Flashcards
  const [flashcards, setFlashcards] = useState<Flashcard[]>([
    {
      id: 'fc-101',
      conceptId: 'Distributed Systems',
      question: 'What is the primary difference between Raft and Paxos consensus algorithms?',
      answer: 'Raft breaks consensus into explicit sub-problems (Leader Election, Log Replication, Safety) with strong leader invariants, making it easier to reason about than Multi-Paxos.',
      difficulty: 'Medium',
      lastReviewed: 'Yesterday',
      nextReviewDate: 'Tomorrow',
      stabilityScore: 0.85,
      repetitionCount: 4,
    },
    {
      id: 'fc-102',
      conceptId: 'Database Internals',
      question: 'Why do LSM-Tree storage engines outperform B-Trees for write-heavy workloads?',
      answer: 'LSM-Trees transform random disk writes into sequential appends to an in-memory Memtable and disk WAL, deferring merge compactions.',
      difficulty: 'Hard',
      lastReviewed: '3 days ago',
      nextReviewDate: 'Today',
      stabilityScore: 0.62,
      repetitionCount: 2,
    },
  ]);

  const handleAddNodes = (newNodes: KnowledgeNode[]) => {
    setNodes((prev) => {
      const existingIds = new Set(prev.map((n) => n.id));
      const filteredNew = newNodes.filter((n) => !existingIds.has(n.id));
      return [...filteredNew, ...prev];
    });
  };

  const handleUpdateFlashcard = (cardId: string, difficulty: 'Easy' | 'Medium' | 'Hard') => {
    setFlashcards((prev) =>
      prev.map((c) =>
        c.id === cardId
          ? {
              ...c,
              difficulty,
              repetitionCount: c.repetitionCount + 1,
              lastReviewed: 'Just now',
            }
          : c
      )
    );
  };

  if (!isAuthenticated) {
    return <CyberLoginScreen onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Operating System Header */}
      <Header
        onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
        onOpenTerminal={() => setActiveTab('terminal')}
        onOpenSecurityModal={() => setIsSecurityModalOpen(true)}
        onOpenProfileModal={() => setIsProfileModalOpen(true)}
        onOpenNotifications={() => setIsNotificationsOpen(true)}
        unreadNotificationsCount={notifications.filter((n) => !n.isRead).length}
        onLogout={handleLogout}
        userName={userSession.name}
        userAvatarUrl={userSession.avatarUrl}
        activeRole={userSession.role}

        activeModule={
          activeTab === 'twin'
            ? 'Digital Learning Twin'
            : activeTab === 'planner'
            ? 'AI Study Planner & Revision'
            : activeTab === 'focus'
            ? 'Focus Engine & Binaural Synth'
            : activeTab === 'architecture'
            ? 'AI System Architect Studio'
            : activeTab === 'project'
            ? 'AI Project Builder & Architecture'
            : activeTab === 'graph'
            ? 'Knowledge Graph Engine'
            : activeTab === 'memory'
            ? 'Memory Engine & SRS'
            : activeTab === 'research'
            ? 'AI Research Lab & Vault'
            : activeTab === 'portfolio'
            ? 'GitHub Tracker & Portfolio'
            : activeTab === 'campus'
            ? 'Team & Campus Intelligence'
            : activeTab === 'workspace'
            ? 'Notes & RAG Search'
            : activeTab === 'placement'
            ? 'Placement & Skill Radar'
            : activeTab === 'career'
            ? 'Career & Resume Intelligence'
            : activeTab === 'interview'
            ? 'AI Interview Coach'
            : activeTab === 'code'
            ? 'Code Mentor & Refactor'
            : activeTab === 'semester'
            ? 'Semester Predictor'
            : activeTab === 'blueprint'
            ? 'Blueprint Specifications'
            : activeTab === 'admin'
            ? 'Administrator Portal'
            : 'AI OS Cyber Terminal'
        }
      />

      {/* Cyber Navigation Bar */}
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Main Content Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 md:p-8 space-y-6">
        {/* Professional Welcome Entrance Animation */}
        {showGreeting && (
          <OSEntranceGreeting
            userSession={userSession}
            userName={userSession?.name}
            userRole={userSession?.role}
            onClose={() => setShowGreeting(false)}
            onDismiss={() => setShowGreeting(false)}
          />
        )}

        {activeTab === 'twin' && (
          <DigitalTwinView
            twinState={twinState}
            onUpdateTwinState={setTwinState}
            onNavigateToTab={setActiveTab}
          />
        )}

        {activeTab === 'agents' && <AIAgentSuiteView userSession={userSession} />}

        {activeTab === 'marketplace' && <ProjectMarketplaceView userSession={userSession} />}

        {activeTab === 'whiteboard' && <AIWhiteboardView userSession={userSession} />}

        {activeTab === 'cloud_drive' && <PersonalCloudDriveView userSession={userSession} />}

        {activeTab === 'planner' && <StudyPlannerView />}

        {activeTab === 'focus' && (
          <FocusEngineView
            onSessionComplete={(mins) => {
              setTwinState((prev) => ({
                ...prev,
                cognitiveFatigue: Math.max(0, prev.cognitiveFatigue - 10),
                knowledgeDepthScore: prev.knowledgeDepthScore + 15,
              }));
            }}
          />
        )}

        {activeTab === 'architecture' && <ArchitectureStudioView />}

        {activeTab === 'project' && <ProjectBuilderView />}

        {activeTab === 'graph' && (
          <KnowledgeGraphView
            nodes={nodes}
            onAddNodes={handleAddNodes}
            onNavigateToTab={setActiveTab}
          />
        )}

        {activeTab === 'memory' && (
          <MemoryEngineView
            flashcards={flashcards}
            onUpdateFlashcard={handleUpdateFlashcard}
          />
        )}

        {activeTab === 'research' && <ResearchLabView />}

        {activeTab === 'portfolio' && <OpenSourcePortfolioView studentName={userSession.name} />}

        {activeTab === 'campus' && <TeamCampusView userName={userSession.name} />}

        {activeTab === 'workspace' && <WorkspaceNotesView />}

        {activeTab === 'placement' && <PlacementRadarView />}

        {activeTab === 'career' && <CareerResumeView />}

        {activeTab === 'interview' && <InterviewCoachView />}

        {activeTab === 'code' && <CodeAnalysisView />}

        {activeTab === 'semester' && <SemesterPredictorView />}

        {activeTab === 'blueprint' && (
          <BlueprintExplorerView selectedDocId={selectedBlueprintId} />
        )}

        {activeTab === 'terminal' && (
          <AITerminalView onNavigateToTab={setActiveTab} />
        )}

        {activeTab === 'admin' && <AdminAnalyticsView />}
      </main>

      {/* Floating Personal AI Assistant Drawer */}
      <PersonalAssistantDrawer
        isOpen={isAssistantOpen}
        onClose={() => setIsAssistantOpen(false)}
        userName={userSession.name}
      />

      {/* Command Palette Modal */}
      <CommandPalette

        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onSelectTab={setActiveTab}
        onOpenBlueprint={(docId) => {
          setSelectedBlueprintId(docId);
          setActiveTab('blueprint');
        }}
      />

      {/* Security Auth & Role Manager Modal */}
      <SecurityAuthModal
        isOpen={isSecurityModalOpen}
        onClose={() => setIsSecurityModalOpen(false)}
        currentSession={userSession}
        onUpdateSession={setUserSession}
      />

      {/* User Profile Settings Modal */}
      <ProfileSettingsModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        userSession={userSession}
        onUpdateSession={(updatedSession) => {
          saveUserSession(updatedSession);
          setUserSession(updatedSession);
        }}
      />

      {/* Central Notification Hub Drawer */}
      <NotificationCenter
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
        notifications={notifications}
        onMarkAsRead={handleMarkAsRead}
        onMarkAllAsRead={handleMarkAllAsRead}
        onDeleteNotification={handleDeleteNotification}
        onAddNotification={handleAddNotification}
        onNavigateToTab={setActiveTab}
      />


      {/* Footer OS Status Bar */}
      <footer className="border-t border-slate-800/80 bg-slate-950/80 backdrop-blur-md px-4 py-3 text-[11px] font-mono text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div>
            NEUROSPHERE OS &bull; Autonomous Academic Operating System &bull; Production Architecture
          </div>
          <div className="flex items-center gap-4">
            <span>Server: <strong className="text-emerald-400">0.0.0.0:3000</strong></span>
            <span>Gemini SDK: <strong className="text-cyan-400">@google/genai</strong></span>
          </div>
        </div>
      </footer>
    </div>
  );
}
