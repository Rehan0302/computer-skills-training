import { useState, useEffect } from 'react';
import { Login } from './components/Login';
import { Hero } from './components/Hero';
import { ModuleGrid } from './components/ModuleGrid';
import { LessonView } from './components/LessonView';
import { ProgressDashboard } from './components/ProgressDashboard';

export type Module = {
  id: string;
  title: string;
  description: string;
  icon: string;
  lessons: Lesson[];
};

export type Lesson = {
  id: string;
  title: string;
  content: string;
  exercises: Exercise[];
  resources?: {
    videos?: {
      title: string;
      url: string;
      duration?: string;
    }[];
    apps?: {
      name: string;
      platform: string;
      description: string;
      url?: string;
    }[];
    websites?: {
      name: string;
      url: string;
      description: string;
    }[];
    practiceTools?: {
      name: string;
      url: string;
      description: string;
    }[];
  };
};

export type Exercise = {
  id: string;
  question: string;
  type: 'multiple-choice' | 'true-false' | 'interactive';
  options?: string[];
  correctAnswer: string | number;
};

export type UserProgress = {
  [moduleId: string]: {
    [lessonId: string]: {
      completed: boolean;
      score?: number;
    };
  };
};

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userEmail, setUserEmail] = useState('');
  const [currentView, setCurrentView] = useState<'home' | 'modules' | 'lesson' | 'progress'>('home');
  const [selectedModule, setSelectedModule] = useState<Module | null>(null);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [userProgress, setUserProgress] = useState<UserProgress>({});

  // Set document title
  useEffect(() => {
    document.title = 'TechBasics Pro - Empowering Digital Literacy';
  }, []);

  // Check authentication on mount
  useEffect(() => {
    const savedAuth = localStorage.getItem('techbasics_auth');
    const savedEmail = localStorage.getItem('techbasics_email');
    if (savedAuth === 'true' && savedEmail) {
      setIsAuthenticated(true);
      setUserEmail(savedEmail);
    }
  }, []);

  // Load progress from localStorage
  useEffect(() => {
    if (isAuthenticated) {
      const savedProgress = localStorage.getItem('computerSkillsProgress');
      if (savedProgress) {
        try {
          setUserProgress(JSON.parse(savedProgress));
        } catch {
          setUserProgress({});
        }
      }
    }
  }, [isAuthenticated]);

  // Save progress to localStorage
  useEffect(() => {
    if (isAuthenticated) {
      localStorage.setItem('computerSkillsProgress', JSON.stringify(userProgress));
    }
  }, [userProgress, isAuthenticated]);

  const handleLogin = (email: string) => {
    setIsAuthenticated(true);
    setUserEmail(email);
    localStorage.setItem('techbasics_auth', 'true');
    localStorage.setItem('techbasics_email', email);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserEmail('');
    setSelectedModule(null);
    setSelectedLesson(null);
    setUserProgress({});
    setCurrentView('home');
    localStorage.removeItem('techbasics_auth');
    localStorage.removeItem('techbasics_email');
  };

  // Show login page if not authenticated
  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  const handleModuleSelect = (module: Module) => {
    setSelectedModule(module);
    setCurrentView('lesson');
  };

  const handleLessonSelect = (lesson: Lesson) => {
    setSelectedLesson(lesson);
  };

  const handleLessonComplete = (moduleId: string, lessonId: string, score: number) => {
    setUserProgress((prev) => ({
      ...prev,
      [moduleId]: {
        ...prev[moduleId],
        [lessonId]: {
          completed: true,
          score,
        },
      },
    }));
  };

  const handleBackToModules = () => {
    setSelectedModule(null);
    setSelectedLesson(null);
    setCurrentView('modules');
  };

  const handleBackToHome = () => {
    setSelectedModule(null);
    setSelectedLesson(null);
    setCurrentView('home');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {currentView === 'home' && (
        <Hero 
          onGetStarted={() => setCurrentView('modules')}
          onViewProgress={() => setCurrentView('progress')}
          userEmail={userEmail}
          onLogout={handleLogout}
        />
      )}
      
      {currentView === 'modules' && (
        <ModuleGrid
          onModuleSelect={handleModuleSelect}
          userProgress={userProgress}
          onBack={handleBackToHome}
        />
      )}
      
      {currentView === 'lesson' && selectedModule && (
        <LessonView
          module={selectedModule}
          selectedLesson={selectedLesson}
          onLessonSelect={handleLessonSelect}
          onLessonComplete={handleLessonComplete}
          userProgress={userProgress[selectedModule.id] || {}}
          onBack={handleBackToModules}
        />
      )}

      {currentView === 'progress' && (
        <ProgressDashboard
          userProgress={userProgress}
          onBack={handleBackToHome}
        />
      )}
    </div>
  );
}

export default App;
