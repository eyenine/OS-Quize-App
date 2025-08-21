import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play, Pause, RotateCcw, CheckCircle, XCircle, Clock,
  Users, Car, HardDrive, ArrowUp, ArrowDown, RotateCw,
  Trophy, Target, Zap, ArrowRight, Home, FileText,
  TrendingUp, TrendingDown, Minus
} from 'lucide-react';

const DiskSchedulingSimulation = () => {
  const [currentAlgorithm, setCurrentAlgorithm] = useState('fcfs');
  const [gameState, setGameState] = useState('setup');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [score, setScore] = useState(0);
  const [xp, setXp] = useState(0);
  const [badges, setBadges] = useState([]);

  // Disk scheduling state
  const [diskState, setDiskState] = useState({
    currentPosition: 50,
    requests: [98, 183, 37, 122, 14, 124, 65, 67],
    direction: 'up', // for SCAN/LOOK algorithms
    completed: [],
    currentRequest: null,
    totalSeekTime: 0,
    seekSequence: []
  });

  const algorithms = [
    {
      id: 'fcfs',
      name: 'FCFS (First Come First Serve)',
      icon: Users,
      description: 'People boarding bus in order they arrived',
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 'sstf',
      name: 'SSTF (Shortest Seek Time First)',
      icon: Target,
      description: 'Pizza delivery - deliver to nearest house first',
      color: 'from-green-500 to-green-600'
    },
    {
      id: 'scan',
      name: 'SCAN (Elevator Algorithm)',
      icon: ArrowUp,
      description: 'Elevator goes up → serves all floors → then goes down',
      color: 'from-purple-500 to-purple-600'
    },
    {
      id: 'look',
      name: 'LOOK Algorithm',
      icon: TrendingUp,
      description: 'Bus only travels one direction, turns back after last stop',
      color: 'from-orange-500 to-orange-600'
    },
    {
      id: 'c-scan',
      name: 'C-SCAN (Circular SCAN)',
      icon: RotateCw,
      description: 'Elevator goes up, then jumps to bottom and repeats',
      color: 'from-red-500 to-red-600'
    },
    {
      id: 'c-look',
      name: 'C-LOOK Algorithm',
      icon: RotateCw,
      description: 'Bus goes one direction, jumps to start and repeats',
      color: 'from-indigo-500 to-indigo-600'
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
    setDiskState(prev => {
      const newState = { ...prev };
      
      switch (currentAlgorithm) {
        case 'fcfs':
          executeFCFS(newState);
          break;
        case 'sstf':
          executeSSTF(newState);
          break;
        case 'scan':
          executeSCAN(newState);
          break;
        case 'look':
          executeLOOK(newState);
          break;
        case 'c-scan':
          executeCSCAN(newState);
          break;
        case 'c-look':
          executeCLOOK(newState);
          break;
        default:
          break;
      }
      
      return newState;
    });
    
    setCurrentStep(prev => prev + 1);
  };

  const executeFCFS = (state) => {
    if (state.requests.length > 0) {
      const nextRequest = state.requests[0];
      const seekTime = Math.abs(state.currentPosition - nextRequest);
      
      state.seekSequence.push(nextRequest);
      state.totalSeekTime += seekTime;
      state.currentPosition = nextRequest;
      state.requests.splice(0, 1);
      state.completed.push(nextRequest);
    }
  };

  const executeSSTF = (state) => {
    if (state.requests.length > 0) {
      // Find closest request
      let closestIndex = 0;
      let minDistance = Math.abs(state.currentPosition - state.requests[0]);
      
      for (let i = 1; i < state.requests.length; i++) {
        const distance = Math.abs(state.currentPosition - state.requests[i]);
        if (distance < minDistance) {
          minDistance = distance;
          closestIndex = i;
        }
      }
      
      const nextRequest = state.requests[closestIndex];
      state.seekSequence.push(nextRequest);
      state.totalSeekTime += minDistance;
      state.currentPosition = nextRequest;
      state.requests.splice(closestIndex, 1);
      state.completed.push(nextRequest);
    }
  };

  const executeSCAN = (state) => {
    if (state.requests.length > 0) {
      let nextRequest = null;
      let nextIndex = -1;
      
      if (state.direction === 'up') {
        // Find next request in upward direction
        for (let i = 0; i < state.requests.length; i++) {
          if (state.requests[i] >= state.currentPosition) {
            if (nextRequest === null || state.requests[i] < nextRequest) {
              nextRequest = state.requests[i];
              nextIndex = i;
            }
          }
        }
        
        if (nextRequest === null) {
          // No more requests above, change direction
          state.direction = 'down';
          nextRequest = Math.max(...state.requests);
          nextIndex = state.requests.indexOf(nextRequest);
        }
      } else {
        // Find next request in downward direction
        for (let i = 0; i < state.requests.length; i++) {
          if (state.requests[i] <= state.currentPosition) {
            if (nextRequest === null || state.requests[i] > nextRequest) {
              nextRequest = state.requests[i];
              nextIndex = i;
            }
          }
        }
        
        if (nextRequest === null) {
          // No more requests below, change direction
          state.direction = 'up';
          nextRequest = Math.min(...state.requests);
          nextIndex = state.requests.indexOf(nextRequest);
        }
      }
      
      if (nextRequest !== null) {
        const seekTime = Math.abs(state.currentPosition - nextRequest);
        state.seekSequence.push(nextRequest);
        state.totalSeekTime += seekTime;
        state.currentPosition = nextRequest;
        state.requests.splice(nextIndex, 1);
        state.completed.push(nextRequest);
      }
    }
  };

  const executeLOOK = (state) => {
    if (state.requests.length > 0) {
      let nextRequest = null;
      let nextIndex = -1;
      
      if (state.direction === 'up') {
        // Find next request in upward direction
        for (let i = 0; i < state.requests.length; i++) {
          if (state.requests[i] >= state.currentPosition) {
            if (nextRequest === null || state.requests[i] < nextRequest) {
              nextRequest = state.requests[i];
              nextIndex = i;
            }
          }
        }
        
        if (nextRequest === null) {
          // No more requests above, change direction
          state.direction = 'down';
          nextRequest = Math.max(...state.requests);
          nextIndex = state.requests.indexOf(nextRequest);
        }
      } else {
        // Find next request in downward direction
        for (let i = 0; i < state.requests.length; i++) {
          if (state.requests[i] <= state.currentPosition) {
            if (nextRequest === null || state.requests[i] > nextRequest) {
              nextRequest = state.requests[i];
              nextIndex = i;
            }
          }
        }
        
        if (nextRequest === null) {
          // No more requests below, change direction
          state.direction = 'up';
          nextRequest = Math.min(...state.requests);
          nextIndex = state.requests.indexOf(nextRequest);
        }
      }
      
      if (nextRequest !== null) {
        const seekTime = Math.abs(state.currentPosition - nextRequest);
        state.seekSequence.push(nextRequest);
        state.totalSeekTime += seekTime;
        state.currentPosition = nextRequest;
        state.requests.splice(nextIndex, 1);
        state.completed.push(nextRequest);
      }
    }
  };

  const executeCSCAN = (state) => {
    if (state.requests.length > 0) {
      let nextRequest = null;
      let nextIndex = -1;
      
      // Always go up
      for (let i = 0; i < state.requests.length; i++) {
        if (state.requests[i] >= state.currentPosition) {
          if (nextRequest === null || state.requests[i] < nextRequest) {
            nextRequest = state.requests[i];
            nextIndex = i;
          }
        }
      }
      
      if (nextRequest === null) {
        // No more requests above, jump to bottom
        nextRequest = Math.min(...state.requests);
        nextIndex = state.requests.indexOf(nextRequest);
        state.totalSeekTime += (199 - state.currentPosition) + (199 - 0); // Jump to bottom
      } else {
        const seekTime = Math.abs(state.currentPosition - nextRequest);
        state.totalSeekTime += seekTime;
      }
      
      state.seekSequence.push(nextRequest);
      state.currentPosition = nextRequest;
      state.requests.splice(nextIndex, 1);
      state.completed.push(nextRequest);
    }
  };

  const executeCLOOK = (state) => {
    if (state.requests.length > 0) {
      let nextRequest = null;
      let nextIndex = -1;
      
      // Always go up
      for (let i = 0; i < state.requests.length; i++) {
        if (state.requests[i] >= state.currentPosition) {
          if (nextRequest === null || state.requests[i] < nextRequest) {
            nextRequest = state.requests[i];
            nextIndex = i;
          }
        }
      }
      
      if (nextRequest === null) {
        // No more requests above, jump to start
        nextRequest = Math.min(...state.requests);
        nextIndex = state.requests.indexOf(nextRequest);
        state.totalSeekTime += (state.currentPosition - 0); // Jump to start
      } else {
        const seekTime = Math.abs(state.currentPosition - nextRequest);
        state.totalSeekTime += seekTime;
      }
      
      state.seekSequence.push(nextRequest);
      state.currentPosition = nextRequest;
      state.requests.splice(nextIndex, 1);
      state.completed.push(nextRequest);
    }
  };

  const startGame = () => {
    setGameState('playing');
    setIsPlaying(true);
    setCurrentStep(0);
    setScore(0);
    
    // Reset disk state
    setDiskState({
      currentPosition: 50,
      requests: [98, 183, 37, 122, 14, 124, 65, 67],
      direction: 'up',
      completed: [],
      currentRequest: null,
      totalSeekTime: 0,
      seekSequence: []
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
    const finalScore = Math.min(currentStep * 15, 100);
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
          🎮 Disk Scheduling Algorithm Games
        </h2>
        <p className="text-lg text-gray-600 mb-8">
          Learn about disk scheduling strategies through interactive simulations
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
            <p><strong>Current Position:</strong> {diskState.currentPosition}</p>
            <p><strong>Total Seek Time:</strong> {diskState.totalSeekTime}</p>
            <p><strong>Direction:</strong> {diskState.direction}</p>
          </div>
        </div>

        <div className="bg-gray-50 p-6 rounded-lg">
          <h3 className="text-lg font-semibold mb-4">Disk Visualization</h3>
          
          {/* Disk track visualization */}
          <div className="relative h-64 bg-gray-200 rounded-lg p-4 mb-4">
            <div className="absolute inset-4 bg-white rounded border-2 border-gray-300">
              {/* Track numbers */}
              <div className="absolute left-0 top-0 bottom-0 w-8 bg-gray-100 flex flex-col justify-between text-xs text-gray-600">
                <span>199</span>
                <span>150</span>
                <span>100</span>
                <span>50</span>
                <span>0</span>
              </div>
              
              {/* Current position indicator */}
              <div 
                className="absolute w-4 h-4 bg-red-500 rounded-full transform -translate-x-2 -translate-y-2 transition-all duration-500"
                style={{ 
                  left: '50%', 
                  top: `${100 - (diskState.currentPosition / 199) * 100}%` 
                }}
              ></div>
              
              {/* Pending requests */}
              {diskState.requests.map((request, index) => (
                <div
                  key={index}
                  className="absolute w-3 h-3 bg-blue-500 rounded-full transform -translate-x-1.5 -translate-y-1.5"
                  style={{ 
                    left: '60%', 
                    top: `${100 - (request / 199) * 100}%` 
                  }}
                ></div>
              ))}
              
              {/* Completed requests */}
              {diskState.completed.map((request, index) => (
                <div
                  key={index}
                  className="absolute w-3 h-3 bg-green-500 rounded-full transform -translate-x-1.5 -translate-y-1.5"
                  style={{ 
                    left: '40%', 
                    top: `${100 - (request / 199) * 100}%` 
                  }}
                ></div>
              ))}
            </div>
          </div>
          
          {/* Seek sequence */}
          <div className="space-y-2">
            <h4 className="font-semibold">Seek Sequence:</h4>
            <div className="flex flex-wrap gap-1">
              {diskState.seekSequence.map((track, index) => (
                <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-sm">
                  {track}
                </span>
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
            <p className="text-2xl font-bold text-green-600">{diskState.totalSeekTime}</p>
            <p className="text-sm text-gray-600">Total Seek Time</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-600">
              {diskState.seekSequence.length > 0 ? 
                Math.round(diskState.totalSeekTime / diskState.seekSequence.length) : 0
              }
            </p>
            <p className="text-sm text-gray-600">Average Seek Time</p>
          </div>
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
            🎮 Disk Scheduling Algorithm Games
          </h1>
          <p className="text-xl text-gray-600">
            Experience different disk scheduling strategies through interactive simulations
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

export default DiskSchedulingSimulation;
