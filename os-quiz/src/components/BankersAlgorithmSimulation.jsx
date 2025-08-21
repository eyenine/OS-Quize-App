import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  CheckCircle, 
  XCircle, 
  Clock,
  Users,
  Shield,
  AlertTriangle,
  Trophy,
  Target,
  Zap,
  ArrowRight,
  Home,
  FileText,
  HelpCircle,
  Info,
  Loader2,
  Building
} from 'lucide-react';

const BankersAlgorithmSimulation = () => {
  const [gameState, setGameState] = useState('setup'); // setup, playing, result
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [score, setScore] = useState(0);
  const [xp, setXp] = useState(0);
  const [badges, setBadges] = useState([]);
  const [showHelp, setShowHelp] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Game configuration
  const [numProcesses, setNumProcesses] = useState(5);
  const [numResources, setNumResources] = useState(3);
  const [timeQuantum, setTimeQuantum] = useState(2000);

  // Process and resource data
  const [processes, setProcesses] = useState([]);
  const [resources, setResources] = useState([]);
  const [allocation, setAllocation] = useState([]);
  const [maxNeed, setMaxNeed] = useState([]);
  const [available, setAvailable] = useState([]);
  const [currentRequest, setCurrentRequest] = useState(null);
  const [safeSequence, setSafeSequence] = useState([]);
  const [isSafe, setIsSafe] = useState(true);

  // Game history
  const [gameHistory, setGameHistory] = useState([]);
  const [currentProcess, setCurrentProcess] = useState(null);

  // Initialize game data
  useEffect(() => {
    initializeGame();
  }, [numProcesses, numResources]);

  const initializeGame = () => {
    try {
      setIsLoading(true);
      setError(null);
      
      // Generate random process data
      const newProcesses = Array.from({ length: numProcesses }, (_, i) => ({
        id: `P${i}`,
        name: `Process ${i + 1}`,
        status: 'waiting',
        color: getProcessColor(i)
      }));

      const newResources = Array.from({ length: numResources }, (_, i) => ({
        id: `R${i}`,
        name: `Resource ${i + 1}`,
        total: Math.floor(Math.random() * 10) + 5
      }));

      // Generate allocation matrix
      const newAllocation = newProcesses.map(() => 
        newResources.map(() => Math.floor(Math.random() * 3))
      );

      // Generate max need matrix
      const newMaxNeed = newProcesses.map(() => 
        newResources.map(() => Math.floor(Math.random() * 4) + 1)
      );

      // Calculate available resources
      const newAvailable = newResources.map((resource, j) => {
        const allocated = newAllocation.reduce((sum, row) => sum + row[j], 0);
        return resource.total - allocated;
      });

      setProcesses(newProcesses);
      setResources(newResources);
      setAllocation(newAllocation);
      setMaxNeed(newMaxNeed);
      setAvailable(newAvailable);
      setSafeSequence([]);
      setIsSafe(true);
      setCurrentRequest(null);
      setGameHistory([]);
      setCurrentProcess(null);
      
    } catch (err) {
      setError('Failed to initialize game. Please try again.');
      console.error('Game initialization error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const getProcessColor = (index) => {
    const colors = ['bg-blue-200', 'bg-green-200', 'bg-purple-200', 'bg-yellow-200', 'bg-pink-200', 'bg-indigo-200', 'bg-red-200', 'bg-orange-200'];
    return colors[index % colors.length];
  };

  const calculateNeed = () => {
    return maxNeed.map((row, i) => 
      row.map((max, j) => Math.max(0, max - allocation[i][j]))
    );
  };

  const checkSafeState = () => {
    try {
      const need = calculateNeed();
      const work = [...available];
      const finish = new Array(numProcesses).fill(false);
      const sequence = [];

      let count = 0;
      while (count < numProcesses) {
        let found = false;
        for (let i = 0; i < numProcesses; i++) {
          if (!finish[i] && need[i].every((n, j) => n <= work[j])) {
            work.forEach((w, j) => work[j] = w + allocation[i][j]);
            finish[i] = true;
            sequence.push(i);
            found = true;
            count++;
          }
        }
        if (!found) break;
      }

      const safe = count === numProcesses;
      setIsSafe(safe);
      setSafeSequence(safe ? sequence : []);
      return safe;
    } catch (err) {
      setError('Error checking safe state. Please try again.');
      console.error('Safe state check error:', err);
      return false;
    }
  };

  const generateRequest = () => {
    try {
      const processIndex = Math.floor(Math.random() * numProcesses);
      const resourceIndex = Math.floor(Math.random() * numResources);
      const requestAmount = Math.floor(Math.random() * 2) + 1;
      
      const need = calculateNeed();
      if (requestAmount <= need[processIndex][resourceIndex] && requestAmount <= available[resourceIndex]) {
        setCurrentRequest({
          process: processIndex,
          resource: resourceIndex,
          amount: requestAmount
        });
        return true;
      }
      return false;
    } catch (err) {
      setError('Error generating request. Please try again.');
      console.error('Request generation error:', err);
      return false;
    }
  };

  const handleRequest = (approve) => {
    try {
      if (!currentRequest) return;

      const { process, resource, amount } = currentRequest;
      let newIsSafe = true;

      if (approve) {
        // Temporarily allocate resources
        const newAllocation = allocation.map(row => [...row]);
        const newAvailable = [...available];
        
        newAllocation[process][resource] += amount;
        newAvailable[resource] -= amount;

        // Check if this leads to safe state
        const tempAllocation = allocation;
        const tempAvailable = available;
        
        setAllocation(newAllocation);
        setAvailable(newAvailable);
        
        newIsSafe = checkSafeState();
        
        // Restore original state
        setAllocation(tempAllocation);
        setAvailable(tempAvailable);
      }

      // Record the decision
      const decision = {
        process: currentRequest.process,
        resource: currentRequest.resource,
        amount: currentRequest.amount,
        approved: approve,
        safe: newIsSafe,
        timestamp: Date.now()
      };

      setGameHistory(prev => [...prev, decision]);

      if (approve && newIsSafe) {
        // Actually allocate resources
        const newAllocation = allocation.map(row => [...row]);
        const newAvailable = [...available];
        
        newAllocation[process][resource] += amount;
        newAvailable[resource] -= amount;
        
        setAllocation(newAllocation);
        setAvailable(newAvailable);
        setScore(prev => prev + 10);
        setXp(prev => prev + 5);
      } else if (approve && !newIsSafe) {
        setScore(prev => Math.max(0, prev - 5));
        setError('⚠️ Deadlock detected! Request denied to maintain system safety.');
        setTimeout(() => setError(null), 3000);
      }

      setCurrentRequest(null);
      checkSafeState();
      
    } catch (err) {
      setError('Error processing request. Please try again.');
      console.error('Request processing error:', err);
    }
  };

  const startGame = () => {
    try {
      setGameState('playing');
      setIsPlaying(true);
      setCurrentStep(0);
      setScore(0);
      setXp(0);
      setGameHistory([]);
      setCurrentProcess(null);
      setError(null);
      
      // Reset processes
      setProcesses(prev => prev.map(p => ({ ...p, status: 'waiting' })));
      
      // Check initial safe state
      checkSafeState();
      
    } catch (err) {
      setError('Failed to start game. Please try again.');
      console.error('Game start error:', err);
    }
  };



  const togglePause = () => {
    if (isPlaying) {
      setIsPlaying(false);
    } else {
      setIsPlaying(true);
    }
  };

  const resetGame = () => {
    try {
      setGameState('setup');
      setIsPlaying(false);
      setCurrentStep(0);
      setCurrentProcess(null);
      setGameHistory([]);
      setScore(0);
      setXp(0);
      setError(null);
      initializeGame();
    } catch (err) {
      setError('Failed to reset game. Please try again.');
      console.error('Game reset error:', err);
    }
  };

  const endGame = () => {
    setIsPlaying(false);
    setGameState('result');
    
    // Award badges based on performance
    if (score > 80) {
      setBadges(prev => [...prev, '🏆 Banker Master']);
    }
    if (score > 50) {
      setBadges(prev => [...prev, '💎 Safe State Guardian']);
    }
    if (score > 30) {
      setBadges(prev => [...prev, '🛡️ Deadlock Defender']);
    }
  };

  // Game loop
  useEffect(() => {
    if (isPlaying && gameState === 'playing') {
      const timer = setTimeout(() => {
        if (currentStep < 20) { // Limit game to 20 steps
          setCurrentStep(prev => prev + 1);
          
          // Generate new request every few steps
          if (currentStep % 3 === 0) {
            generateRequest();
          }
        } else {
          endGame();
        }
      }, timeQuantum);
      
      return () => clearTimeout(timer);
    }
  }, [isPlaying, gameState, currentStep, timeQuantum]);

  const renderHelpSection = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 p-6 rounded-xl mb-6"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-blue-800 flex items-center">
          <HelpCircle className="w-6 h-6 mr-2" />
          How to Play Banker's Algorithm
        </h3>
        <button
          onClick={() => setShowHelp(!showHelp)}
          className="text-blue-600 hover:text-blue-800 transition-colors"
        >
          {showHelp ? 'Hide' : 'Show'} Details
        </button>
      </div>
      
      {showHelp && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="space-y-4"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-lg border border-blue-200">
              <h4 className="font-semibold text-blue-800 mb-2">🎯 Objective:</h4>
              <p className="text-sm text-blue-700">
                Manage resource allocation to prevent deadlock while maximizing system efficiency.
              </p>
            </div>
            
            <div className="bg-white p-4 rounded-lg border border-blue-200">
              <h4 className="font-semibold text-blue-800 mb-2">⚡ Scoring:</h4>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• +10 points for safe allocation</li>
                <li>• -5 points for unsafe allocation</li>
                <li>• Bonus for maintaining safe state</li>
              </ul>
            </div>
          </div>
          
          <div className="bg-white p-4 rounded-lg border border-blue-200">
            <h4 className="font-semibold text-blue-800 mb-2">💡 Strategy Tips:</h4>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• Always check if allocation leads to safe state</li>
              <li>• Monitor available resources carefully</li>
              <li>• Consider future resource needs of processes</li>
              <li>• Balance between efficiency and safety</li>
            </ul>
          </div>
        </motion.div>
      )}
    </motion.div>
  );

  const renderSetupScreen = () => (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="text-center space-y-6"
    >
      <div className="w-32 h-32 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
        <Home className="w-16 h-16 text-white" />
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
          onClick={togglePause}
          className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2"
        >
          {isPlaying ? (
            <Pause className="w-4 h-4" />
          ) : (
            <Play className="w-4 h-4" />
          )}
          <span>{isPlaying ? 'Pause' : 'Resume'}</span>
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
              {processes.map((process, index) => (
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
                      {maxNeed[index].map((max, i) => (
                        <span key={i} className="text-lg">{resources[i].name}</span>
                      ))}
                      <span className="text-gray-600 ml-2">{maxNeed[index].join(' ')}</span>
                    </div>
                  </td>
                  <td className="text-center py-3 px-4">
                    <div className="flex justify-center space-x-1">
                      {allocation[index].map((alloc, i) => (
                        <span key={i} className="text-lg">{resources[i].name}</span>
                      ))}
                      <span className="text-gray-600 ml-2">{allocation[index].join(' ')}</span>
                    </div>
                  </td>
                  <td className="text-center py-3 px-4">
                    <div className="flex justify-center space-x-1">
                      {calculateNeed()[index].map((need, i) => (
                        <span key={i} className={`text-lg ${need === 0 ? 'opacity-30' : ''}`}>
                          {resources[i].name}
                        </span>
                      ))}
                      <span className={`ml-2 ${calculateNeed()[index].every(n => n === 0) ? 'text-green-600 font-semibold' : 'text-gray-600'}`}>
                        {calculateNeed()[index].join(' ')}
                      </span>
                    </div>
                  </td>
                  <td className="text-center py-3 px-4">
                    {calculateNeed()[index].every(need => need === 0) ? (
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
            {available.map((amount, index) => (
              <div key={index} className="text-center">
                <div className="text-2xl mb-1">{resources[index].name}</div>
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
                    {processes[processId].id}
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
        <div className="text-6xl mb-4">{processes[currentRequest?.process]?.avatar}</div>
        <p className="text-lg text-gray-700 mb-4">
          <strong>{processes[currentRequest?.process]?.name}</strong> is requesting{' '}
          <span className="text-2xl">{resources[currentRequest?.resource]?.name}</span>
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
          onClick={() => handleRequest(true)}
          className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-lg text-lg font-semibold flex items-center space-x-2"
        >
          <CheckCircle className="w-5 h-5" />
          <span>Approve Loan</span>
        </motion.button>
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => handleRequest(false)}
          className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-lg text-lg font-semibold flex items-center space-x-2"
        >
          <XCircle className="w-5 h-5" />
          <span>Deny Loan</span>
        </motion.button>
      </div>
    </motion.div>
  );

  const renderResultScreen = () => {
    const isSuccess = gameHistory.length > 0 && gameHistory[gameHistory.length - 1].safe;
    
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
            🏦 Banker's Algorithm Simulation
          </h1>
          <p className="text-xl text-gray-600">
            Manage resource allocation and avoid deadlock in this interactive simulation
          </p>
        </motion.div>

        {/* Help Section */}
        {renderHelpSection()}

        {/* Error Display */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-red-50 border-2 border-red-200 p-4 rounded-xl mb-6"
          >
            <div className="flex items-center">
              <AlertTriangle className="w-5 h-5 text-red-500 mr-2" />
              <span className="text-red-700 font-medium">{error}</span>
            </div>
          </motion.div>
        )}

        {/* Loading State */}
        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-blue-50 border-2 border-blue-200 p-6 rounded-xl mb-6 text-center"
          >
            <Loader2 className="w-8 h-8 text-blue-500 animate-spin mx-auto mb-2" />
            <p className="text-blue-700">Initializing game...</p>
          </motion.div>
        )}

        {/* Game Content */}
        {!isLoading && (
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <AnimatePresence mode="wait">
              {gameState === 'setup' && renderSetupScreen()}
              {gameState === 'playing' && renderGameScreen()}
              {gameState === 'result' && renderResultScreen()}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
};

export default BankersAlgorithmSimulation;
