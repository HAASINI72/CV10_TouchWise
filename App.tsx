
import React from 'react';
import { Routes, Route } from 'react-router-dom';

import SplashScreen from './pages/SplashScreen';
import HomePage from './pages/HomePage';
import ContactsGuide from './pages/ContactsGuide';
import CameraGuide from './pages/CameraGuide';
import PaymentsGuide from './pages/PaymentsGuide';
import VideoCallGuide from './pages/VideoCallGuide';
import FunZonePage from './pages/FunZonePage';
import MemoryMatchGame from './pages/games/MemoryMatchGame';
import WordGuessGame from './pages/games/WordGuessGame';
import TriviaGame from './pages/games/TriviaGame';
import BlogPage from './pages/blog/BlogPage';
import BlogPostPage from './pages/blog/BlogPostPage';
import AuthPage from './pages/AuthPage';
import { ProtectedLayout } from './components/ProtectedLayout';

export default function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<SplashScreen />} />
        <Route path="/login" element={<AuthPage />} />
        
        <Route element={<ProtectedLayout />}>
          <Route path="/home" element={<HomePage />} />
          <Route path="/contacts" element={<ContactsGuide />} />
          <Route path="/camera" element={<CameraGuide />} />
          <Route path="/payments" element={<PaymentsGuide />} />
          <Route path="/videocall" element={<VideoCallGuide />} />
          <Route path="/fun-zone" element={<FunZonePage />} />
          <Route path="/fun-zone/memory-match" element={<MemoryMatchGame />} />
          <Route path="/fun-zone/word-guess" element={<WordGuessGame />} />
          <Route path="/fun-zone/trivia" element={<TriviaGame />} />
          <Route path="/fun-zone/blog" element={<BlogPage />} />
          <Route path="/fun-zone/blog/:slug" element={<BlogPostPage />} />
        </Route>
      </Routes>
    </div>
  );
}