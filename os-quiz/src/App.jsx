import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import LearnMode from './pages/LearnMode'
import QuizMode from './pages/QuizMode'
import EnhancedQuizMode from './pages/EnhancedQuizMode'
import ChallengeMode from './pages/ChallengeMode'
import Leaderboard from './pages/Leaderboard'
import OSAlgorithms from './pages/OSAlgorithms'
import BankersAlgorithmSimulation from './components/BankersAlgorithmSimulation'
import CPUSchedulingSimulation from './components/CPUSchedulingSimulation'
import MemoryManagementSimulation from './components/MemoryManagementSimulation'
import ProcessSynchronizationSimulation from './components/ProcessSynchronizationSimulation'
import DeadlockSimulation from './components/DeadlockSimulation'
import DiskSchedulingSimulation from './components/DiskSchedulingSimulation'
import FileSystemSimulation from './components/FileSystemSimulation'
import PageReplacementSimulation from './components/PageReplacementSimulation'
import { UserProvider } from './contexts/UserContext'

function App() {
  return (
    <UserProvider>
      <Router>
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
          <Navbar />
          <AnimatePresence mode="wait">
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
              <Route path="/algorithms" element={
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <OSAlgorithms />
                </motion.div>
              } />
              <Route path="/bankers-simulation" element={
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <BankersAlgorithmSimulation />
                </motion.div>
              } />
              <Route path="/cpu-scheduling" element={
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <CPUSchedulingSimulation />
                </motion.div>
              } />
              <Route path="/memory-management" element={
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <MemoryManagementSimulation />
                </motion.div>
              } />
              <Route path="/process-synchronization" element={
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <ProcessSynchronizationSimulation />
                </motion.div>
              } />
              <Route path="/deadlock-simulation" element={
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <DeadlockSimulation />
                </motion.div>
              } />
              <Route path="/disk-scheduling" element={
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <DiskSchedulingSimulation />
                </motion.div>
              } />
              <Route path="/file-system" element={
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <FileSystemSimulation />
                </motion.div>
              } />
              <Route path="/page-replacement" element={
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <PageReplacementSimulation />
                </motion.div>
              } />
            </Routes>
          </AnimatePresence>
        </div>
      </Router>
    </UserProvider>
  )
}

export default App


