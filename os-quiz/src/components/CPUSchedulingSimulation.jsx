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
  Train,
  Scissors,
  Trophy,
  Target,
  Zap,
  ArrowRight,
  Car,
  Building,
  Bus
} from 'lucide-react';

const CPUSchedulingSimulation = () => {
  const [currentAlgorithm, setCurrentAlgorithm] = useState('fcfs');
  const [gameState, setGameState] = useState('setup'); // setup, playing, result
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [score, setScore] = useState(0);
  const [xp, setXp] = useState(0);
  const [badges, setBadges] = useState([]);
  const [timeQuantum, setTimeQuantum] = useState(2);

  // Sample processes for different algorithms
  const [processes, setProcesses] = useState([
    { id: 'P1', name: 'Process Alpha', arrivalTime: 0, burstTime: 6, priority: 3, remainingTime: 6, status: 'ready' },
    { id: 'P2', name: 'Process Beta', arrivalTime: 1, burstTime: 4, priority: 1, remainingTime: 4, status: 'ready' },
    { id: 'P3', name: 'Process Gamma', arrivalTime: 2, burstTime: 2, priority: 2, remainingTime: 2, status: 'ready' },
    { id: 'P4', name: 'Process Delta', arrivalTime: 3, burstTime: 8, priority: 4, remainingTime: 8, status: 'ready' }
  ]);

  const [executionHistory, setExecutionHistory] = useState([]);
  const [currentProcess, setCurrentProcess] = useState(null);
  const [readyQueue, setReadyQueue] = useState([]);
  const [completedProcesses, setCompletedProcesses] = useState([]);

  const algorithms = [
    { id: 'fcfs', name: 'FCFS (First Come First Serve)', icon: Train, description: 'Queue of trains at station - first in, first served' },
    { id: 'sjf', name: 'SJF (Shortest Job First)', icon: Scissors, description: 'Haircut salon - shortest haircut gets priority' },
    { id: 'srtf', name: 'SRTF (Shortest Remaining Time)', icon: Target, description: 'Race track - runners with less distance can cut in' },
    { id: 'priority', name: 'Priority Scheduling', icon: Users, description: 'Emergency room - highest priority patients first' },
    { id: 'rr', name: 'Round Robin', icon: Car, description: 'Merry-go-round - equal time slices for everyone' }
  ];

  useEffect(() => {
    if (isPlaying && gameState === 'playing') {
      const timer = setInterval(() => {
        setCurrentTime(prev => prev + 1);
        executeNextStep();
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [isPlaying, gameState, currentTime]);

  const executeNextStep = () => {
    switch (currentAlgorithm) {
      case 'fcfs':
        executeFCFS();
        break;
      case 'sjf':
        executeSJF();
        break;
      case 'srtf':
        executeSRTF();
        break;
      case 'priority':
        executePriority();
        break;
      case 'rr':
        executeRoundRobin();
        break;
      default:
        break;
    }
  };

  const executeFCFS = () => {
    // FCFS: Execute processes in arrival order
    const availableProcesses = processes.filter(p => 
      p.status === 'ready' && p.arrivalTime <= currentTime
    );

    if (availableProcesses.length > 0 && !currentProcess) {
      const nextProcess = availableProcesses[0];
      setCurrentProcess(nextProcess);
      setProcesses(prev => prev.map(p => 
        p.id === nextProcess.id ? { ...p, status: 'running' } : p
      ));
    }

    if (currentProcess) {
      setProcesses(prev => prev.map(p => 
        p.id === currentProcess.id ? { ...p, remainingTime: p.remainingTime - 1 } : p
      ));

      if (currentProcess.remainingTime <= 1) {
        // Process completed
        const completed = { ...currentProcess, completionTime: currentTime + 1 };
        setCompletedProcesses(prev => [...prev, completed]);
        setExecutionHistory(prev => [...prev, { time: currentTime, process: currentProcess.id, action: 'completed' }]);
        setCurrentProcess(null);
        setScore(prev => prev + 10);
        setXp(prev => prev + 5);
      }
    }

    // Check if all processes are completed
    if (completedProcesses.length === processes.length) {
      endGame();
    }
  };

  const executeSJF = () => {
    // SJF: Execute shortest job first among available processes
    const availableProcesses = processes.filter(p => 
      p.status === 'ready' && p.arrivalTime <= currentTime
    );

    if (availableProcesses.length > 0 && !currentProcess) {
      const nextProcess = availableProcesses.reduce((shortest, current) => 
        current.burstTime < shortest.burstTime ? current : shortest
      );
      setCurrentProcess(nextProcess);
      setProcesses(prev => prev.map(p => 
        p.id === nextProcess.id ? { ...p, status: 'running' } : p
      ));
    }

    if (currentProcess) {
      setProcesses(prev => prev.map(p => 
        p.id === currentProcess.id ? { ...p, remainingTime: p.remainingTime - 1 } : p
      ));

      if (currentProcess.remainingTime <= 1) {
        const completed = { ...currentProcess, completionTime: currentTime + 1 };
        setCompletedProcesses(prev => [...prev, completed]);
        setExecutionHistory(prev => [...prev, { time: currentTime, process: currentProcess.id, action: 'completed' }]);
        setCurrentProcess(null);
        setScore(prev => prev + 10);
        setXp(prev => prev + 5);
      }
    }
  };

  const executeSRTF = () => {
    // SRTF: Preemptive - can switch to shorter remaining time
    const availableProcesses = processes.filter(p => 
      p.status === 'ready' && p.arrivalTime <= currentTime
    );

    if (availableProcesses.length > 0) {
      const shortestRemaining = availableProcesses.reduce((shortest, current) => 
        current.remainingTime < shortest.remainingTime ? current : shortest
      );

      // Preempt current process if new one has shorter remaining time
      if (currentProcess && shortestRemaining.remainingTime < currentProcess.remainingTime) {
        setProcesses(prev => prev.map(p => 
          p.id === currentProcess.id ? { ...p, status: 'ready' } : p
        ));
        setCurrentProcess(shortestRemaining);
        setProcesses(prev => prev.map(p => 
          p.id === shortestRemaining.id ? { ...p, status: 'running' } : p
        ));
        setExecutionHistory(prev => [...prev, { time: currentTime, process: shortestRemaining.id, action: 'preempted' }]);
      } else if (!currentProcess) {
        setCurrentProcess(shortestRemaining);
        setProcesses(prev => prev.map(p => 
          p.id === shortestRemaining.id ? { ...p, status: 'running' } : p
        ));
      }
    }

    if (currentProcess) {
      setProcesses(prev => prev.map(p => 
        p.id === currentProcess.id ? { ...p, remainingTime: p.remainingTime - 1 } : p
      ));

      if (currentProcess.remainingTime <= 1) {
        const completed = { ...currentProcess, completionTime: currentTime + 1 };
        setCompletedProcesses(prev => [...prev, completed]);
        setExecutionHistory(prev => [...prev, { time: currentTime, process: currentProcess.id, action: 'completed' }]);
        setCurrentProcess(null);
        setScore(prev => prev + 10);
        setXp(prev => prev + 5);
      }
    }
  };

  const executePriority = () => {
    // Priority: Execute highest priority (lowest number) first
    const availableProcesses = processes.filter(p => 
      p.status === 'ready' && p.arrivalTime <= currentTime
    );

    if (availableProcesses.length > 0 && !currentProcess) {
      const highestPriority = availableProcesses.reduce((highest, current) => 
        current.priority < highest.priority ? current : highest
      );
      setCurrentProcess(highestPriority);
      setProcesses(prev => prev.map(p => 
        p.id === highestPriority.id ? { ...p, status: 'running' } : p
      ));
    }

    if (currentProcess) {
      setProcesses(prev => prev.map(p => 
        p.id === currentProcess.id ? { ...p, remainingTime: p.remainingTime - 1 } : p
      ));

      if (currentProcess.remainingTime <= 1) {
        const completed = { ...currentProcess, completionTime: currentTime + 1 };
        setCompletedProcesses(prev => [...prev, completed]);
        setExecutionHistory(prev => [...prev, { time: currentTime, process: currentProcess.id, action: 'completed' }]);
        setCurrentProcess(null);
        setScore(prev => prev + 10);
        setXp(prev => prev + 5);
      }
    }
  };

  const executeRoundRobin = () => {
    // Round Robin: Each process gets time quantum
    if (!currentProcess && readyQueue.length > 0) {
      const nextProcess = readyQueue[0];
      setCurrentProcess(nextProcess);
      setReadyQueue(prev => prev.slice(1));
      setProcesses(prev => prev.map(p => 
        p.id === nextProcess.id ? { ...p, status: 'running' } : p
      ));
    }

    if (currentProcess) {
      setProcesses(prev => prev.map(p => 
        p.id === currentProcess.id ? { ...p, remainingTime: p.remainingTime - 1 } : p
      ));

      // Check if time quantum expired or process completed
      if (currentProcess.remainingTime <= 1 || 
          (currentProcess.burstTime - currentProcess.remainingTime) % timeQuantum === 0) {
        
        if (currentProcess.remainingTime > 1) {
          // Process not completed, move to back of queue
          setReadyQueue(prev => [...prev, { ...currentProcess, remainingTime: currentProcess.remainingTime }]);
          setProcesses(prev => prev.map(p => 
            p.id === currentProcess.id ? { ...p, status: 'ready' } : p
          ));
        } else {
          // Process completed
          const completed = { ...currentProcess, completionTime: currentTime + 1 };
          setCompletedProcesses(prev => [...prev, completed]);
          setExecutionHistory(prev => [...prev, { time: currentTime, process: currentProcess.id, action: 'completed' }]);
          setScore(prev => prev + 10);
          setXp(prev => prev + 5);
        }
        setCurrentProcess(null);
      }
    }

    // Add newly arrived processes to ready queue
    const newArrivals = processes.filter(p => 
      p.arrivalTime === currentTime && p.status === 'ready'
    );
    if (newArrivals.length > 0) {
      setReadyQueue(prev => [...prev, ...newArrivals]);
    }
  };

  const startGame = () => {
    setGameState('playing');
    setIsPlaying(true);
    setCurrentTime(0);
    setScore(0);
    setXp(0);
    setExecutionHistory([]);
    setCompletedProcesses([]);
    setCurrentProcess(null);
    setReadyQueue([]);
    
    // Reset processes
    setProcesses(prev => prev.map(p => ({
      ...p,
      remainingTime: p.burstTime,
      status: 'ready'
    })));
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
    setCurrentTime(0);
    setCurrentProcess(null);
    setReadyQueue([]);
    setExecutionHistory([]);
    setCompletedProcesses([]);
    setScore(0);
    setXp(0);
  };

  const endGame = () => {
    setIsPlaying(false);
    setGameState('result');
    
    // Award badges based on performance
    if (score > 50) {
      setBadges(prev => [...prev, '🏆 CPU Master']);
    }
    if (score > 30) {
      setBadges(prev => [...prev, '💎 Scheduler Pro']);
    }
  };

  const calculateMetrics = () => {
    if (completedProcesses.length === 0) return { avgWaitingTime: 0, avgTurnaroundTime: 0 };
    
    const metrics = completedProcesses.map(process => {
      const turnaroundTime = process.completionTime - process.arrivalTime;
      const waitingTime = turnaroundTime - process.burstTime;
      return { turnaroundTime, waitingTime };
    });

    const avgWaitingTime = metrics.reduce((sum, m) => sum + m.waitingTime, 0) / metrics.length;
    const avgTurnaroundTime = metrics.reduce((sum, m) => sum + m.turnaroundTime, 0) / metrics.length;
    
    return { avgWaitingTime: Math.round(avgWaitingTime * 100) / 100, avgTurnaroundTime: Math.round(avgTurnaroundTime * 100) / 100 };
  };

  const renderSetupScreen = () => (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="space-y-6"
    >
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          🎮 CPU Scheduling Algorithm Games
        </h2>
        <p className="text-xl text-gray-600">
          Choose an algorithm and experience it through interactive simulations!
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

      {/* Time Quantum for Round Robin */}
      {currentAlgorithm === 'rr' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-blue-50 border-2 border-blue-200 p-4 rounded-lg"
        >
          <label className="block text-sm font-medium text-blue-800 mb-2">
            Set Time Quantum (Time Slice)
          </label>
          <div className="flex items-center space-x-4">
            <input
              type="range"
              min="1"
              max="5"
              value={timeQuantum}
              onChange={(e) => setTimeQuantum(parseInt(e.target.value))}
              className="flex-1"
            />
            <span className="text-lg font-bold text-blue-600">{timeQuantum}</span>
          </div>
        </motion.div>
      )}

      <div className="text-center">
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          onClick={startGame}
          className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-xl text-xl font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl"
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

      {/* Score and Time */}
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
          <div className="text-sm text-purple-600 font-medium">Time</div>
          <div className="text-2xl font-bold text-purple-700">{currentTime}s</div>
        </div>
      </div>

      {/* Current Process Display */}
      {currentProcess && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-gradient-to-r from-green-50 to-blue-50 border-2 border-green-200 p-6 rounded-xl text-center"
        >
          <h3 className="text-xl font-bold text-green-800 mb-2">Currently Executing</h3>
          <div className="text-4xl mb-2">{currentProcess.id}</div>
          <p className="text-gray-700">{currentProcess.name}</p>
          <div className="mt-3">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <motion.div
                className="bg-green-500 h-2 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${((currentProcess.burstTime - currentProcess.remainingTime) / currentProcess.burstTime) * 100}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
            <p className="text-sm text-gray-600 mt-1">
              {currentProcess.remainingTime}s remaining
            </p>
          </div>
        </motion.div>
      )}

      {/* Process Queue */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Process Queue</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b-2 border-gray-200">
                <th className="text-left py-3 px-4">Process</th>
                <th className="text-center py-3 px-4">Arrival</th>
                <th className="text-center py-3 px-4">Burst</th>
                <th className="text-center py-3 px-4">Priority</th>
                <th className="text-center py-3 px-4">Remaining</th>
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
                  className={`border-b border-gray-100 hover:bg-gray-50 ${
                    process.status === 'running' ? 'bg-green-50' : ''
                  }`}
                >
                  <td className="py-3 px-4">
                    <div className="font-semibold text-gray-800">{process.id}</div>
                    <div className="text-xs text-gray-500">{process.name}</div>
                  </td>
                  <td className="text-center py-3 px-4">{process.arrivalTime}s</td>
                  <td className="text-center py-3 px-4">{process.burstTime}s</td>
                  <td className="text-center py-3 px-4">{process.priority}</td>
                  <td className="text-center py-3 px-4">
                    <span className={`font-semibold ${
                      process.remainingTime === 0 ? 'text-green-600' : 'text-gray-600'
                    }`}>
                      {process.remainingTime}s
                    </span>
                  </td>
                  <td className="text-center py-3 px-4">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      process.status === 'running' ? 'bg-green-100 text-green-800' :
                      process.status === 'completed' ? 'bg-blue-100 text-blue-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {process.status === 'running' && <Clock className="w-3 h-3 mr-1" />}
                      {process.status === 'completed' && <CheckCircle className="w-3 h-3 mr-1" />}
                      {process.status === 'ready' && <Users className="w-3 h-3 mr-1" />}
                      {process.status}
                    </span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Ready Queue for Round Robin */}
      {currentAlgorithm === 'rr' && readyQueue.length > 0 && (
        <div className="bg-blue-50 border-2 border-blue-200 p-4 rounded-lg">
          <h4 className="font-semibold text-blue-800 mb-2">Ready Queue</h4>
          <div className="flex items-center space-x-2">
            {readyQueue.map((process, index) => (
              <React.Fragment key={process.id}>
                <span className="px-3 py-1 bg-blue-200 text-blue-800 rounded-full font-medium">
                  {process.id}
                </span>
                {index < readyQueue.length - 1 && (
                  <ArrowRight className="w-4 h-4 text-blue-600" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      )}

      {/* Execution History */}
      {executionHistory.length > 0 && (
        <div className="bg-gray-50 p-4 rounded-lg">
          <h4 className="font-semibold text-gray-800 mb-2">Execution History</h4>
          <div className="flex flex-wrap gap-2">
            {executionHistory.slice(-10).map((event, index) => (
              <span
                key={index}
                className={`px-2 py-1 rounded text-xs font-medium ${
                  event.action === 'completed' ? 'bg-green-200 text-green-800' :
                  event.action === 'preempted' ? 'bg-yellow-200 text-yellow-800' :
                  'bg-blue-200 text-blue-800'
                }`}
              >
                {event.time}s: {event.process} {event.action}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const renderResultScreen = () => {
    const metrics = calculateMetrics();
    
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
          You've successfully executed all processes using{' '}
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
              <span>Total Time:</span>
              <span className="font-bold">{currentTime}s</span>
            </div>
            <div className="flex justify-between">
              <span>Avg Waiting Time:</span>
              <span className="font-bold">{metrics.avgWaitingTime}s</span>
            </div>
            <div className="flex justify-between">
              <span>Avg Turnaround Time:</span>
              <span className="font-bold">{metrics.avgTurnaroundTime}s</span>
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
            🎮 CPU Scheduling Algorithm Games
          </h1>
          <p className="text-xl text-gray-600">
            Experience different CPU scheduling algorithms through interactive simulations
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

export default CPUSchedulingSimulation;
