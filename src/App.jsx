import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import TopicSelector from './components/TopicSelector';
import RoadmapView from './components/RoadmapView';
import QuizComponent from './components/QuizComponent';
import DashboardOverview from './components/DashboardOverview';
import CustomPathGenerator from './components/CustomPathGenerator';
import LoginScreen from './components/LoginScreen';
import { getRoadmapForTopic } from './data/roadmaps';
import { TOPICS } from './data/topics';
import * as Icons from 'lucide-react';

export default function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [screen, setScreen] = useState('topic-select'); // 'topic-select', 'dashboard', 'roadmap', 'quiz', 'generator'
  const [selectedTopic, setSelectedTopic] = useState(null);
  
  // Custom topics registry
  const [topicsList, setTopicsList] = useState(TOPICS);

  // Layout states
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Active quiz metadata
  const [activeQuizStage, setActiveQuizStage] = useState(null);

  // Global user progress state
  const [userXp, setUserXp] = useState(0);
  const [stageStatuses, setStageStatuses] = useState({});
  const [completedSubtopics, setCompletedSubtopics] = useState({});

  // Check on load if user is logged in
  useEffect(() => {
    try {
      const activeSession = localStorage.getItem('learnloop_current_user');
      if (activeSession) {
        const storedRegistry = localStorage.getItem('learnloop_users');
        if (storedRegistry) {
          const registry = JSON.parse(storedRegistry);
          const userData = registry[activeSession];
          if (userData) {
            setCurrentUser(activeSession);
            setUserXp(userData.userXp || 0);
            setSelectedTopic(userData.selectedTopic || null);
            setStageStatuses(userData.stageStatuses || {});
            setCompletedSubtopics(userData.completedSubtopics || {});
            setScreen(userData.selectedTopic ? 'dashboard' : 'topic-select');
          }
        }
      }
    } catch (e) {
      console.error("Failed to restore session", e);
    }
  }, []);

  // Sync state changes helper
  const syncUserState = (xp, topic, stages, subtopics) => {
    if (!currentUser) return;

    try {
      const stored = localStorage.getItem('learnloop_users');
      let registry = {};
      if (stored) registry = JSON.parse(stored);

      if (registry[currentUser]) {
        registry[currentUser] = {
          ...registry[currentUser],
          userXp: xp,
          selectedTopic: topic,
          stageStatuses: stages,
          completedSubtopics: subtopics
        };
        localStorage.setItem('learnloop_users', JSON.stringify(registry));
      }
    } catch (e) {
      console.error("Failed to sync user data to localStorage", e);
    }
  };

  // Auth logins success callback
  const handleLoginSuccess = (username, userData) => {
    setCurrentUser(username);
    localStorage.setItem('learnloop_current_user', username);
    
    // Set user states
    setUserXp(userData.userXp || 0);
    setSelectedTopic(userData.selectedTopic || null);
    setStageStatuses(userData.stageStatuses || {});
    setCompletedSubtopics(userData.completedSubtopics || {});
    
    // Route page
    setScreen(userData.selectedTopic ? 'dashboard' : 'topic-select');
  };

  // Auth logouts
  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('learnloop_current_user');
    
    // Reset state values
    setSelectedTopic(null);
    setUserXp(0);
    setStageStatuses({});
    setCompletedSubtopics({});
    setScreen('topic-select');
  };

  // Triggered when a topic is selected
  const handleSelectTopic = (topic) => {
    setSelectedTopic(topic);
    setScreen('dashboard');
    
    // Initialize stage statuses
    const roadmap = getRoadmapForTopic(topic.id, topic.title);
    const initialStatuses = { ...stageStatuses };
    
    roadmap.stages.forEach((stage, idx) => {
      if (!initialStatuses[stage.id]) {
        initialStatuses[stage.id] = idx === 0 ? 'in-progress' : 'locked';
      }
    });

    setStageStatuses(initialStatuses);
    syncUserState(userXp, topic, initialStatuses, completedSubtopics);
  };

  // Add dynamically synthesized topic
  const handleGenerateCustomTopic = (newTopic, generatedRoadmap, generatedQuizzes) => {
    // Save to users registry in localStorage
    try {
      const stored = localStorage.getItem('learnloop_users');
      let registry = {};
      if (stored) registry = JSON.parse(stored);

      if (registry[currentUser]) {
        const userObj = registry[currentUser];
        userObj.customRoadmaps = userObj.customRoadmaps || {};
        userObj.customQuizzes = userObj.customQuizzes || {};

        userObj.customRoadmaps[newTopic.id] = generatedRoadmap;
        
        if (generatedQuizzes) {
          Object.entries(generatedQuizzes).forEach(([stageId, questions]) => {
            userObj.customQuizzes[stageId] = questions;
          });
        }

        registry[currentUser] = userObj;
        localStorage.setItem('learnloop_users', JSON.stringify(registry));
      }
    } catch (e) {
      console.error("Failed to save custom generated curriculum", e);
    }

    setTopicsList(prev => [newTopic, ...prev]);
    setSelectedTopic(newTopic);
    setScreen('dashboard');

    const initialStatuses = { ...stageStatuses };
    generatedRoadmap.stages.forEach((stage, idx) => {
      initialStatuses[stage.id] = idx === 0 ? 'in-progress' : 'locked';
    });

    const newXp = userXp + 250; // reward 250 XP
    setUserXp(newXp);
    setStageStatuses(initialStatuses);
    syncUserState(newXp, newTopic, initialStatuses, completedSubtopics);
  };


  // Start quiz for a specific stage
  const handleStartQuiz = (stageId, stageTitle) => {
    setActiveQuizStage({ id: stageId, title: stageTitle });
    setScreen('quiz');
  };

  // Toggle stage completion
  const handleToggleStageStatus = (stageId, newStatus) => {
    const updatedStatuses = { ...stageStatuses, [stageId]: newStatus };

    // Unlock next stage if marking completed
    if (newStatus === 'completed') {
      const roadmap = getRoadmapForTopic(selectedTopic.id, selectedTopic.title);
      const currentStageIdx = roadmap.stages.findIndex(s => s.id === stageId);
      
      if (currentStageIdx !== -1 && currentStageIdx + 1 < roadmap.stages.length) {
        const nextStage = roadmap.stages[currentStageIdx + 1];
        if (updatedStatuses[nextStage.id] === 'locked') {
          updatedStatuses[nextStage.id] = 'in-progress';
        }
      }
    }

    setStageStatuses(updatedStatuses);
    syncUserState(userXp, selectedTopic, updatedStatuses, completedSubtopics);
  };

  // Checking off a task (+100 XP)
  const handleToggleSubtopicCompleted = (subtopicKey) => {
    const isDoneNow = !completedSubtopics[subtopicKey];
    const newSubtopics = {
      ...completedSubtopics,
      [subtopicKey]: isDoneNow
    };
    
    setCompletedSubtopics(newSubtopics);
    
    const newXp = isDoneNow ? userXp + 100 : Math.max(0, userXp - 100);
    setUserXp(newXp);
    syncUserState(newXp, selectedTopic, stageStatuses, newSubtopics);
  };

  // Finish quiz, collect XP rewards
  const handleFinishQuiz = (passed, perfect, earnedXp) => {
    let updatedStatuses = { ...stageStatuses };
    
    if (passed && activeQuizStage) {
      // Auto-unlock logic
      const stageId = activeQuizStage.id;
      updatedStatuses[stageId] = 'completed';
      
      const roadmap = getRoadmapForTopic(selectedTopic.id, selectedTopic.title);
      const currentStageIdx = roadmap.stages.findIndex(s => s.id === stageId);
      
      if (currentStageIdx !== -1 && currentStageIdx + 1 < roadmap.stages.length) {
        const nextStage = roadmap.stages[currentStageIdx + 1];
        if (updatedStatuses[nextStage.id] === 'locked') {
          updatedStatuses[nextStage.id] = 'in-progress';
        }
      }
    }

    const newXp = userXp + (earnedXp || 0);
    
    setUserXp(newXp);
    setStageStatuses(updatedStatuses);
    setScreen('dashboard');
    setActiveQuizStage(null);
    syncUserState(newXp, selectedTopic, updatedStatuses, completedSubtopics);
  };

  // Render Authentication screen if no logged in user
  if (!currentUser) {
    return (
      <div className="min-h-screen bg-background text-foreground flex relative overflow-x-hidden">
        <LoginScreen onLoginSuccess={handleLoginSuccess} />
      </div>
    );
  }


  return (
    <div className="min-h-screen bg-background text-foreground flex relative overflow-x-hidden">
      {/* Collapsible Sidebar */}

      <Sidebar 
        currentScreen={screen}
        setScreen={setScreen}
        selectedTopic={selectedTopic}
        userXp={userXp}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        currentUser={currentUser}
        onLogout={handleLogout}
      />

      {/* Main Content Pane */}
      <div className="flex-1 min-w-0 flex flex-col min-h-screen relative z-10">
        
        {/* Mobile Header navigation bar */}
        <header className="sticky top-0 z-40 w-full border-b border-border bg-background/85 backdrop-blur-md px-6 py-4 flex items-center justify-between md:hidden">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setSidebarOpen(true)}
              className="text-muted-foreground hover:text-foreground p-1 rounded-lg border border-border bg-secondary/50 cursor-pointer"
            >
              <Icons.Menu className="w-5 h-5" />
            </button>
            <span className="font-serif text-lg font-bold tracking-wide">LearnLoop</span>
          </div>

          {selectedTopic && (
            <span className="text-xs font-bold text-primary truncate max-w-[120px] bg-primary/10 border border-primary/20 px-2 py-0.5 rounded-full">
              {selectedTopic.title}
            </span>
          )}
        </header>

        {/* Dynamic Screen Routing */}
        <main className="flex-1 flex flex-col relative">
          
          {screen === 'topic-select' && (
            <TopicSelector onSelectTopic={handleSelectTopic} />
          )}

          {screen === 'dashboard' && selectedTopic && (
            <DashboardOverview 
              topic={selectedTopic}
              stageStatuses={stageStatuses}
              completedSubtopics={completedSubtopics}
              userXp={userXp}
              setScreen={setScreen}
            />
          )}
          
          {screen === 'roadmap' && selectedTopic && (
            <RoadmapView 
              topic={selectedTopic}
              stageStatuses={stageStatuses}
              onStartQuiz={handleStartQuiz}
              onToggleStageStatus={handleToggleStageStatus}
              onToggleSubtopicCompleted={handleToggleSubtopicCompleted}
              completedSubtopics={completedSubtopics}
            />
          )}
          
          {screen === 'quiz' && activeQuizStage && (
            <QuizComponent 
              stageId={activeQuizStage.id}
              stageTitle={activeQuizStage.title}
              onFinishQuiz={handleFinishQuiz}
            />
          )}

          {screen === 'generator' && (
            <CustomPathGenerator onGenerateCustomTopic={handleGenerateCustomTopic} />
          )}

        </main>

        {/* Footer */}
        <footer className="w-full py-6 border-t border-border/40 text-center text-xs text-muted-foreground mt-auto">
          <p>© 2026 LearnLoop Companion. Built with React & Tailwind CSS.</p>
        </footer>

      </div>
    </div>
  );
}
