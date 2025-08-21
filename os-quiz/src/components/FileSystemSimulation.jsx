import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play, Pause, RotateCcw, CheckCircle, XCircle, Clock,
  Users, Car, FileText, Link, Database, MapPin,
  Trophy, Target, Zap, ArrowRight, Home, File,
  Folder, HardDrive, ExternalLink
} from 'lucide-react';

const FileSystemSimulation = () => {
  const [currentAlgorithm, setCurrentAlgorithm] = useState('contiguous');
  const [gameState, setGameState] = useState('setup');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [score, setScore] = useState(0);
  const [xp, setXp] = useState(0);
  const [badges, setBadges] = useState([]);

  // File system state
  const [fileSystemState, setFileSystemState] = useState({
    disk: Array(100).fill(null), // 100 blocks
    files: [],
    currentFile: null,
    fragmentation: 0,
    allocationHistory: []
  });

  const algorithms = [
    {
      id: 'contiguous',
      name: 'Contiguous Allocation',
      icon: FileText,
      description: 'Movie stored in single reel - files occupy continuous blocks',
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 'linked',
      name: 'Linked Allocation',
      icon: Link,
      description: 'Treasure map with linked clues - pointers to next block',
      color: 'from-green-500 to-green-600'
    },
    {
      id: 'indexed',
      name: 'Indexed Allocation',
      icon: Database,
      description: 'Index card catalog pointing to file pieces',
      color: 'from-purple-500 to-purple-600'
    }
  ];

  useEffect(() => {
    if (isPlaying && gameState === 'playing') {
      const timer = setTimeout(() => {
        executeNextStep();
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [isPlaying, currentStep, gameState]);

  const executeNextStep = () => {
    setFileSystemState(prev => {
      const newState = { ...prev };
      
      switch (currentAlgorithm) {
        case 'contiguous':
          executeContiguousAllocation(newState);
          break;
        case 'linked':
          executeLinkedAllocation(newState);
          break;
        case 'indexed':
          executeIndexedAllocation(newState);
          break;
        default:
          break;
      }
      
      return newState;
    });
    
    setCurrentStep(prev => prev + 1);
  };

  const executeContiguousAllocation = (state) => {
    if (state.files.length < 5) {
      const fileName = `File${state.files.length + 1}`;
      const fileSize = Math.floor(Math.random() * 10) + 3; // 3-12 blocks
      
      // Find first fit
      let startBlock = -1;
      for (let i = 0; i <= state.disk.length - fileSize; i++) {
        let canFit = true;
        for (let j = 0; j < fileSize; j++) {
          if (state.disk[i + j] !== null) {
            canFit = false;
            break;
          }
        }
        if (canFit) {
          startBlock = i;
          break;
        }
      }
      
      if (startBlock !== -1) {
        // Allocate file
        const file = {
          name: fileName,
          size: fileSize,
          startBlock: startBlock,
          blocks: Array.from({ length: fileSize }, (_, i) => startBlock + i)
        };
        
        state.files.push(file);
        
        // Mark blocks as occupied
        for (let i = 0; i < fileSize; i++) {
          state.disk[startBlock + i] = fileName;
        }
        
        state.allocationHistory.push({
          action: 'allocated',
          file: fileName,
          blocks: file.blocks
        });
      }
    }
    
    // Calculate fragmentation
    state.fragmentation = calculateFragmentation(state.disk);
  };

  const executeLinkedAllocation = (state) => {
    if (state.files.length < 5) {
      const fileName = `File${state.files.length + 1}`;
      const fileSize = Math.floor(Math.random() * 8) + 2; // 2-9 blocks
      
      // Find available blocks
      const availableBlocks = [];
      for (let i = 0; i < state.disk.length; i++) {
        if (state.disk[i] === null) {
          availableBlocks.push(i);
        }
        if (availableBlocks.length >= fileSize) break;
      }
      
      if (availableBlocks.length >= fileSize) {
        // Allocate file with linked structure
        const file = {
          name: fileName,
          size: fileSize,
          startBlock: availableBlocks[0],
          blocks: availableBlocks.slice(0, fileSize)
        };
        
        state.files.push(file);
        
        // Mark blocks as occupied with linked structure
        for (let i = 0; i < fileSize; i++) {
          const blockIndex = availableBlocks[i];
          if (i === fileSize - 1) {
            state.disk[blockIndex] = { name: fileName, next: null }; // Last block
          } else {
            state.disk[blockIndex] = { name: fileName, next: availableBlocks[i + 1] };
          }
        }
        
        state.allocationHistory.push({
          action: 'allocated',
          file: fileName,
          blocks: file.blocks
        });
      }
    }
    
    // Calculate fragmentation
    state.fragmentation = calculateFragmentation(state.disk);
  };

  const executeIndexedAllocation = (state) => {
    if (state.files.length < 5) {
      const fileName = `File${state.files.length + 1}`;
      const fileSize = Math.floor(Math.random() * 6) + 2; // 2-7 blocks
      
      // Find available blocks for index block and data blocks
      const availableBlocks = [];
      for (let i = 0; i < state.disk.length; i++) {
        if (state.disk[i] === null) {
          availableBlocks.push(i);
        }
        if (availableBlocks.length >= fileSize + 1) break; // +1 for index block
      }
      
      if (availableBlocks.length >= fileSize + 1) {
        const indexBlock = availableBlocks[0];
        const dataBlocks = availableBlocks.slice(1, fileSize + 1);
        
        // Allocate file with indexed structure
        const file = {
          name: fileName,
          size: fileSize,
          indexBlock: indexBlock,
          dataBlocks: dataBlocks
        };
        
        state.files.push(file);
        
        // Create index block
        state.disk[indexBlock] = {
          type: 'index',
          fileName: fileName,
          dataBlocks: dataBlocks
        };
        
        // Mark data blocks as occupied
        dataBlocks.forEach(blockIndex => {
          state.disk[blockIndex] = { name: fileName, type: 'data' };
        });
        
        state.allocationHistory.push({
          action: 'allocated',
          file: fileName,
          indexBlock: indexBlock,
          dataBlocks: dataBlocks
        });
      }
    }
    
    // Calculate fragmentation
    state.fragmentation = calculateFragmentation(state.disk);
  };

  const calculateFragmentation = (disk) => {
    let totalFree = 0;
    let fragments = 0;
    let inFragment = false;
    
    for (let i = 0; i < disk.length; i++) {
      if (disk[i] === null) {
        totalFree++;
        if (!inFragment) {
          fragments++;
          inFragment = true;
        }
      } else {
        inFragment = false;
      }
    }
    
    return totalFree > 0 ? (fragments / totalFree) * 100 : 0;
  };

  const startGame = () => {
    setGameState('playing');
    setIsPlaying(true);
    setCurrentStep(0);
    setScore(0);
    
    // Reset file system state
    setFileSystemState({
      disk: Array(100).fill(null),
      files: [],
      currentFile: null,
      fragmentation: 0,
      allocationHistory: []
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
    const finalScore = Math.min(currentStep * 12, 100);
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
          🎮 File System Algorithm Games
        </h2>
        <p className="text-lg text-gray-600 mb-8">
          Learn about file allocation strategies through interactive simulations
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
            <p><strong>Files Allocated:</strong> {fileSystemState.files.length}</p>
            <p><strong>Fragmentation:</strong> {fileSystemState.fragmentation.toFixed(1)}%</p>
          </div>
        </div>

        <div className="bg-gray-50 p-6 rounded-lg">
          <h3 className="text-lg font-semibold mb-4">File System Visualization</h3>
          
          {/* Disk blocks visualization */}
          <div className="mb-4">
            <h4 className="font-medium mb-2">Disk Blocks (100 total)</h4>
            <div className="grid grid-cols-10 gap-1">
              {fileSystemState.disk.map((block, index) => (
                <div
                  key={index}
                  className={`w-6 h-6 text-xs flex items-center justify-center rounded border ${
                    block === null
                      ? 'bg-gray-200 border-gray-300'
                      : typeof block === 'string'
                      ? 'bg-blue-200 border-blue-400'
                      : block.type === 'index'
                      ? 'bg-purple-200 border-purple-400'
                      : 'bg-green-200 border-green-400'
                  }`}
                  title={`Block ${index}: ${block === null ? 'Free' : JSON.stringify(block)}`}
                >
                  {block === null ? '' : 
                   typeof block === 'string' ? block.charAt(0) :
                   block.type === 'index' ? 'I' : 'D'}
                </div>
              ))}
            </div>
          </div>
          
          {/* Files info */}
          <div className="space-y-2">
            <h4 className="font-medium">Allocated Files</h4>
            {fileSystemState.files.map((file, index) => (
              <div key={index} className="p-2 bg-blue-100 rounded text-sm">
                <div className="font-medium">{file.name}</div>
                <div className="text-xs text-gray-600">
                  Size: {file.size} blocks
                  {file.startBlock !== undefined && ` | Start: ${file.startBlock}`}
                  {file.indexBlock !== undefined && ` | Index: ${file.indexBlock}`}
                </div>
              </div>
            ))}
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
        <h3 className="text-xl font-semibold mb-4">File System Performance</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-green-600">{fileSystemState.files.length}</p>
            <p className="text-sm text-gray-600">Files Allocated</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-600">
              {fileSystemState.fragmentation.toFixed(1)}%
            </p>
            <p className="text-sm text-gray-600">Fragmentation</p>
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
            🎮 File System Algorithm Games
          </h1>
          <p className="text-xl text-gray-600">
            Experience different file allocation strategies through interactive simulations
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

export default FileSystemSimulation;
