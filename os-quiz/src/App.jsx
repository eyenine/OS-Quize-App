import React, { Suspense, lazy } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
const Home = lazy(() => import('./pages/Home'))
const LearnMode = lazy(() => import('./pages/LearnMode'))
const QuizMode = lazy(() => import('./pages/QuizMode'))
const EnhancedQuizMode = lazy(() => import('./pages/EnhancedQuizMode'))
const ChallengeMode = lazy(() => import('./pages/ChallengeMode'))
const Leaderboard = lazy(() => import('./pages/Leaderboard'))
import { UserProvider } from './contexts/UserContext'

function App() {
  return (
    <UserProvider>
      <Router>
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
          <Navbar />
          <AnimatePresence mode="wait">
            <Suspense fallback={<div className="p-8 text-center text-gray-600">Loading...</div>}>
            <Routes>
              <Route path="/" element={
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <Home />
                </motion.div>
              } />
              <Route path="/learn" element={
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <LearnMode />
                </motion.div>
              } />
              <Route path="/quiz" element={
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <QuizMode />
                </motion.div>
              } />
              <Route path="/enhanced-quiz" element={
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <EnhancedQuizMode />
                </motion.div>
              } />
              <Route path="/challenge" element={
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChallengeMode />
                </motion.div>
              } />
              <Route path="/leaderboard" element={
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <Leaderboard />
                </motion.div>
              } />
            </Routes>
            </Suspense>
          </AnimatePresence>
        </div>
      </Router>
    </UserProvider>
  )
}

export default App


