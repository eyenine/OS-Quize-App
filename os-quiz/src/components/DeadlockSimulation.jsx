import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  AlertTriangle, 
  Shield, 
  CheckCircle, 
  XCircle, 
  Play, 
  RotateCcw,
  ArrowRight,
  Lock,
  Unlock,
  Zap,
  Trophy
} from 'lucide-react';

const DeadlockSimulation = () => {
  const [gameState, setGameState] = useState('setup');
  const [selectedAlgorithm, setSelectedAlgorithm] = useState(null);
  const [score, setScore] = useState(0);
  const [level, setLevel] = useState(1);
  const [xp, setXp] = useState(0);

  // Deadlock Detection State
  const [detectionState, setDetectionState] = useState({
    processes: [],
    resources: [],
    allocation: [],
    request: [],
    available: [],
    safeSequence: [],
    isDeadlocked: false
  });

  // Deadlock Prevention State
  const [preventionState, setPreventionState] = useState({
    processes: [],
    resources: [],
    maxNeed: [],
    allocated: [],
    available: [],
    safeState: true
  });

  const algorithms = [
    {
      id: 'detection',
      name: 'Deadlock Detection',
      description: 'Detect if a deadlock exists in the system',
      icon: AlertTriangle,
      difficulty: 'Intermediate'
    },
    {
      id: 'prevention',
      name: 'Deadlock Prevention',
      description: 'Prevent deadlock using resource allocation strategies',
      icon: Shield,
      difficulty: 'Advanced'
    }
  ];

  const initializeDetectionGame = () => {
    const processes = ['P0', 'P1', 'P2', 'P3'];
    const resources = ['R0', 'R1', 'R2'];
    
    // Generate random allocation and request matrices
    const allocation = [
      [1, 0, 2],
      [0, 1, 1],
      [2, 1, 0],
      [1, 0, 1]
    ];
    
    const request = [
      [0, 0, 1],
      [1, 0, 0],
      [0, 1, 0],
      [1, 0, 0]
    ];
    
    const available = [2, 1, 2];

    setDetectionState({
      processes,
      resources,
      allocation,
      request,
      available,
      safeSequence: [],
      isDeadlocked: false
    });
  };

  const initializePreventionGame = () => {
    const processes = ['P0', 'P1', 'P2'];
    const resources = ['R0', 'R1'];
    
    const maxNeed = [
      [3, 2],
      [2, 1],
      [1, 1]
    ];
    
    const allocated = [
      [1, 0],
      [0, 1],
      [1, 0]
    ];
    
    const available = [2, 1];

    setPreventionState({
      processes,
      resources,
      maxNeed,
      allocated,
      available,
      safeState: true
    });
  };

  const runDeadlockDetection = () => {
    const { processes, resources, allocation, request, available } = detectionState;
    const n = processes.length;
    const m = resources.length;
    
    // Initialize work and finish arrays
    const work = [...available];
    const finish = new Array(n).fill(false);
    const safeSeq = [];
    
    // Find a process that can finish
    let count = 0;
    while (count < n) {
      let found = false;
      
      for (let i = 0; i < n; i++) {
        if (!finish[i]) {
          let canAllocate = true;
          
          for (let j = 0; j < m; j++) {
            if (request[i][j] > work[j]) {
              canAllocate = false;
              break;
            }
          }
          
          if (canAllocate) {
            // Process can finish, release its resources
            for (let j = 0; j < m; j++) {
              work[j] += allocation[i][j];
            }
            
            finish[i] = true;
            safeSeq.push(processes[i]);
            found = true;
            count++;
          }
        }
      }
      
      if (!found) {
        // Deadlock detected
        setDetectionState(prev => ({
          ...prev,
          safeSequence: [],
          isDeadlocked: true
        }));
        return false;
      }
    }
    
    // No deadlock, safe sequence found
    setDetectionState(prev => ({
      ...prev,
      safeSequence: safeSeq,
      isDeadlocked: false
    }));
    
    // Award XP
    setXp(prev => prev + 25);
    setScore(prev => prev + 100);
    
    return true;
  };

  const runDeadlockPrevention = () => {
    const { processes, resources, maxNeed, allocated, available } = preventionState;
    const n = processes.length;
    const m = resources.length;
    
    // Calculate need matrix
    const need = maxNeed.map((row, i) => 
      row.map((val, j) => val - allocated[i][j])
    );
    
    // Check if current state is safe
    const work = [...available];
    const finish = new Array(n).fill(false);
    const safeSeq = [];
    
    let count = 0;
    while (count < n) {
      let found = false;
      
      for (let i = 0; i < n; i++) {
        if (!finish[i]) {
          let canAllocate = true;
          
          for (let j = 0; j < m; j++) {
            if (need[i][j] > work[j]) {
              canAllocate = false;
              break;
            }
          }
          
          if (canAllocate) {
            for (let j = 0; j < m; j++) {
              work[j] += allocated[i][j];
            }
            
            finish[i] = true;
            safeSeq.push(processes[i]);
            found = true;
            count++;
          }
        }
      }
      
      if (!found) {
        setPreventionState(prev => ({
          ...prev,
          safeState: false
        }));
        return false;
      }
    }
    
    setPreventionState(prev => ({
      ...prev,
      safeState: true
    }));
    
    // Award XP
    setXp(prev => prev + 30);
    setScore(prev => prev + 150);
    
    return true;
  };

  const handleAlgorithmSelect = (algorithm) => {
    setSelectedAlgorithm(algorithm);
    setGameState('playing');
    
    if (algorithm.id === 'detection') {
      initializeDetectionGame();
    } else {
      initializePreventionGame();
    }
  };

  const resetGame = () => {
    setGameState('setup');
    setSelectedAlgorithm(null);
    setScore(0);
    setLevel(1);
  };

  const nextLevel = () => {
    setLevel(prev => prev + 1);
    setGameState('playing');
    
    if (selectedAlgorithm.id === 'detection') {
      initializeDetectionGame();
    } else {
      initializePreventionGame();
    }
  };

  useEffect(() => {
    if (xp >= 100 && level === 1) {
      setLevel(2);
    }
  }, [xp, level]);

  if (gameState === 'setup') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-100 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl font-bold text-gray-800 mb-4">
              🚨 Deadlock Simulation
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Master the art of detecting and preventing deadlocks in operating systems. 
              Choose your strategy and keep the system running smoothly!
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {algorithms.map((algorithm) => {
              const Icon = algorithm.icon;
              return (
                <motion.div
                  key={algorithm.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white rounded-xl shadow-lg p-8 cursor-pointer border-2 border-transparent hover:border-primary-300 transition-all duration-200"
                  onClick={() => handleAlgorithmSelect(algorithm)}
                >
                  <div className="text-center">
                    <div className="w-20 h-20 bg-gradient-to-r from-red-100 to-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Icon className="w-10 h-10 text-red-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-3">
                      {algorithm.name}
                    </h3>
                    <p className="text-gray-600 mb-4">
                      {algorithm.description}
                    </p>
                    <div className="inline-flex items-center px-4 py-2 bg-gray-100 rounded-full text-sm font-medium text-gray-700">
                      <span className="w-2 h-2 bg-orange-500 rounded-full mr-2"></span>
                      {algorithm.difficulty}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="text-center">
            <motion.button
              onClick={resetGame}
              className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200"
            >
              <RotateCcw className="w-5 h-5 mr-2 inline" />
              Reset Game
            </motion.button>
          </div>
        </div>
      </div>
    );
  }

  if (gameState === 'playing') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-100 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              {selectedAlgorithm.name} - Level {level}
            </h1>
            <div className="flex justify-center items-center space-x-8 text-sm">
              <div className="flex items-center">
                <Trophy className="w-5 h-5 text-yellow-500 mr-2" />
                Score: {score}
              </div>
              <div className="flex items-center">
                <Zap className="w-5 h-5 text-blue-500 mr-2" />
                XP: {xp}
              </div>
              <div className="flex items-center">
                <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                Level: {level}
              </div>
            </div>
          </motion.div>

          {selectedAlgorithm.id === 'detection' && (
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
                🕵️ Deadlock Detection Challenge
              </h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                {/* Resource Allocation Matrix */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">
                    Resource Allocation Matrix
                  </h3>
                  <div className="overflow-x-auto">
                    <table className="min-w-full bg-gray-50 rounded-lg">
                      <thead>
                        <tr>
                          <th className="px-4 py-2 text-left">Process</th>
                          {detectionState.resources.map((r, i) => (
                            <th key={i} className="px-4 py-2 text-center">{r}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {detectionState.allocation.map((row, i) => (
                          <tr key={i}>
                            <td className="px-4 py-2 font-medium">{detectionState.processes[i]}</td>
                            {row.map((val, j) => (
                              <td key={j} className="px-4 py-2 text-center bg-blue-100">
                                {val}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Request Matrix */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">
                    Request Matrix
                  </h3>
                  <div className="overflow-x-auto">
                    <table className="min-w-full bg-gray-50 rounded-lg">
                      <thead>
                        <tr>
                          <th className="px-4 py-2 text-left">Process</th>
                          {detectionState.resources.map((r, i) => (
                            <th key={i} className="px-4 py-2 text-center">{r}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {detectionState.request.map((row, i) => (
                          <tr key={i}>
                            <td className="px-4 py-2 font-medium">{detectionState.processes[i]}</td>
                            {row.map((val, j) => (
                              <td key={j} className="px-4 py-2 text-center bg-orange-100">
                                {val}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Available Resources */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">
                  Available Resources
                </h3>
                <div className="flex space-x-4">
                  {detectionState.available.map((val, i) => (
                    <div key={i} className="bg-green-100 px-4 py-2 rounded-lg">
                      <span className="font-medium">{detectionState.resources[i]}:</span> {val}
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="text-center space-x-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={runDeadlockDetection}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-lg font-medium transition-colors duration-200"
                >
                  <Play className="w-5 h-5 mr-2 inline" />
                  Run Detection Algorithm
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={initializeDetectionGame}
                  className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200"
                >
                  <RotateCcw className="w-5 h-5 mr-2 inline" />
                  New Problem
                </motion.button>
              </div>

              {/* Results */}
              {detectionState.safeSequence.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-8 p-6 bg-green-50 border border-green-200 rounded-lg"
                >
                  <div className="flex items-center mb-4">
                    <CheckCircle className="w-6 h-6 text-green-500 mr-2" />
                    <h3 className="text-lg font-semibold text-green-800">
                      Safe State Detected! 🎉
                    </h3>
                  </div>
                  <p className="text-green-700 mb-2">
                    Safe sequence found: {detectionState.safeSequence.join(' → ')}
                  </p>
                  <p className="text-green-600 text-sm">
                    No deadlock exists in the system.
                  </p>
                </motion.div>
              )}

              {detectionState.isDeadlocked && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-8 p-6 bg-red-50 border border-red-200 rounded-lg"
                >
                  <div className="flex items-center mb-4">
                    <XCircle className="w-6 h-6 text-red-500 mr-2" />
                    <h3 className="text-lg font-semibold text-red-800">
                      Deadlock Detected! 🚨
                    </h3>
                  </div>
                  <p className="text-red-700">
                    The system is in a deadlocked state. No safe sequence exists.
                  </p>
                </motion.div>
              )}
            </div>
          )}

          {selectedAlgorithm.id === 'prevention' && (
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
                🛡️ Deadlock Prevention Challenge
              </h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                {/* Maximum Need Matrix */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">
                    Maximum Need Matrix
                  </h3>
                  <div className="overflow-x-auto">
                    <table className="min-w-full bg-gray-50 rounded-lg">
                      <thead>
                        <tr>
                          <th className="px-4 py-2 text-left">Process</th>
                          {preventionState.resources.map((r, i) => (
                            <th key={i} className="px-4 py-2 text-center">{r}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {preventionState.maxNeed.map((row, i) => (
                          <tr key={i}>
                            <td className="px-4 py-2 font-medium">{preventionState.processes[i]}</td>
                            {row.map((val, j) => (
                              <td key={j} className="px-4 py-2 text-center bg-purple-100">
                                {val}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Currently Allocated Matrix */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">
                    Currently Allocated Matrix
                  </h3>
                  <div className="overflow-x-auto">
                    <table className="min-w-full bg-gray-50 rounded-lg">
                      <thead>
                        <tr>
                          <th className="px-4 py-2 text-left">Process</th>
                          {preventionState.resources.map((r, i) => (
                            <th key={i} className="px-4 py-2 text-center">{r}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {preventionState.allocated.map((row, i) => (
                          <tr key={i}>
                            <td className="px-4 py-2 font-medium">{preventionState.processes[i]}</td>
                            {row.map((val, j) => (
                              <td key={j} className="px-4 py-2 text-center bg-blue-100">
                                {val}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Available Resources */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">
                  Available Resources
                </h3>
                <div className="flex space-x-4">
                  {preventionState.available.map((val, i) => (
                    <div key={i} className="bg-green-100 px-4 py-2 rounded-lg">
                      <span className="font-medium">{preventionState.resources[i]}:</span> {val}
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="text-center space-x-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={runDeadlockPrevention}
                  className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-lg font-medium transition-colors duration-200"
                >
                  <Shield className="w-5 h-5 mr-2 inline" />
                  Check Safe State
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={initializePreventionGame}
                  className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200"
                >
                  <RotateCcw className="w-5 h-5 mr-2 inline" />
                  New Problem
                </motion.button>
              </div>

              {/* Results */}
              {preventionState.safeState !== null && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`mt-8 p-6 rounded-lg border ${
                    preventionState.safeState 
                      ? 'bg-green-50 border-green-200' 
                      : 'bg-red-50 border-red-200'
                  }`}
                >
                  <div className="flex items-center mb-4">
                    {preventionState.safeState ? (
                      <>
                        <CheckCircle className="w-6 h-6 text-green-500 mr-2" />
                        <h3 className="text-lg font-semibold text-green-800">
                          Safe State Confirmed! 🎉
                        </h3>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-6 h-6 text-red-500 mr-2" />
                        <h3 className="text-lg font-semibold text-red-800">
                          Unsafe State Detected! ⚠️
                        </h3>
                      </>
                    )}
                  </div>
                  <p className={preventionState.safeState ? 'text-green-700' : 'text-red-700'}>
                    {preventionState.safeState 
                      ? 'The current resource allocation is safe and will not lead to deadlock.'
                      : 'The current resource allocation could potentially lead to deadlock.'
                    }
                  </p>
                </motion.div>
              )}
            </div>
          )}

          {/* Navigation */}
          <div className="text-center mt-8 space-x-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setGameState('setup')}
              className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200"
            >
              ← Back to Algorithm Selection
            </motion.button>
            
            {score > 0 && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={nextLevel}
                className="bg-primary-500 hover:bg-primary-600 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200"
              >
                Next Level <ArrowRight className="w-5 h-5 ml-2 inline" />
              </motion.button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export default DeadlockSimulation;
