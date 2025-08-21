import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play, Pause, RotateCcw, CheckCircle, XCircle, Clock,
  Users, Car, BookOpen, RotateCw, Target, Zap,
  Trophy, ArrowRight, Home, FileText, Calendar,
  History, Eye, ArrowUp, ArrowDown
} from 'lucide-react';

const PageReplacementSimulation = () => {
  const [currentAlgorithm, setCurrentAlgorithm] = useState('fifo');
  const [gameState, setGameState] = useState('setup');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [score, setScore] = useState(0);
  const [xp, setXp] = useState(0);
  const [badges, setBadges] = useState([]);

  // Page replacement state
  const [pageState, setPageState] = useState({
    frames: Array(3).fill(null), // 3 page frames
    referenceString: [1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5],
    currentIndex: 0,
    pageFaults: 0,
    pageHits: 0,
    replacementHistory: [],
    frameHistory: []
  });

  const algorithms = [
    {
      id: 'fifo',
      name: 'FIFO (First In First Out)',
      icon: Users,
      description: 'Bus Queue - oldest passenger leaves first',
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 'lru',
      name: 'LRU (Least Recently Used)',
      icon: History,
      description: 'Recently Used Seat - recently used stays, unused gets replaced',
      color: 'from-green-500 to-green-600'
    },
    {
      id: 'optimal',
      name: 'Optimal Algorithm',
      icon: Eye,
      description: 'Time Travel Prediction - algorithm knows future access',
      color: 'from-purple-500 to-purple-600'
    },
    {
      id: 'clock',
      name: 'Clock Algorithm',
      icon: RotateCw,
      description: 'Spinning wheel - pages with use-bit = 0 get replaced',
      color: 'from-orange-500 to-orange-600'
    }
  ];

  useEffect(() => {
    if (isPlaying && gameState === 'playing') {
      const timer = setTimeout(() => {
        executeNextStep();
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [isPlaying, currentStep, gameState]);

  const executeNextStep = () => {
    setPageState(prev => {
      const newState = { ...prev };
      
      if (newState.currentIndex < newState.referenceString.length) {
        const currentPage = newState.referenceString[newState.currentIndex];
        
        // Check if page is already in frames
        const pageIndex = newState.frames.indexOf(currentPage);
        
        if (pageIndex === -1) {
          // Page fault - page not in frames
          newState.pageFaults++;
          
          // Find empty frame first
          const emptyFrameIndex = newState.frames.indexOf(null);
          
          if (emptyFrameIndex !== -1) {
            // Fill empty frame
            newState.frames[emptyFrameIndex] = currentPage;
            newState.replacementHistory.push({
              step: newState.currentIndex + 1,
              page: currentPage,
              action: 'loaded',
              frame: emptyFrameIndex,
              type: 'page fault'
            });
          } else {
            // Need to replace a page
            const replacedPage = executePageReplacement(newState, currentPage);
            newState.replacementHistory.push({
              step: newState.currentIndex + 1,
              page: currentPage,
              action: 'replaced',
              replacedPage: replacedPage,
              type: 'page fault'
            });
          }
        } else {
          // Page hit
          newState.pageHits++;
          
          if (currentAlgorithm === 'lru') {
            // Update access time for LRU
            updateLRUAccess(newState, currentPage);
          } else if (currentAlgorithm === 'clock') {
            // Set reference bit for clock algorithm
            setClockReferenceBit(newState, currentPage);
          }
          
          newState.replacementHistory.push({
            step: newState.currentIndex + 1,
            page: currentPage,
            action: 'hit',
              type: 'page hit'
          });
        }
        
        // Save frame state
        newState.frameHistory.push([...newState.frames]);
        newState.currentIndex++;
      }
      
      return newState;
    });
    
    setCurrentStep(prev => prev + 1);
  };

  const executePageReplacement = (state, newPage) => {
    let replacedPage = null;
    
    switch (currentAlgorithm) {
      case 'fifo':
        replacedPage = executeFIFO(state, newPage);
        break;
      case 'lru':
        replacedPage = executeLRU(state, newPage);
        break;
      case 'optimal':
        replacedPage = executeOptimal(state, newPage);
        break;
      case 'clock':
        replacedPage = executeClock(state, newPage);
        break;
      default:
        break;
    }
    
    return replacedPage;
  };

  const executeFIFO = (state, newPage) => {
    // Replace the page that was loaded first (oldest)
    const replacedPage = state.frames[0];
    state.frames[0] = newPage;
    
    // Shift frames to maintain FIFO order
    for (let i = 0; i < state.frames.length - 1; i++) {
      state.frames[i] = state.frames[i + 1];
    }
    state.frames[state.frames.length - 1] = newPage;
    
    return replacedPage;
  };

  const executeLRU = (state, newPage) => {
    // Find least recently used page
    let lruIndex = 0;
    let oldestAccess = Date.now();
    
    for (let i = 0; i < state.frames.length; i++) {
      if (state.frames[i] !== null) {
        const accessTime = state.frames[i].accessTime || 0;
        if (accessTime < oldestAccess) {
          oldestAccess = accessTime;
          lruIndex = i;
        }
      }
    }
    
    const replacedPage = state.frames[lruIndex];
    state.frames[lruIndex] = { page: newPage, accessTime: Date.now() };
    
    return replacedPage;
  };

  const executeOptimal = (state, newPage) => {
    // Find page that won't be used for the longest time
    let optimalIndex = 0;
    let maxFutureDistance = -1;
    
    for (let i = 0; i < state.frames.length; i++) {
      if (state.frames[i] !== null) {
        const futureDistance = findNextUseDistance(state, state.frames[i]);
        if (futureDistance > maxFutureDistance) {
          maxFutureDistance = futureDistance;
          optimalIndex = i;
        }
      }
    }
    
    const replacedPage = state.frames[optimalIndex];
    state.frames[optimalIndex] = newPage;
    
    return replacedPage;
  };

  const executeClock = (state, newPage) => {
    // Find page with reference bit = 0
    let clockIndex = 0;
    let found = false;
    
    while (!found) {
      if (state.frames[clockIndex] && !state.frames[clockIndex].referenceBit) {
        found = true;
      } else {
        if (state.frames[clockIndex]) {
          state.frames[clockIndex].referenceBit = false; // Give second chance
        }
        clockIndex = (clockIndex + 1) % state.frames.length;
      }
    }
    
    const replacedPage = state.frames[clockIndex];
    state.frames[clockIndex] = { page: newPage, referenceBit: true };
    
    return replacedPage;
  };

  const findNextUseDistance = (state, page) => {
    for (let i = state.currentIndex + 1; i < state.referenceString.length; i++) {
      if (state.referenceString[i] === page) {
        return i - state.currentIndex;
      }
    }
    return state.referenceString.length; // Won't be used again
  };

  const updateLRUAccess = (state, page) => {
    for (let i = 0; i < state.frames.length; i++) {
      if (state.frames[i] && state.frames[i].page === page) {
        state.frames[i].accessTime = Date.now();
        break;
      }
    }
  };

  const setClockReferenceBit = (state, page) => {
    for (let i = 0; i < state.frames.length; i++) {
      if (state.frames[i] && state.frames[i].page === page) {
        state.frames[i].referenceBit = true;
        break;
      }
    }
  };

  const startGame = () => {
    setGameState('playing');
    setIsPlaying(true);
    setCurrentStep(0);
    setScore(0);
    
    // Reset page state
    setPageState({
      frames: Array(3).fill(null),
      referenceString: [1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5],
      currentIndex: 0,
      pageFaults: 0,
      pageHits: 0,
      replacementHistory: [],
      frameHistory: []
    });
  };



  const togglePause = () => {
    if (isPlaying) {
      setIsPlaying(false);
    } else {
      setIsPlaying(true);
    }
  };

  const resetGame = () => {
    setGameState('setup');
    setIsPlaying(false);
    setCurrentStep(0);
    setScore(0);
  };

  const endGame = () => {
    setIsPlaying(false);
    setGameState('result');
    
    // Calculate score based on algorithm performance
    const finalScore = Math.min(currentStep * 10, 100);
    setScore(finalScore);
    setXp(prev => prev + finalScore);
    
    // Award badges
    if (finalScore >= 80) {
      const badgeName = `${currentAlgorithm.charAt(0).toUpperCase() + currentAlgorithm.slice(1)} Master`;
      if (!badges.includes(badgeName)) {
        setBadges(prev => [...prev, badgeName]);
      }
    }
  };

  const renderSetupScreen = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-6"
    >
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          🎮 Page Replacement Algorithm Games
        </h2>
        <p className="text-lg text-gray-600 mb-8">
          Learn about page replacement strategies through interactive simulations
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {algorithms.map((algorithm) => (
          <motion.div
            key={algorithm.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setCurrentAlgorithm(algorithm.id)}
            className={`bg-gradient-to-r ${algorithm.color} p-6 rounded-xl cursor-pointer transition-all duration-200 ${
              currentAlgorithm === algorithm.id ? 'ring-4 ring-white ring-opacity-50' : ''
            }`}
          >
            <div className="text-white text-center">
              <algorithm.icon className="w-12 h-12 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">{algorithm.name}</h3>
              <p className="text-sm opacity-90">{algorithm.description}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="text-center mt-8">
        <button
          onClick={startGame}
          className="bg-gradient-to-r from-green-500 to-blue-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:from-green-600 hover:to-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl"
        >
          <Play className="w-6 h-6 inline mr-2" />
          Start Simulation
        </button>
      </div>
    </motion.div>
  );

  const renderGameScreen = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-6"
    >
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">
          {algorithms.find(a => a.id === currentAlgorithm)?.name} Simulation
        </h2>
        <div className="flex space-x-4">
          <button
            onClick={togglePause}
            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
          >
            {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
          </button>
          <button
            onClick={resetGame}
            className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
          <button
            onClick={endGame}
            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
          >
            End Game
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-gray-50 p-6 rounded-lg">
          <h3 className="text-lg font-semibold mb-4">Simulation Status</h3>
          <div className="space-y-2">
            <p><strong>Step:</strong> {currentStep}</p>
            <p><strong>Algorithm:</strong> {algorithms.find(a => a.id === currentAlgorithm)?.name}</p>
            <p><strong>Status:</strong> {isPlaying ? 'Running' : 'Paused'}</p>
            <p><strong>Page Faults:</strong> {pageState.pageFaults}</p>
            <p><strong>Page Hits:</strong> {pageState.pageHits}</p>
            <p><strong>Current Page:</strong> {pageState.currentIndex < pageState.referenceString.length ? pageState.referenceString[pageState.currentIndex] : 'Complete'}</p>
          </div>
        </div>

        <div className="bg-gray-50 p-6 rounded-lg">
          <h3 className="text-lg font-semibold mb-4">Page Frames Visualization</h3>
          
          {/* Page frames */}
          <div className="mb-4">
            <h4 className="font-medium mb-2">Page Frames</h4>
            <div className="grid grid-cols-3 gap-4">
              {pageState.frames.map((frame, index) => (
                <div
                  key={index}
                  className={`h-16 border-2 rounded-lg flex items-center justify-center font-bold text-lg ${
                    frame === null
                      ? 'border-gray-300 bg-gray-100 text-gray-400'
                      : 'border-blue-400 bg-blue-100 text-blue-800'
                  }`}
                >
                  {frame === null ? 'Empty' : 
                   typeof frame === 'object' ? frame.page || frame.page : frame}
                </div>
              ))}
            </div>
          </div>
          
          {/* Reference string */}
          <div className="mb-4">
            <h4 className="font-medium mb-2">Reference String</h4>
            <div className="flex flex-wrap gap-1">
              {pageState.referenceString.map((page, index) => (
                <div
                  key={index}
                  className={`w-8 h-8 rounded flex items-center justify-center text-sm font-medium ${
                    index === pageState.currentIndex
                      ? 'bg-red-500 text-white'
                      : index < pageState.currentIndex
                      ? 'bg-green-500 text-white'
                      : 'bg-gray-300 text-gray-600'
                  }`}
                >
                  {page}
                </div>
              ))}
            </div>
          </div>
          
          {/* Recent history */}
          <div className="space-y-2">
            <h4 className="font-medium">Recent Actions</h4>
            <div className="max-h-32 overflow-y-auto space-y-1">
              {pageState.replacementHistory.slice(-5).reverse().map((action, index) => (
                <div key={index} className={`text-xs p-2 rounded ${
                  action.type === 'page fault' ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'
                }`}>
                  Step {action.step}: {action.action} page {action.page}
                  {action.replacedPage && ` (replaced ${action.replacedPage})`}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );

  const renderResultScreen = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="text-center space-y-6"
    >
      <div className="text-6xl mb-4">
        {score >= 80 ? '🎉' : score >= 60 ? '👍' : '😔'}
      </div>
      
      <h2 className="text-3xl font-bold text-gray-800">
        Simulation Complete!
      </h2>
      
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-xl">
        <h3 className="text-xl font-semibold mb-4">Results</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-600">{score}</p>
            <p className="text-sm text-gray-600">Score</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-green-600">{currentStep}</p>
            <p className="text-sm text-gray-600">Steps</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-purple-600">{xp}</p>
            <p className="text-sm text-gray-600">Total XP</p>
          </div>
        </div>
      </div>
      
      <div className="bg-green-50 p-6 rounded-xl">
        <h3 className="text-xl font-semibold mb-4">Algorithm Performance</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-green-600">{pageState.pageFaults}</p>
            <p className="text-sm text-gray-600">Page Faults</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-600">{pageState.pageHits}</p>
            <p className="text-sm text-gray-600">Page Hits</p>
          </div>
        </div>
        <div className="mt-4 text-center">
          <p className="text-lg font-semibold">
            Hit Ratio: {pageState.pageHits + pageState.pageFaults > 0 ? 
              ((pageState.pageHits / (pageState.pageHits + pageState.pageFaults)) * 100).toFixed(1) : 0}%
          </p>
        </div>
      </div>
      
      {badges.length > 0 && (
        <div className="bg-yellow-50 p-6 rounded-xl">
          <h3 className="text-xl font-semibold mb-4">🏆 Badges Earned</h3>
          <div className="flex flex-wrap justify-center gap-2">
            {badges.map((badge, index) => (
              <span key={index} className="bg-yellow-200 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium">
                {badge}
              </span>
            ))}
          </div>
        </div>
      )}
      
      <div className="flex justify-center space-x-4">
        <button
          onClick={resetGame}
          className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors"
        >
          <RotateCcw className="w-5 h-5 inline mr-2" />
          Play Again
        </button>
        <button
          onClick={() => window.location.href = '/algorithms'}
          className="bg-gray-500 text-white px-6 py-3 rounded-lg hover:bg-gray-600 transition-colors"
        >
          <Home className="w-5 h-5 inline mr-2" />
          Back to Algorithms
        </button>
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            🎮 Page Replacement Algorithm Games
          </h1>
          <p className="text-xl text-gray-600">
            Experience different page replacement strategies through interactive simulations
          </p>
        </motion.div>
        
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <AnimatePresence mode="wait">
            {gameState === 'setup' && renderSetupScreen()}
            {gameState === 'playing' && renderGameScreen()}
            {gameState === 'result' && renderResultScreen()}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default PageReplacementSimulation;
