import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '@insforge/react';
import Dashboard from './pages/Dashboard';
import ProjectPage from './pages/ProjectPage';
import IssuePage from './pages/IssuePage';
import AuthPage from './pages/AuthPage';
import './App.css';

export default function App() {
  const { isSignedIn, isLoaded } = useAuth();

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg font-semibold">Loading...</div>
      </div>
    );
  }

  return (
    <BrowserRouter>
      {!isSignedIn ? (
        <Routes>
          <Route path="*" element={<AuthPage />} />
        </Routes>
      ) : (
        <div className="min-h-screen bg-gray-50">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/projects/:projectId" element={<ProjectPage />} />
            <Route path="/issues/:issueId" element={<IssuePage />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
      )}
    </BrowserRouter>
  );
}
