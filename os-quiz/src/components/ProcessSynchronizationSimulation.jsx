import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play, Pause, RotateCcw, CheckCircle, XCircle, Clock,
  Users, Flag, Ticket, Package, BookOpen, Utensils,
  Trophy, Target, Zap, ArrowRight, Home, FileText,
  Lock, Unlock, AlertTriangle
} from 'lucide-react';

const ProcessSynchronizationSimulation = () => {
  const [currentAlgorithm, setCurrentAlgorithm] = useState('peterson');
  const [gameState, setGameState] = useState('setup');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [score, setScore] = useState(0);
  const [xp, setXp] = useState(0);
  const [badges, setBadges] = useState([]);

  // Algorithm-specific state
  const [petersonState, setPetersonState] = useState({
    flag: [false, false],
    turn: 0,
    process1: { id: 1, name: 'Process A', status: 'thinking', inCritical: false },
    process2: { id: 2, name: 'Process B', status: 'thinking', inCritical: false }
  });

  const [bakeryState, setBakeryState] = useState({
    processes: [
      { id: 1, name: 'Alice', ticket: 0, status: 'waiting', inCritical: false },
      { id: 2, name: 'Bob', ticket: 0, status: 'waiting', inCritical: false },
      { id: 3, name: 'Charlie', ticket: 0, status: 'waiting', inCritical: false }
    ],
    nextTicket: 1
  });

  const [producerConsumerState, setProducerConsumerState] = useState({
    buffer: [],
    maxSize: 5,
    producer: { status: 'producing', items: 0 },
    consumer: { status: 'consuming', items: 0 },
    semaphore: { mutex: 1, empty: 5, full: 0 }
  });

  const [readerWriterState, setReaderWriterState] = useState({
    readers: 0,
    writers: 0,
    currentWriter: null,
    queue: [],
    data: 'Shared Resource Data'
  });

  const [diningPhilosophersState, setDiningPhilosophersState] = useState({
    philosophers: [
      { id: 1, name: 'Aristotle', status: 'thinking', leftFork: null, rightFork: null },
      { id: 2, name: 'Plato', status: 'thinking', leftFork: null, rightFork: null },
      { id: 3, name: 'Socrates', status: 'thinking', leftFork: null, rightFork: null },
      { id: 4, name: 'Descartes', status: 'thinking', leftFork: null, rightFork: null },
      { id: 5, name: 'Nietzsche', status: 'thinking', leftFork: null, rightFork: null }
    ],
    forks: [true, true, true, true, true] // true = available
  });

  const algorithms = [
    {
      id: 'peterson',
      name: "Peterson's Algorithm",
      icon: Flag,
      description: 'Two kids fighting for a single swing - they set flags before entering',
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 'bakery',
      name: 'Bakery Algorithm',
      icon: Ticket,
      description: 'Bakery counter - each customer takes a numbered ticket',
      color: 'from-green-500 to-green-600'
    },
    {
      id: 'producer-consumer',
      name: 'Producer-Consumer Problem',
      icon: Package,
      description: 'Baker bakes bread → shelf → customers eat',
      color: 'from-orange-500 to-orange-600'
    },
    {
      id: 'reader-writer',
      name: 'Reader-Writer Problem',
      icon: BookOpen,
      description: 'Library - multiple readers, only one writer',
      color: 'from-purple-500 to-purple-600'
    },
    {
      id: 'dining-philosophers',
      name: 'Dining Philosophers Problem',
      icon: Utensils,
      description: 'Philosophers eating with shared chopsticks',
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
  }, [isPlaying, currentStep, gameState]);

  const executeNextStep = () => {
    switch (currentAlgorithm) {
      case 'peterson':
        executePetersonStep();
        break;
      case 'bakery':
        executeBakeryStep();
        break;
      case 'producer-consumer':
        executeProducerConsumerStep();
        break;
      case 'reader-writer':
        executeReaderWriterStep();
        break;
      case 'dining-philosophers':
        executeDiningPhilosophersStep();
        break;
      default:
        break;
    }
  };

  const executePetersonStep = () => {
    setPetersonState(prev => {
      const newState = { ...prev };
      
      // Simulate process behavior
      if (Math.random() > 0.5) {
        // Process 1 wants to enter critical section
        newState.flag[0] = true;
        newState.turn = 1;
        newState.process1.status = 'waiting';
        
        if (!newState.flag[1] || newState.turn === 0) {
          newState.process1.status = 'in critical section';
          newState.process1.inCritical = true;
        }
      } else {
        // Process 2 wants to enter critical section
        newState.flag[1] = true;
        newState.turn = 0;
        newState.process2.status = 'waiting';
        
        if (!newState.flag[0] || newState.turn === 1) {
          newState.process2.status = 'in critical section';
          newState.process2.inCritical = true;
        }
      }
      
      return newState;
    });
    
    setCurrentStep(prev => prev + 1);
  };

  const executeBakeryStep = () => {
    setBakeryState(prev => {
      const newState = { ...prev };
      const availableProcesses = newState.processes.filter(p => !p.inCritical);
      
      if (availableProcesses.length > 0) {
        const randomProcess = availableProcesses[Math.floor(Math.random() * availableProcesses.length)];
        const processIndex = newState.processes.findIndex(p => p.id === randomProcess.id);
        
        newState.processes[processIndex].ticket = newState.nextTicket;
        newState.nextTicket++;
        
        // Check if this process can enter critical section
        const canEnter = newState.processes.every(p => 
          p.id === randomProcess.id || p.ticket === 0 || p.ticket > randomProcess.ticket
        );
        
        if (canEnter) {
          newState.processes[processIndex].status = 'in critical section';
          newState.processes[processIndex].inCritical = true;
        }
      }
      
      return newState;
    });
    
    setCurrentStep(prev => prev + 1);
  };

  const executeProducerConsumerStep = () => {
    setProducerConsumerState(prev => {
      const newState = { ...prev };
      
      // Producer produces if buffer not full
      if (newState.buffer.length < newState.maxSize && Math.random() > 0.5) {
        newState.buffer.push(`Item ${Date.now()}`);
        newState.producer.items++;
        newState.semaphore.empty--;
        newState.semaphore.full++;
      }
      
      // Consumer consumes if buffer not empty
      if (newState.buffer.length > 0 && Math.random() > 0.5) {
        newState.buffer.shift();
        newState.consumer.items++;
        newState.semaphore.empty++;
        newState.semaphore.full--;
      }
      
      return newState;
    });
    
    setCurrentStep(prev => prev + 1);
  };

  const executeReaderWriterStep = () => {
    setReaderWriterState(prev => {
      const newState = { ...prev };
      
      // Simulate reader/writer requests
      if (Math.random() > 0.7) {
        if (newState.currentWriter === null && newState.readers === 0) {
          // Writer can enter
          newState.currentWriter = { id: Date.now(), name: 'Writer' };
        }
      } else if (Math.random() > 0.5) {
        if (newState.currentWriter === null) {
          // Reader can enter
          newState.readers++;
        }
      }
      
      // Simulate completion
      if (newState.currentWriter && Math.random() > 0.8) {
        newState.currentWriter = null;
      }
      if (newState.readers > 0 && Math.random() > 0.8) {
        newState.readers--;
      }
      
      return newState;
    });
    
    setCurrentStep(prev => prev + 1);
  };

  const executeDiningPhilosophersStep = () => {
    setDiningPhilosophersState(prev => {
      const newState = { ...prev };
      
      // Simulate philosopher behavior
      newState.philosophers.forEach((philosopher, index) => {
        if (philosopher.status === 'thinking' && Math.random() > 0.7) {
          // Try to pick up forks
          const leftForkIndex = index;
          const rightForkIndex = (index + 1) % 5;
          
          if (newState.forks[leftForkIndex] && newState.forks[rightForkIndex]) {
            newState.forks[leftForkIndex] = false;
            newState.forks[rightForkIndex] = false;
            newState.philosophers[index].leftFork = leftForkIndex;
            newState.philosophers[index].rightFork = rightForkIndex;
            newState.philosophers[index].status = 'eating';
          }
        } else if (philosopher.status === 'eating' && Math.random() > 0.8) {
          // Put down forks
          if (philosopher.leftFork !== null) {
            newState.forks[philosopher.leftFork] = true;
            newState.philosophers[index].leftFork = null;
          }
          if (philosopher.rightFork !== null) {
            newState.forks[philosopher.rightFork] = true;
            newState.philosophers[index].rightFork = null;
          }
          newState.philosophers[index].status = 'thinking';
        }
      });
      
      return newState;
    });
    
    setCurrentStep(prev => prev + 1);
  };

  const startGame = () => {
    setGameState('playing');
    setIsPlaying(true);
    setCurrentStep(0);
    setScore(0);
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
    
    // Reset algorithm states
    setPetersonState({
      flag: [false, false],
      turn: 0,
      process1: { id: 1, name: 'Process A', status: 'thinking', inCritical: false },
      process2: { id: 2, name: 'Process B', status: 'thinking', inCritical: false }
    });
    
    setBakeryState({
      processes: [
        { id: 1, name: 'Alice', ticket: 0, status: 'waiting', inCritical: false },
        { id: 2, name: 'Bob', ticket: 0, status: 'waiting', inCritical: false },
        { id: 3, name: 'Charlie', ticket: 0, status: 'waiting', inCritical: false }
      ],
      nextTicket: 1
    });
    
    setProducerConsumerState({
      buffer: [],
      maxSize: 5,
      producer: { status: 'producing', items: 0 },
      consumer: { status: 'consuming', items: 0 },
      semaphore: { mutex: 1, empty: 5, full: 0 }
    });
    
    setReaderWriterState({
      readers: 0,
      writers: 0,
      currentWriter: null,
      queue: [],
      data: 'Shared Resource Data'
    });
    
    setDiningPhilosophersState({
      philosophers: [
        { id: 1, name: 'Aristotle', status: 'thinking', leftFork: null, rightFork: null },
        { id: 2, name: 'Plato', status: 'thinking', leftFork: null, rightFork: null },
        { id: 3, name: 'Socrates', status: 'thinking', leftFork: null, rightFork: null },
        { id: 4, name: 'Descartes', status: 'thinking', leftFork: null, rightFork: null },
        { id: 5, name: 'Nietzsche', status: 'thinking', leftFork: null, rightFork: null }
      ],
      forks: [true, true, true, true, true]
    });
  };

  const endGame = () => {
    setIsPlaying(false);
    setGameState('result');
    
    // Calculate score based on algorithm performance
    let finalScore = 0;
    switch (currentAlgorithm) {
      case 'peterson':
        finalScore = Math.min(currentStep * 10, 100);
        break;
      case 'bakery':
        finalScore = Math.min(currentStep * 8, 100);
        break;
      case 'producer-consumer':
        finalScore = Math.min(currentStep * 12, 100);
        break;
      case 'reader-writer':
        finalScore = Math.min(currentStep * 10, 100);
        break;
      case 'dining-philosophers':
        finalScore = Math.min(currentStep * 15, 100);
        break;
      default:
        finalScore = 50;
    }
    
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
          🎮 Process Synchronization Games
        </h2>
        <p className="text-lg text-gray-600 mb-8">
          Learn about process synchronization through interactive simulations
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
          </div>
        </div>

        <div className="bg-gray-50 p-6 rounded-lg">
          <h3 className="text-lg font-semibold mb-4">Algorithm Visualization</h3>
          {currentAlgorithm === 'peterson' && renderPetersonVisualization()}
          {currentAlgorithm === 'bakery' && renderBakeryVisualization()}
          {currentAlgorithm === 'producer-consumer' && renderProducerConsumerVisualization()}
          {currentAlgorithm === 'reader-writer' && renderReaderWriterVisualization()}
          {currentAlgorithm === 'dining-philosophers' && renderDiningPhilosophersVisualization()}
        </div>
      </div>
    </motion.div>
  );

  const renderPetersonVisualization = () => (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div className={`p-3 rounded-lg ${petersonState.process1.inCritical ? 'bg-green-200' : 'bg-blue-200'}`}>
          <p className="font-semibold">{petersonState.process1.name}</p>
          <p className="text-sm">{petersonState.process1.status}</p>
          <p className="text-xs">Flag: {petersonState.flag[0] ? '🚩' : '⚪'}</p>
        </div>
        <div className="text-center">
          <p className="font-bold">Turn: {petersonState.turn}</p>
        </div>
        <div className={`p-3 rounded-lg ${petersonState.process2.inCritical ? 'bg-green-200' : 'bg-blue-200'}`}>
          <p className="font-semibold">{petersonState.process2.name}</p>
          <p className="text-sm">{petersonState.process2.status}</p>
          <p className="text-xs">Flag: {petersonState.flag[1] ? '🚩' : '⚪'}</p>
        </div>
      </div>
    </div>
  );

  const renderBakeryVisualization = () => (
    <div className="space-y-3">
      {bakeryState.processes.map((process) => (
        <div key={process.id} className={`p-3 rounded-lg ${process.inCritical ? 'bg-green-200' : 'bg-blue-200'}`}>
          <div className="flex justify-between items-center">
            <span className="font-semibold">{process.name}</span>
            <span className="text-sm">Ticket: {process.ticket}</span>
          </div>
          <p className="text-sm">{process.status}</p>
        </div>
      ))}
      <p className="text-center text-sm text-gray-600">Next Ticket: {bakeryState.nextTicket}</p>
    </div>
  );

  const renderProducerConsumerVisualization = () => (
    <div className="space-y-4">
      <div className="text-center">
        <h4 className="font-semibold mb-2">Buffer (Size: {producerConsumerState.maxSize})</h4>
        <div className="flex justify-center space-x-2">
          {producerConsumerState.buffer.map((item, index) => (
            <div key={index} className="w-8 h-8 bg-green-400 rounded flex items-center justify-center text-xs">
              {index + 1}
            </div>
          ))}
          {Array.from({ length: producerConsumerState.maxSize - producerConsumerState.buffer.length }).map((_, index) => (
            <div key={`empty-${index}`} className="w-8 h-8 bg-gray-300 rounded border-2 border-dashed border-gray-400"></div>
          ))}
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div className="text-center p-3 bg-blue-100 rounded">
          <p className="font-semibold">Producer</p>
          <p className="text-sm">Items: {producerConsumerState.producer.items}</p>
        </div>
        <div className="text-center p-3 bg-green-100 rounded">
          <p className="font-semibold">Consumer</p>
          <p className="text-sm">Items: {producerConsumerState.consumer.items}</p>
        </div>
      </div>
      
      <div className="text-center p-3 bg-gray-100 rounded">
        <p className="font-semibold">Semaphores</p>
        <p className="text-sm">Empty: {producerConsumerState.semaphore.empty} | Full: {producerConsumerState.semaphore.full}</p>
      </div>
    </div>
  );

  const renderReaderWriterVisualization = () => (
    <div className="space-y-4">
      <div className="text-center p-3 bg-blue-100 rounded">
        <p className="font-semibold">Shared Resource</p>
        <p className="text-sm">{readerWriterState.data}</p>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div className="text-center p-3 bg-green-100 rounded">
          <p className="font-semibold">Readers</p>
          <p className="text-2xl font-bold">{readerWriterState.readers}</p>
        </div>
        <div className="text-center p-3 bg-orange-100 rounded">
          <p className="font-semibold">Writers</p>
          <p className="text-2xl font-bold">{readerWriterState.currentWriter ? 1 : 0}</p>
        </div>
      </div>
      
      {readerWriterState.currentWriter && (
        <div className="text-center p-3 bg-red-100 rounded">
          <p className="font-semibold">Active Writer</p>
          <p className="text-sm">{readerWriterState.currentWriter.name}</p>
        </div>
      )}
    </div>
  );

  const renderDiningPhilosophersVisualization = () => (
    <div className="space-y-4">
      <div className="relative w-48 h-48 mx-auto">
        {/* Circular table */}
        <div className="absolute inset-0 bg-yellow-200 rounded-full border-4 border-yellow-400"></div>
        
        {/* Philosophers around the table */}
        {diningPhilosophersState.philosophers.map((philosopher, index) => {
          const angle = (index * 72 - 90) * (Math.PI / 180);
          const x = 96 + 80 * Math.cos(angle);
          const y = 96 + 80 * Math.sin(angle);
          
          return (
            <div
              key={philosopher.id}
              className={`absolute w-12 h-12 rounded-full flex items-center justify-center text-xs font-bold ${
                philosopher.status === 'eating' ? 'bg-green-400' : 'bg-blue-400'
              }`}
              style={{ left: x - 24, top: y - 24 }}
            >
              {philosopher.name.charAt(0)}
            </div>
          );
        })}
        
        {/* Forks between philosophers */}
        {diningPhilosophersState.forks.map((available, index) => {
          const angle = (index * 72 - 45) * (Math.PI / 180);
          const x = 96 + 60 * Math.cos(angle);
          const y = 96 + 60 * Math.sin(angle);
          
          return (
            <div
              key={index}
              className={`absolute w-4 h-4 ${available ? 'bg-gray-600' : 'bg-red-600'} rounded-full`}
              style={{ left: x - 2, top: y - 2 }}
            ></div>
          );
        })}
      </div>
      
      <div className="text-center">
        <p className="text-sm text-gray-600">
          Available Forks: {diningPhilosophersState.forks.filter(f => f).length}/5
        </p>
      </div>
    </div>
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
            🎮 Process Synchronization Algorithm Games
          </h1>
          <p className="text-xl text-gray-600">
            Experience different process synchronization strategies through interactive simulations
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

export default ProcessSynchronizationSimulation;
