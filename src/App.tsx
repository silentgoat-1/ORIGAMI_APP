import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { ProgressProvider } from './context/ProgressContext';
import { BottomNav } from './components/BottomNav';
import { Home } from './pages/Home';
import { Browse } from './pages/Browse';
import { PatternDetail } from './pages/PatternDetail';
import { FoldMode } from './pages/FoldMode';
import { Projects } from './pages/Projects';
import { Settings } from './pages/Settings';
import { Onboarding } from './pages/Onboarding';
import { AchievementProvider } from './context/AchievementContext';
import { PaperStashProvider } from './context/PaperStashContext';
import { PaperStash } from './pages/PaperStash';

class ErrorBoundary extends React.Component<any, any> {
  state = { hasError: false, error: null };
  static getDerivedStateFromError(error: Error) { return { hasError: true, error }; }
  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) { console.error(error, errorInfo); }
  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center min-h-screen w-full p-8 text-black bg-red-50 relative z-[999]">
          <h1 className="text-2xl font-bold text-red-600 mb-4">Something went wrong</h1>
          <pre className="text-xs bg-white p-4 rounded overflow-auto border border-red-200 text-left w-full max-w-md">
            {this.state.error?.message}
            {'\n'}
            {this.state.error?.stack}
          </pre>
        </div>
      );
    }
    return (this as any).props.children;
  }
}

function AppContent() {
  const location = useLocation();
  const navigate = useNavigate();
  const isFoldMode = location.pathname.includes('/fold');
  
  const [onboardingState, setOnboardingState] = useState(() => {
    try {
      const saved = localStorage.getItem('oristep:onboarding');
      if (saved) return JSON.parse(saved);
    } catch {}
    return { completed: false, level: 'Beginner', interests: [] };
  });

  const handleOnboardingComplete = (data: any, navigateTo?: string) => {
    try { localStorage.setItem('oristep:onboarding', JSON.stringify(data)); } catch {}
    setOnboardingState(data);
    if (navigateTo) {
       navigate(navigateTo);
    } else {
       navigate('/');
    }
  };

  return (
    <div className="min-h-screen max-w-md mx-auto bg-paper-light relative shadow-2xl overflow-hidden md:rounded-[2.5rem] md:h-[850px] md:my-10 md:min-h-0 border border-crease-light text-ink">
      {(import.meta as any).env?.DEV && (
        <div className="absolute top-0 right-0 z-[999] p-2">
           <button onClick={() => { localStorage.clear(); window.location.reload(); }} className="bg-red-500 text-white text-[10px] px-2 py-1 rounded shadow-sm opacity-50 hover:opacity-100 transition-opacity">DEV CLEAR</button>
        </div>
      )}
      {!onboardingState?.completed ? (
         <Onboarding onComplete={handleOnboardingComplete} />
      ) : (
        <>
          <div className="h-full overflow-y-auto scrollbar-hide">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/browse" element={<Browse />} />
              <Route path="/pattern/:id" element={<PatternDetail />} />
              <Route path="/fold/:id" element={<FoldMode />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/stash" element={<PaperStash />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </div>
          {!isFoldMode && <BottomNav />}
        </>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-ink-dark/5 flex items-center justify-center">
        <ProgressProvider>
          <AchievementProvider>
            <PaperStashProvider>
              <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
                <AppContent />
              </Router>
            </PaperStashProvider>
          </AchievementProvider>
        </ProgressProvider>
      </div>
    </ErrorBoundary>
  );
}
