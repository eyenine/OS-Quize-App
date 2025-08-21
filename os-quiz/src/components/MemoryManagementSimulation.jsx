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
  Car,
  Package,
  Building,
  BookOpen,
  Map,
  Trophy,
  Target,
  Zap,
  ArrowRight,
  Home,
  FileText
} from 'lucide-react';

const MemoryManagementSimulation = () => {
  const [currentAlgorithm, setCurrentAlgorithm] = useState('first-fit');
  const [gameState, setGameState] = useState('setup'); // setup, playing, result
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [score, setScore] = useState(0);
  const [xp, setXp] = useState(0);
  const [badges, setBadges] = useState([]);

  // Memory blocks and processes
  const [memoryBlocks, setMemoryBlocks] = useState([
    { id: 1, size: 100, status: 'free', processId: null, color: 'bg-gray-200' },
    { id: 2, size: 50, status: 'occupied', processId: 'P1', color: 'bg-blue-200' },
    { id: 3, size: 200, status: 'free', processId: null, color: 'bg-gray-200' },
    { id: 4, size: 75, status: 'occupied', processId: 'P2', color: 'bg-green-200' },
    { id: 5, size: 150, status: 'free', processId: null, color: 'bg-gray-200' }
  ]);

  const [processes, setProcesses] = useState([
    { id: 'P3', name: 'Process Gamma', size: 80, status: 'waiting' },
    { id: 'P4', name: 'Process Delta', size: 120, status: 'waiting' },
    { id: 'P5', name: 'Process Epsilon', size: 60, status: 'waiting' },
    { id: 'P6', name: 'Process Zeta', size: 90, status: 'waiting' }
  ]);

  const [allocationHistory, setAllocationHistory] = useState([]);
  const [currentProcess, setCurrentProcess] = useState(null);

  const algorithms = [
    { 
      id: 'first-fit', 
      name: 'First Fit', 
      icon: Car, 
      description: 'Parking lot - first empty slot that fits gets the car',
      color: 'from-blue-500 to-blue-600'
    },
    { 
      id: 'best-fit', 
      name: 'Best Fit', 
      icon: Package, 
      description: 'Suitcase packing - find the tightest possible space',
      color: 'from-green-500 to-green-600'
    },
    { 
      id: 'worst-fit', 
      name: 'Worst Fit', 
      icon: Building, 
      description: 'Spread out - allocate to the largest available hole',
      color: 'from-purple-500 to-purple-600'
    },
    { 
      id: 'paging', 
      name: 'Paging', 
      icon: BookOpen, 
      description: 'Bookshelf - split processes into fixed-size pages',
      color: 'from-orange-500 to-orange-600'
    },
    { 
      id: 'segmentation', 
      name: 'Segmentation', 
      icon: Map, 
      description: 'City map - store logically related data together',
      color: 'from-red-500 to-red-600'
    }
  ];

  useEffect(() => {
    if (isPlaying && gameState === 'playing') {
      const timer = setTimeout(() => {
        executeNextStep();
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [isPlaying, gameState, currentStep]);

  const executeNextStep = () => {
    if (currentStep >= processes.length) {
      endGame();
      return;
    }

    const process = processes[currentStep];
    setCurrentProcess(process);
    
    // Simulate allocation based on algorithm
    setTimeout(() => {
      allocateProcess(process);
      setCurrentStep(prev => prev + 1);
      setCurrentProcess(null);
    }, 1500);
  };

  const allocateProcess = (process) => {
    let allocatedBlock = null;
    let allocationMethod = '';

    switch (currentAlgorithm) {
      case 'first-fit':
        allocatedBlock = findFirstFit(process.size);
        allocationMethod = 'First Fit';
        break;
      case 'best-fit':
        allocatedBlock = findBestFit(process.size);
        allocationMethod = 'Best Fit';
        break;
      case 'worst-fit':
        allocatedBlock = findWorstFit(process.size);
        allocationMethod = 'Worst Fit';
        break;
      case 'paging':
        allocatedBlock = allocateWithPaging(process);
        allocationMethod = 'Paging';
        break;
      case 'segmentation':
        allocatedBlock = allocateWithSegmentation(process);
        allocationMethod = 'Segmentation';
        break;
      default:
        break;
    }

    if (allocatedBlock) {
      // Update memory blocks
      setMemoryBlocks(prev => prev.map(block => 
        block.id === allocatedBlock.id 
          ? { ...block, status: 'occupied', processId: process.id, color: getProcessColor(process.id) }
          : block
      ));

      // Update process status
      setProcesses(prev => prev.map(p => 
        p.id === process.id ? { ...p, status: 'allocated' } : p
      ));

      // Record allocation
      setAllocationHistory(prev => [...prev, {
        process: process.id,
        block: allocatedBlock.id,
        method: allocationMethod,
        size: process.size,
        blockSize: allocatedBlock.size
      }]);

      setScore(prev => prev + 10);
      setXp(prev => prev + 5);
    }
  };

  const findFirstFit = (size) => {
    return memoryBlocks.find(block => 
      block.status === 'free' && block.size >= size
    );
  };

  const findBestFit = (size) => {
    const freeBlocks = memoryBlocks.filter(block => 
      block.status === 'free' && block.size >= size
    );
    
    if (freeBlocks.length === 0) return null;
    
    return freeBlocks.reduce((best, current) => 
      current.size < best.size ? current : best
    );
  };

  const findWorstFit = (size) => {
    const freeBlocks = memoryBlocks.filter(block => 
      block.status === 'free' && block.size >= size
    );
    
    if (freeBlocks.length === 0) return null;
    
    return freeBlocks.reduce((worst, current) => 
      current.size > worst.size ? current : worst
    );
  };

  const allocateWithPaging = (process) => {
    // Simulate paging by finding multiple small blocks
    const pageSize = 25;
    const pagesNeeded = Math.ceil(process.size / pageSize);
    const freeBlocks = memoryBlocks.filter(block => block.status === 'free');
    
    if (freeBlocks.length >= pagesNeeded) {
      return freeBlocks[0]; // Return first block for simplicity
    }
    return null;
  };

  const allocateWithSegmentation = (process) => {
    // Simulate segmentation by finding a block that can fit the entire process
    return findFirstFit(process.size);
  };

  const getProcessColor = (processId) => {
    const colors = ['bg-blue-200', 'bg-green-200', 'bg-purple-200', 'bg-yellow-200', 'bg-pink-200'];
    const index = processId.charCodeAt(1) % colors.length;
    return colors[index];
  };

  const startGame = () => {
    setGameState('playing');
    setIsPlaying(true);
    setCurrentStep(0);
    setScore(0);
    setXp(0);
    setAllocationHistory([]);
    setCurrentProcess(null);
    
    // Reset processes
    setProcesses(prev => prev.map(p => ({ ...p, status: 'waiting' })));
    
    // Reset memory blocks
    setMemoryBlocks(prev => prev.map(block => 
      block.status === 'occupied' 
        ? { ...block, status: 'free', processId: null, color: 'bg-gray-200' }
        : block
    ));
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
    setCurrentProcess(null);
    setAllocationHistory([]);
    setScore(0);
    setXp(0);
  };

  const endGame = () => {
    setIsPlaying(false);
    setGameState('result');
    
    // Award badges based on performance
    if (score > 40) {
      setBadges(prev => [...prev, '🏆 Memory Master']);
    }
    if (score > 20) {
      setBadges(prev => [...prev, '💎 Allocation Pro']);
    }
  };

  const calculateFragmentation = () => {
    const freeBlocks = memoryBlocks.filter(block => block.status === 'free');
    const totalFreeSize = freeBlocks.reduce((sum, block) => sum + block.size, 0);
    const largestFreeBlock = Math.max(...freeBlocks.map(block => block.size));
    
    return {
      totalFree: totalFreeSize,
      largestFree: largestFreeBlock,
      externalFragmentation: totalFreeSize - largestFreeBlock
    };
  };

  const renderSetupScreen = () => (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="space-y-6"
    >
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          🎮 Memory Management Algorithm Games
        </h2>
        <p className="text-xl text-gray-600">
          Choose an algorithm and experience memory allocation through interactive simulations!
        </p>
      </div>

      {/* Algorithm Selection */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {algorithms.map((algorithm) => {
          const Icon = algorithm.icon;
          return (
            <motion.button
              key={algorithm.id}
              onClick={() => setCurrentAlgorithm(algorithm.id)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`p-6 rounded-xl border-2 transition-all duration-200 text-left ${
                currentAlgorithm === algorithm.id
                  ? 'border-primary-500 bg-primary-50 shadow-lg'
                  : 'border-gray-200 bg-white hover:border-primary-300 hover:shadow-md'
              }`}
            >
              <div className="flex items-center space-x-3 mb-3">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                  currentAlgorithm === algorithm.id
                    ? 'bg-primary-500 text-white'
                    : 'bg-gray-100 text-gray-600'
                }`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">{algorithm.name}</h3>
                  <p className="text-sm text-gray-600">{algorithm.description}</p>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      <div className="text-center">
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          onClick={startGame}
          className={`bg-gradient-to-r ${algorithms.find(a => a.id === currentAlgorithm)?.color} text-white px-8 py-4 rounded-xl text-xl font-semibold hover:opacity-90 transition-all duration-200 shadow-lg hover:shadow-xl`}
        >
          <Play className="w-6 h-6 inline mr-2" />
          Start {algorithms.find(a => a.id === currentAlgorithm)?.name} Simulation
        </motion.button>
      </div>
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
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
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

      {/* Score and Progress */}
      <div className="flex justify-center space-x-8">
        <div className="bg-blue-100 px-6 py-3 rounded-lg">
          <div className="text-sm text-blue-600 font-medium">Score</div>
          <div className="text-2xl font-bold text-blue-700">{score}</div>
        </div>
        <div className="bg-green-100 px-6 py-3 rounded-lg">
          <div className="text-sm text-green-600 font-medium">XP Earned</div>
          <div className="text-2xl font-bold text-green-700">{xp}</div>
        </div>
        <div className="bg-purple-100 px-6 py-3 rounded-lg">
          <div className="text-sm text-purple-600 font-medium">Progress</div>
          <div className="text-2xl font-bold text-purple-700">{currentStep}/{processes.length}</div>
        </div>
      </div>

      {/* Current Process Display */}
      {currentProcess && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-yellow-200 p-6 rounded-xl text-center"
        >
          <h3 className="text-xl font-bold text-yellow-800 mb-2">Allocating Process</h3>
          <div className="text-4xl mb-2">{currentProcess.id}</div>
          <p className="text-gray-700">{currentProcess.name}</p>
          <div className="mt-3">
            <span className="text-lg font-semibold text-yellow-600">
              Size: {currentProcess.size} MB
            </span>
          </div>
        </motion.div>
      )}

      {/* Memory Visualization */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Memory Layout</h3>
        <div className="space-y-3">
          {memoryBlocks.map((block, index) => (
            <motion.div
              key={block.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`flex items-center justify-between p-4 rounded-lg border-2 ${
                block.status === 'occupied' ? 'border-blue-300' : 'border-gray-300'
              }`}
            >
              <div className="flex items-center space-x-4">
                <div className={`w-8 h-8 rounded-lg ${block.color} flex items-center justify-center`}>
                  {block.status === 'occupied' ? block.processId : 'F'}
                </div>
                <div>
                  <div className="font-semibold text-gray-800">
                    Block {block.id} ({block.size} MB)
                  </div>
                  <div className="text-sm text-gray-600">
                    {block.status === 'occupied' ? `Process ${block.processId}` : 'Free'}
                  </div>
                </div>
              </div>
              <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                block.status === 'occupied' 
                  ? 'bg-blue-100 text-blue-800' 
                  : 'bg-gray-100 text-gray-800'
              }`}>
                {block.status}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Process Queue */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Process Queue</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {processes.map((process, index) => (
            <motion.div
              key={process.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`p-4 rounded-lg border-2 ${
                process.status === 'allocated' 
                  ? 'border-green-300 bg-green-50' 
                  : 'border-gray-300 bg-gray-50'
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold text-gray-800">{process.id}</div>
                  <div className="text-sm text-gray-600">{process.name}</div>
                  <div className="text-sm text-gray-500">Size: {process.size} MB</div>
                </div>
                <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                  process.status === 'allocated' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {process.status === 'allocated' ? (
                    <span className="flex items-center">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Allocated
                    </span>
                  ) : (
                    <span className="flex items-center">
                      <Clock className="w-3 h-3 mr-1" />
                      Waiting
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Allocation History */}
      {allocationHistory.length > 0 && (
        <div className="bg-gray-50 p-4 rounded-lg">
          <h4 className="font-semibold text-gray-800 mb-2">Allocation History</h4>
          <div className="space-y-2">
            {allocationHistory.slice(-5).map((allocation, index) => (
              <div key={index} className="flex items-center justify-between text-sm">
                <span className="font-medium">{allocation.process}</span>
                <span className="text-gray-600">→</span>
                <span>Block {allocation.block}</span>
                <span className="text-gray-600">({allocation.method})</span>
                <span className="text-xs text-gray-500">
                  {allocation.size}MB in {allocation.blockSize}MB block
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const renderResultScreen = () => {
    const fragmentation = calculateFragmentation();
    
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center space-y-6"
      >
        <div className="w-32 h-32 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <Trophy className="w-16 h-16 text-white" />
        </div>
        
        <h2 className="text-3xl font-bold text-green-600">
          🎉 Simulation Complete!
        </h2>
        
        <p className="text-xl text-gray-700">
          You've successfully allocated all processes using{' '}
          <strong>{algorithms.find(a => a.id === currentAlgorithm)?.name}</strong>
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
              <span>Total Free Memory:</span>
              <span className="font-bold">{fragmentation.totalFree} MB</span>
            </div>
            <div className="flex justify-between">
              <span>Largest Free Block:</span>
              <span className="font-bold">{fragmentation.largestFree} MB</span>
            </div>
            <div className="flex justify-between">
              <span>External Fragmentation:</span>
              <span className="font-bold">{fragmentation.externalFragmentation} MB</span>
            </div>
          </div>
        </div>

        <div className="flex justify-center space-x-4">
          <button
            onClick={resetGame}
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold"
          >
            Try Another Algorithm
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
            🎮 Memory Management Algorithm Games
          </h1>
          <p className="text-xl text-gray-600">
            Experience different memory allocation strategies through interactive simulations
          </p>
        </motion.div>

        {/* Game Content */}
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

export default MemoryManagementSimulation;
