import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  CheckCircle, 
  XCircle, 
  AlertTriangle,
  DollarSign,
  Users,
  Building,
  TrendingUp,
  Zap,
  Clock,
  ArrowRight
} from 'lucide-react';

const BankersAlgorithmSimulation = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [gameState, setGameState] = useState('setup'); // setup, playing, decision, result
  const [currentRequest, setCurrentRequest] = useState(null);
  const [safeSequence, setSafeSequence] = useState([]);
  const [score, setScore] = useState(0);
  const [xp, setXp] = useState(0);
  const [badges, setBadges] = useState([]);

  // Sample data for Banker's Algorithm
  const [systemState, setSystemState] = useState({
    processes: [
      { id: 'P0', name: 'Customer Alpha', max: [7, 5, 3], allocation: [0, 1, 0], need: [7, 4, 3], avatar: '👤' },
      { id: 'P1', name: 'Customer Beta', max: [3, 2, 2], allocation: [2, 0, 0], need: [1, 2, 2], avatar: '👤' },
      { id: 'P2', name: 'Customer Gamma', max: [9, 0, 2], allocation: [3, 0, 2], need: [6, 0, 0], avatar: '👤' }
    ],
    available: [3, 3, 2],
    resources: ['💰', '💎', '🏆']
  });

  const [gameHistory, setGameHistory] = useState([]);

  useEffect(() => {
    if (isPlaying && gameState === 'playing') {
      const timer = setTimeout(() => {
        generateRandomRequest();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isPlaying, gameState]);

  const generateRandomRequest = () => {
    const availableProcesses = systemState.processes.filter(p => 
      p.need.some((need, i) => need > 0 && systemState.available[i] >= need)
    );
    
    if (availableProcesses.length === 0) {
      endGame();
      return;
    }

    const randomProcess = availableProcesses[Math.floor(Math.random() * availableProcesses.length)];
    const resourceIndex = randomProcess.need.findIndex((need, i) => 
      need > 0 && systemState.available[i] >= need
    );
    
    const requestAmount = Math.min(
      randomProcess.need[resourceIndex],
      systemState.available[resourceIndex],
      Math.floor(Math.random() * 3) + 1
    );

    setCurrentRequest({
      process: randomProcess,
      resource: resourceIndex,
      amount: requestAmount
    });
    setGameState('decision');
  };

  const handleDecision = (approved) => {
    if (approved) {
      // Simulate the allocation
      const newState = { ...systemState };
      const processIndex = newState.processes.findIndex(p => p.id === currentRequest.process.id);
      
      // Update allocation and need
      newState.processes[processIndex].allocation[currentRequest.resource] += currentRequest.amount;
      newState.processes[processIndex].need[currentRequest.resource] -= currentRequest.amount;
      newState.available[currentRequest.resource] -= currentRequest.amount;

      // Check if process can complete
      if (newState.processes[processIndex].need.every(need => need === 0)) {
        // Process completed, return resources
        newState.available = newState.available.map((avail, i) => 
          avail + newState.processes[processIndex].allocation[i]
        );
        newState.processes[processIndex].allocation = [0, 0, 0];
        setSafeSequence(prev => [...prev, currentRequest.process.id]);
      }

      setSystemState(newState);
      
      // Check if system is still safe
      if (isSystemSafe(newState)) {
        setScore(prev => prev + 10);
        setXp(prev => prev + 5);
        setGameHistory(prev => [...prev, { action: 'approved', success: true }]);
        setGameState('playing');
      } else {
        // System became unsafe
        setGameHistory(prev => [...prev, { action: 'approved', success: false }]);
        setGameState('result');
      }
    } else {
      setGameHistory(prev => [...prev, { action: 'denied', success: true }]);
      setGameState('playing');
    }
    
    setCurrentRequest(null);
  };

  const isSystemSafe = (state) => {
    const work = [...state.available];
    const finish = new Array(state.processes.length).fill(false);
    const safeSeq = [];
    
    let count = 0;
    while (count < state.processes.length) {
      let found = false;
      for (let i = 0; i < state.processes.length; i++) {
        if (!finish[i] && state.processes[i].need.every((need, j) => need <= work[j])) {
          work.forEach((w, j) => work[j] = w + state.processes[i].allocation[j]);
          finish[i] = true;
          safeSeq.push(state.processes[i].id);
          found = true;
          count++;
        }
      }
      if (!found) return false;
    }
    return true;
  };

  const startGame = () => {
    setGameState('playing');
    setIsPlaying(true);
    setScore(0);
    setXp(0);
    setSafeSequence([]);
    setGameHistory([]);
  };

  const pauseGame = () => {
    setIsPlaying(false);
  };

  const resetGame = () => {
    setGameState('setup');
    setIsPlaying(false);
    setCurrentStep(0);
    setCurrentRequest(null);
    setSafeSequence([]);
    setScore(0);
    setXp(0);
    setGameHistory([]);
    setSystemState({
      processes: [
        { id: 'P0', name: 'Customer Alpha', max: [7, 5, 3], allocation: [0, 1, 0], need: [7, 4, 3], avatar: '👤' },
        { id: 'P1', name: 'Customer Beta', max: [3, 2, 2], allocation: [2, 0, 0], need: [1, 2, 2], avatar: '👤' },
        { id: 'P2', name: 'Customer Gamma', max: [9, 0, 2], allocation: [3, 0, 2], need: [6, 0, 0], avatar: '👤' }
      ],
      available: [3, 3, 2],
      resources: ['💰', '💎', '🏆']
    });
  };

  const endGame = () => {
    setIsPlaying(false);
    setGameState('result');
    
    // Award XP and badges based on performance
    if (score > 50) {
      setBadges(prev => [...prev, '🏆 Safe State Guardian']);
    }
    if (score > 30) {
      setBadges(prev => [...prev, '💎 Resource Manager']);
    }
  };

  const renderSetupScreen = () => (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="text-center space-y-6"
    >
      <div className="w-32 h-32 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
        <Building className="w-16 h-16 text-white" />
      </div>
      
      <h2 className="text-3xl font-bold text-gray-800">
        Banker's Algorithm: Can You Keep the System Safe?
      </h2>
      
      <div className="max-w-2xl mx-auto space-y-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-lg"
        >
          <p className="text-blue-800 text-lg">
            Multiple customers are requesting resources. Grant loans wisely to avoid deadlock.
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-green-50 border-l-4 border-green-400 p-4 rounded-lg"
        >
          <p className="text-green-800">
            <strong>Objective:</strong> Manage resource allocation while maintaining system safety.
          </p>
        </motion.div>
      </div>

      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        onClick={startGame}
        className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-xl text-xl font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl"
      >
        <Play className="w-6 h-6 inline mr-2" />
        Start Simulation
      </motion.button>
    </motion.div>
  );

  const renderGameScreen = () => (
    <div className="space-y-6">
      {/* Game Controls */}
      <div className="flex justify-center space-x-4">
        <button
          onClick={pauseGame}
          className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2"
        >
          <Pause className="w-4 h-4" />
          <span>Pause</span>
        </button>
        <button
          onClick={resetGame}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Reset</span>
        </button>
      </div>

      {/* Score and XP */}
      <div className="flex justify-center space-x-8">
        <div className="bg-blue-100 px-6 py-3 rounded-lg">
          <div className="text-sm text-blue-600 font-medium">Score</div>
          <div className="text-2xl font-bold text-blue-700">{score}</div>
        </div>
        <div className="bg-green-100 px-6 py-3 rounded-lg">
          <div className="text-sm text-green-600 font-medium">XP Earned</div>
          <div className="text-2xl font-bold text-green-700">{xp}</div>
        </div>
      </div>

      {/* System State Table */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
          <Building className="w-5 h-5 mr-2 text-blue-600" />
          Bank System Status
        </h3>
        
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b-2 border-gray-200">
                <th className="text-left py-3 px-4">Customer</th>
                <th className="text-center py-3 px-4">Max Need</th>
                <th className="text-center py-3 px-4">Allocated</th>
                <th className="text-center py-3 px-4">Remaining Need</th>
                <th className="text-center py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {systemState.processes.map((process, index) => (
                <motion.tr
                  key={process.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="border-b border-gray-100 hover:bg-gray-50"
                >
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">{process.avatar}</span>
                      <div>
                        <div className="font-semibold text-gray-800">{process.id}</div>
                        <div className="text-xs text-gray-500">{process.name}</div>
                      </div>
                    </div>
                  </td>
                  <td className="text-center py-3 px-4">
                    <div className="flex justify-center space-x-1">
                      {process.max.map((max, i) => (
                        <span key={i} className="text-lg">{systemState.resources[i]}</span>
                      ))}
                      <span className="text-gray-600 ml-2">{process.max.join(' ')}</span>
                    </div>
                  </td>
                  <td className="text-center py-3 px-4">
                    <div className="flex justify-center space-x-1">
                      {process.allocation.map((alloc, i) => (
                        <span key={i} className="text-lg">{systemState.resources[i]}</span>
                      ))}
                      <span className="text-gray-600 ml-2">{process.allocation.join(' ')}</span>
                    </div>
                  </td>
                  <td className="text-center py-3 px-4">
                    <div className="flex justify-center space-x-1">
                      {process.need.map((need, i) => (
                        <span key={i} className={`text-lg ${need === 0 ? 'opacity-30' : ''}`}>
                          {systemState.resources[i]}
                        </span>
                      ))}
                      <span className={`ml-2 ${process.need.every(n => n === 0) ? 'text-green-600 font-semibold' : 'text-gray-600'}`}>
                        {process.need.join(' ')}
                      </span>
                    </div>
                  </td>
                  <td className="text-center py-3 px-4">
                    {process.need.every(need => need === 0) ? (
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        Complete
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                        <Clock className="w-3 h-3 mr-1" />
                        Waiting
                      </span>
                    )}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Available Resources */}
        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <h4 className="font-semibold text-blue-800 mb-2">Available Resources</h4>
          <div className="flex justify-center space-x-4">
            {systemState.available.map((amount, index) => (
              <div key={index} className="text-center">
                <div className="text-2xl mb-1">{systemState.resources[index]}</div>
                <div className="text-lg font-bold text-blue-600">{amount}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Safe Sequence */}
        {safeSequence.length > 0 && (
          <div className="mt-6 p-4 bg-green-50 rounded-lg">
            <h4 className="font-semibold text-green-800 mb-2">Safe Sequence Found</h4>
            <div className="flex justify-center items-center space-x-2">
              {safeSequence.map((processId, index) => (
                <React.Fragment key={processId}>
                  <span className="px-3 py-1 bg-green-200 text-green-800 rounded-full font-medium">
                    {processId}
                  </span>
                  {index < safeSequence.length - 1 && (
                    <ArrowRight className="w-4 h-4 text-green-600" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );

  const renderDecisionScreen = () => (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="text-center space-y-6"
    >
      <div className="w-24 h-24 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
        <AlertTriangle className="w-12 h-12 text-white" />
      </div>
      
      <h3 className="text-2xl font-bold text-gray-800">
        Resource Request Decision
      </h3>
      
      <div className="bg-yellow-50 border-2 border-yellow-300 p-6 rounded-xl max-w-md mx-auto">
        <div className="text-6xl mb-4">{currentRequest?.process.avatar}</div>
        <p className="text-lg text-gray-700 mb-4">
          <strong>{currentRequest?.process.name}</strong> is requesting{' '}
          <span className="text-2xl">{systemState.resources[currentRequest?.resource]}</span>
          <span className="text-xl font-bold text-yellow-600">
            {currentRequest?.amount}
          </span>
        </p>
        <p className="text-sm text-gray-600">
          Should you approve this loan request?
        </p>
      </div>

      <div className="flex justify-center space-x-6">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => handleDecision(true)}
          className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-lg text-lg font-semibold flex items-center space-x-2"
        >
          <CheckCircle className="w-5 h-5" />
          <span>Approve Loan</span>
        </motion.button>
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => handleDecision(false)}
          className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-lg text-lg font-semibold flex items-center space-x-2"
        >
          <XCircle className="w-5 h-5" />
          <span>Deny Loan</span>
        </motion.button>
      </div>
    </motion.div>
  );

  const renderResultScreen = () => {
    const isSuccess = gameHistory.length > 0 && gameHistory[gameHistory.length - 1].success;
    
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center space-y-6"
      >
        {isSuccess ? (
          <>
            <div className="w-32 h-32 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-16 h-16 text-white" />
            </div>
            
            <h2 className="text-3xl font-bold text-green-600">
              🎉 You avoided deadlock!
            </h2>
            
            <p className="text-xl text-gray-700">
              Banker approves you as a Safe State Guardian.
            </p>
            
            <div className="bg-green-50 border-2 border-green-300 p-6 rounded-xl max-w-md mx-auto">
              <div className="text-2xl font-bold text-green-700 mb-2">Final Results</div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Score:</span>
                  <span className="font-bold">{score}</span>
                </div>
                <div className="flex justify-between">
                  <span>XP Earned:</span>
                  <span className="font-bold">{xp}</span>
                </div>
                <div className="flex justify-between">
                  <span>Safe Sequence:</span>
                  <span className="font-bold">{safeSequence.join(' → ')}</span>
                </div>
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="w-32 h-32 bg-gradient-to-r from-red-400 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <XCircle className="w-16 h-16 text-white" />
            </div>
            
            <h2 className="text-3xl font-bold text-red-600">
              💥 Deadlock occurred!
            </h2>
            
            <p className="text-xl text-gray-700">
              The system reached an unsafe state. Try again!
            </p>
          </>
        )}

        <div className="flex justify-center space-x-4">
          <button
            onClick={resetGame}
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold"
          >
            Play Again
          </button>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            🎮 Banker's Algorithm Simulation
          </h1>
          <p className="text-xl text-gray-600">
            Manage resource allocation and avoid deadlock in this interactive simulation
          </p>
        </motion.div>

        {/* Game Content */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <AnimatePresence mode="wait">
            {gameState === 'setup' && renderSetupScreen()}
            {gameState === 'playing' && renderGameScreen()}
            {gameState === 'decision' && renderDecisionScreen()}
            {gameState === 'result' && renderResultScreen()}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default BankersAlgorithmSimulation;
