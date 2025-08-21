import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Brain, 
  Play, 
  BookOpen, 
  Code, 
  Lightbulb, 
  Trophy,
  ArrowRight,
  Clock,
  Users,
  Shield,
  AlertTriangle,
  CheckCircle,
  HelpCircle,
  Info,
  Star
} from 'lucide-react';

const OSAlgorithms = () => {
  const [selectedAlgorithm, setSelectedAlgorithm] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [showHelp, setShowHelp] = useState(false);
  const detailsRef = useRef(null);

  useEffect(() => {
    if (selectedAlgorithm && detailsRef.current) {
      detailsRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [selectedAlgorithm]);

  const algorithms = [
    {
      id: 'bankers',
      name: "Banker's Algorithm",
      description: "Deadlock avoidance algorithm that ensures system safety",
      icon: Shield,
      difficulty: "Intermediate",
      category: "Process Management",
      timeComplexity: "O(n² × m)",
      spaceComplexity: "O(n × m)",
      estimatedTime: "10-15 min",
      bestFor: "Understanding resource allocation and deadlock prevention"
    },
    {
      id: 'cpu-scheduling',
      name: "CPU Scheduling Algorithms",
      description: "FCFS, SJF, SRTF, Priority, Round Robin scheduling strategies",
      icon: Clock,
      difficulty: "Beginner",
      category: "CPU Scheduling",
      timeComplexity: "O(n log n)",
      spaceComplexity: "O(n)",
      estimatedTime: "15-20 min",
      bestFor: "Learning process scheduling and performance analysis"
    },
    {
      id: 'memory-management',
      name: "Memory Management",
      description: "First Fit, Best Fit, Worst Fit, Paging, Segmentation",
      icon: Users,
      difficulty: "Intermediate",
      category: "Memory Management",
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      estimatedTime: "12-18 min",
      bestFor: "Understanding memory allocation strategies and fragmentation"
    },
    {
      id: 'process-synchronization',
      name: "Process Synchronization",
      description: "Peterson's, Bakery, Producer-Consumer, Reader-Writer, Dining Philosophers",
      icon: CheckCircle,
      difficulty: "Advanced",
      category: "Process Management",
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      estimatedTime: "20-25 min",
      bestFor: "Learning concurrent programming and synchronization primitives"
    },
    {
      id: 'deadlock',
      name: "Deadlock Algorithms",
      description: "Detection, Prevention, and Banker's Algorithm",
      icon: AlertTriangle,
      difficulty: "Intermediate",
      category: "Process Management",
      timeComplexity: "O(n² × m)",
      spaceComplexity: "O(n × m)",
      estimatedTime: "15-20 min",
      bestFor: "Understanding deadlock scenarios and prevention strategies"
    },
    {
      id: 'disk-scheduling',
      name: "Disk Scheduling",
      description: "FCFS, SSTF, SCAN, LOOK, C-SCAN, C-LOOK algorithms",
      icon: Clock,
      difficulty: "Beginner",
      category: "I/O Management",
      timeComplexity: "O(n log n)",
      spaceComplexity: "O(n)",
      estimatedTime: "10-15 min",
      bestFor: "Learning I/O optimization and disk access patterns"
    },
    {
      id: 'file-system',
      name: "File System Algorithms",
      description: "Contiguous, Linked, and Indexed allocation strategies",
      icon: BookOpen,
      difficulty: "Intermediate",
      category: "File Management",
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      estimatedTime: "12-18 min",
      bestFor: "Understanding file storage and retrieval mechanisms"
    },
    {
      id: 'page-replacement',
      name: "Page Replacement",
      description: "FIFO, LRU, Optimal, and Clock algorithms",
      icon: Users,
      difficulty: "Intermediate",
      category: "Memory Management",
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      estimatedTime: "15-20 min",
      bestFor: "Learning virtual memory management and page fault optimization"
    }
  ];

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-100 text-green-800';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'Advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'CPU Scheduling': return 'bg-blue-100 text-blue-800';
      case 'Memory Management': return 'bg-purple-100 text-purple-800';
      case 'Process Management': return 'bg-indigo-100 text-indigo-800';
      case 'I/O Management': return 'bg-orange-100 text-orange-800';
      case 'File Management': return 'bg-pink-100 text-pink-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const renderHelpSection = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 p-6 rounded-xl mb-8"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-blue-800 flex items-center">
          <HelpCircle className="w-6 h-6 mr-2" />
          How to Use This Section
        </h3>
        <button
          onClick={() => setShowHelp(!showHelp)}
          className="text-blue-600 hover:text-blue-800 transition-colors"
        >
          {showHelp ? 'Hide' : 'Show'} Details
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <div className="text-center p-4 bg-white rounded-lg border border-blue-200">
          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <BookOpen className="w-6 h-6 text-blue-600" />
          </div>
          <h4 className="font-semibold text-blue-800 mb-2">1. Learn</h4>
          <p className="text-sm text-blue-700">Read algorithm explanations and examples</p>
        </div>
        
        <div className="text-center p-4 bg-white rounded-lg border border-blue-200">
          <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <Play className="w-6 h-6 text-green-600" />
          </div>
          <h4 className="font-semibold text-green-800 mb-2">2. Practice</h4>
          <p className="text-sm text-green-700">Try interactive simulations</p>
        </div>
        
        <div className="text-center p-4 bg-white rounded-lg border border-blue-200">
          <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <Trophy className="w-6 h-6 text-purple-600" />
          </div>
          <h4 className="font-semibold text-purple-800 mb-2">3. Master</h4>
          <p className="text-sm text-purple-700">Earn XP and badges</p>
        </div>
      </div>

      {showHelp && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="space-y-4"
        >
          <div className="bg-white p-4 rounded-lg border border-blue-200">
            <h4 className="font-semibold text-blue-800 mb-2">💡 Pro Tips:</h4>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• Start with Beginner algorithms if you're new to OS concepts</li>
              <li>• Use the Overview tab to understand the theory before simulation</li>
              <li>• Try different parameters in simulations to see how they affect performance</li>
              <li>• Check the Examples tab for step-by-step walkthroughs</li>
              <li>• Earn badges by completing simulations with high scores</li>
            </ul>
          </div>
          
          <div className="bg-white p-4 rounded-lg border border-blue-200">
            <h4 className="font-semibold text-blue-800 mb-2">🎯 Learning Path:</h4>
            <div className="text-sm text-blue-700">
              <p className="mb-2"><strong>Beginner:</strong> CPU Scheduling → Disk Scheduling</p>
              <p className="mb-2"><strong>Intermediate:</strong> Memory Management → File System → Page Replacement</p>
              <p><strong>Advanced:</strong> Process Synchronization → Deadlock Algorithms</p>
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );

  const renderAlgorithmCard = (algorithm) => {
    const Icon = algorithm.icon;
    return (
      <motion.div
        key={algorithm.id}
        whileHover={{ scale: 1.02, y: -5 }}
        whileTap={{ scale: 0.98 }}
        className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-primary-200"
      >
        <div className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-primary-600 rounded-lg flex items-center justify-center">
                <Icon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-800">{algorithm.name}</h3>
                <p className="text-sm text-gray-600">{algorithm.description}</p>
              </div>
            </div>
            <div className="flex flex-col items-end space-y-2">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(algorithm.difficulty)}`}>
                {algorithm.difficulty}
              </span>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(algorithm.category)}`}>
                {algorithm.category}
              </span>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
            <div>
              <span className="text-gray-500">Time Complexity:</span>
              <div className="font-mono text-gray-700">{algorithm.timeComplexity}</div>
            </div>
            <div>
              <span className="text-gray-500">Space Complexity:</span>
              <div className="font-mono text-gray-700">{algorithm.spaceComplexity}</div>
            </div>
          </div>
          
          <div className="space-y-2 mb-4">
            <div className="flex items-center text-sm text-gray-600">
              <Clock className="w-4 h-4 mr-2" />
              <span>Estimated Time: <strong>{algorithm.estimatedTime}</strong></span>
            </div>
            <div className="flex items-center text-sm text-gray-600">
              <Star className="w-4 h-4 mr-2" />
              <span>Best For: {algorithm.bestFor}</span>
            </div>
          </div>
          
          <div className="flex space-x-2">
            <button
              onClick={() => { setSelectedAlgorithm(algorithm); setActiveTab('overview'); }}
              className="flex-1 bg-primary-500 hover:bg-primary-600 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center justify-center"
            >
              <Info className="w-4 h-4 mr-2" />
              Learn More
            </button>
            <Link to={`/${algorithm.id === 'bankers' ? 'bankers-simulation' : 
                           algorithm.id === 'cpu-scheduling' ? 'cpu-scheduling' :
                           algorithm.id === 'memory-management' ? 'memory-management' :
                           algorithm.id === 'process-synchronization' ? 'process-synchronization' :
                           algorithm.id === 'deadlock' ? 'deadlock-simulation' :
                           algorithm.id === 'disk-scheduling' ? 'disk-scheduling' :
                           algorithm.id === 'file-system' ? 'file-system' :
                           'page-replacement'}`} 
                  className="flex-1 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center justify-center">
              <Play className="w-4 h-4 mr-2" />
              Try It
            </Link>
          </div>
        </div>
      </motion.div>
    );
  };

  const renderAlgorithmDetails = (algorithm) => {
    if (!algorithm) return null;

    const tabs = [
      { id: 'overview', label: 'Overview', icon: BookOpen },
      { id: 'example', label: 'Example', icon: Lightbulb },
      { id: 'simulation', label: 'Simulation', icon: Play },
      { id: 'quiz', label: 'Quiz', icon: Trophy }
    ];

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-xl shadow-lg p-6"
      >
        {/* Algorithm Header */}
        <div className="flex items-center space-x-4 mb-6">
          <div className="w-16 h-16 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center">
            <algorithm.icon className="w-8 h-8 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-800">{algorithm.name}</h2>
            <p className="text-gray-600">{algorithm.description}</p>
            <div className="flex items-center space-x-4 mt-2">
              <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium">
                {algorithm.category}
              </span>
              <span className="px-3 py-1 bg-secondary-100 text-secondary-700 rounded-full text-sm font-medium">
                {algorithm.difficulty}
              </span>
            </div>
          </div>
        </div>

        {/* Complexity Info */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-gray-50 p-4 rounded-lg">
            <div className="text-sm text-gray-600 font-medium">Time Complexity</div>
            <div className="text-lg font-mono text-primary-600">{algorithm.timeComplexity}</div>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg">
            <div className="text-sm text-gray-600 font-medium">Space Complexity</div>
            <div className="text-lg font-mono text-secondary-600">{algorithm.spaceComplexity}</div>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200 mb-6">
          <nav className="flex space-x-8">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 py-2 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                    activeTab === tab.id
                      ? 'border-primary-500 text-primary-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Tab Content */}
        <div className="min-h-[400px]">
          {activeTab === 'overview' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-4"
            >
              <h3 className="text-xl font-semibold text-gray-800">Algorithm Overview</h3>
              {algorithm.id === 'bankers' && (
                <div className="space-y-4">
                  <p className="text-gray-700 leading-relaxed">
                    The Banker's Algorithm is a resource allocation and deadlock avoidance algorithm developed by Edsger Dijkstra. 
                    It tests for safety by simulating the allocation of predetermined maximum possible amounts of all resources, 
                    and then makes a "safe-state" check to test for possible deadlock conditions for all other pending activities.
                  </p>
                  <div className="bg-blue-50 border-l-4 border-blue-400 p-4">
                    <div className="flex">
                      <div className="flex-shrink-0">
                        <Lightbulb className="h-5 w-5 text-blue-400" />
                      </div>
                      <div className="ml-3">
                        <p className="text-sm text-blue-700">
                          <strong>Key Concept:</strong> The algorithm ensures that the system can always satisfy the resource needs 
                          of at least one process, preventing deadlock situations.
                        </p>
                      </div>
                    </div>
                  </div>
                  <h4 className="text-lg font-semibold text-gray-800 mt-6">How It Works</h4>
                  <ol className="list-decimal list-inside space-y-2 text-gray-700">
                    <li>Calculate the need matrix (Max - Allocation)</li>
                    <li>Check if available resources can satisfy any process's need</li>
                    <li>If yes, allocate resources and mark process as complete</li>
                    <li>Repeat until all processes are complete or deadlock is detected</li>
                  </ol>
                </div>
              )}
              {algorithm.id === 'round-robin' && (
                <div className="space-y-4">
                  <p className="text-gray-700 leading-relaxed">
                    Round Robin is a CPU scheduling algorithm where each process gets a fixed time slice (quantum) to execute. 
                    If a process doesn't complete within its time slice, it's moved to the back of the ready queue.
                  </p>
                  <div className="bg-green-50 border-l-4 border-green-400 p-4">
                    <div className="flex">
                      <div className="flex-shrink-0">
                        <Lightbulb className="h-5 w-5 text-green-400" />
                      </div>
                      <div className="ml-3">
                        <p className="text-sm text-green-700">
                          <strong>Key Concept:</strong> Fair scheduling that prevents starvation by giving each process equal priority.
                        </p>
                      </div>
                    </div>
                  </div>
                  <h4 className="text-lg font-semibold text-gray-800 mt-6">How It Works</h4>
                  <ol className="list-decimal list-inside space-y-2 text-gray-700">
                    <li>Processes are arranged in a circular queue</li>
                    <li>Each process gets a fixed time quantum to execute</li>
                    <li>If process completes within quantum, it's removed from queue</li>
                    <li>If process doesn't complete, it's moved to the end of queue</li>
                    <li>CPU continues with the next process in the queue</li>
                  </ol>
                </div>
              )}
              
              {algorithm.id === 'fifo' && (
                <div className="space-y-4">
                  <p className="text-gray-700 leading-relaxed">
                    FIFO (First In First Out) is a simple page replacement algorithm where the oldest page in memory 
                    is replaced when a new page needs to be loaded.
                  </p>
                  <div className="bg-orange-50 border-l-4 border-orange-400 p-4">
                    <div className="flex">
                      <div className="flex-shrink-0">
                        <Lightbulb className="h-5 w-5 text-orange-400" />
                      </div>
                      <div className="ml-3">
                        <p className="text-sm text-orange-700">
                          <strong>Key Concept:</strong> Simple and predictable, but may not always be optimal for performance.
                        </p>
                      </div>
                    </div>
                  </div>
                  <h4 className="text-lg font-semibold text-gray-800 mt-6">How It Works</h4>
                  <ol className="list-decimal list-inside space-y-2 text-gray-700">
                    <li>Pages are loaded into memory in order of arrival</li>
                    <li>When memory is full and a new page is needed</li>
                    <li>The page that has been in memory longest is removed</li>
                    <li>New page is loaded into the freed space</li>
                  </ol>
                </div>
              )}
              
              {algorithm.id === 'dijkstra' && (
                <div className="space-y-4">
                  <p className="text-gray-700 leading-relaxed">
                    Dijkstra's Algorithm finds the shortest path between nodes in a graph. In OS context, it's used for 
                    resource allocation and finding optimal paths for process scheduling.
                  </p>
                  <div className="bg-purple-50 border-l-4 border-purple-400 p-4">
                    <div className="flex">
                      <div className="flex-shrink-0">
                        <Lightbulb className="h-5 w-5 text-purple-400" />
                      </div>
                      <div className="ml-3">
                        <p className="text-sm text-purple-700">
                          <strong>Key Concept:</strong> Guarantees the shortest path by exploring all possible routes systematically.
                        </p>
                      </div>
                    </div>
                  </div>
                  <h4 className="text-lg font-semibold text-gray-800 mt-6">How It Works</h4>
                  <ol className="list-decimal list-inside space-y-2 text-gray-700">
                    <li>Start with source node, set distance to 0, others to infinity</li>
                    <li>Select unvisited node with minimum distance</li>
                    <li>Mark selected node as visited</li>
                    <li>Update distances to neighboring nodes if shorter path found</li>
                    <li>Repeat until all nodes are visited</li>
                  </ol>
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'example' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-4"
            >
              <h3 className="text-xl font-semibold text-gray-800">Step-by-Step Example</h3>
              {algorithm.id === 'bankers' && (
                <div className="space-y-4">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-800 mb-3">Example Scenario</h4>
                    <p className="text-gray-700 mb-4">
                      Consider a system with 3 processes (P0, P1, P2) and 3 resources (A, B, C):
                    </p>
                    <div className="grid grid-cols-4 gap-4 text-sm">
                      <div className="font-semibold">Process</div>
                      <div className="font-semibold">Max</div>
                      <div className="font-semibold">Allocation</div>
                      <div className="font-semibold">Need</div>
                      <div>P0</div>
                      <div>7 5 3</div>
                      <div>0 1 0</div>
                      <div>7 4 3</div>
                      <div>P1</div>
                      <div>3 2 2</div>
                      <div>2 0 0</div>
                      <div>1 2 2</div>
                      <div>P2</div>
                      <div>9 0 2</div>
                      <div>3 0 2</div>
                      <div>6 0 0</div>
                    </div>
                    <div className="mt-4 p-3 bg-blue-100 rounded">
                      <strong>Available Resources:</strong> 3 3 2
                    </div>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-800 mb-3">Safe Sequence Found</h4>
                    <p className="text-gray-700">
                      The system is in a safe state. One possible safe sequence is: <strong>P1 → P0 → P2</strong>
                    </p>
                  </div>
                </div>
              )}
              
              {algorithm.id === 'round-robin' && (
                <div className="space-y-4">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-800 mb-3">Example Scenario</h4>
                    <p className="text-gray-700 mb-4">
                      Consider 4 processes with burst times and a time quantum of 2:
                    </p>
                    <div className="grid grid-cols-3 gap-4 text-sm mb-4">
                      <div className="font-semibold">Process</div>
                      <div className="font-semibold">Burst Time</div>
                      <div className="font-semibold">Arrival Time</div>
                      <div>P1</div>
                      <div>5</div>
                      <div>0</div>
                      <div>P2</div>
                      <div>4</div>
                      <div>1</div>
                      <div>P3</div>
                      <div>2</div>
                      <div>2</div>
                      <div>P4</div>
                      <div>1</div>
                      <div>3</div>
                    </div>
                    <div className="bg-blue-50 p-3 rounded">
                      <strong>Execution Order:</strong> P1(2) → P2(2) → P3(2) → P4(1) → P1(2) → P2(2) → P1(1)
                    </div>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-800 mb-3">Key Benefits</h4>
                    <ul className="text-gray-700 space-y-1">
                      <li>• No starvation - every process gets CPU time</li>
                      <li>• Fair scheduling - equal priority for all processes</li>
                      <li>• Predictable response time</li>
                    </ul>
                  </div>
                </div>
              )}
              
              {algorithm.id === 'fifo' && (
                <div className="space-y-4">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-800 mb-3">Example Scenario</h4>
                    <p className="text-gray-700 mb-4">
                      Consider a memory with 3 frames and page reference string: 1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5
                    </p>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-gray-300">
                            <th className="text-left py-2">Reference</th>
                            <th className="text-center py-2">Frame 1</th>
                            <th className="text-center py-2">Frame 2</th>
                            <th className="text-center py-2">Frame 3</th>
                            <th className="text-center py-2">Page Fault</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-b border-gray-200">
                            <td className="py-2">1</td>
                            <td className="text-center py-2">1</td>
                            <td className="text-center py-2">-</td>
                            <td className="text-center py-2">-</td>
                            <td className="text-center py-2 text-red-600">Yes</td>
                          </tr>
                          <tr className="border-b border-gray-200">
                            <td className="py-2">2</td>
                            <td className="text-center py-2">1</td>
                            <td className="text-center py-2">2</td>
                            <td className="text-center py-2">-</td>
                            <td className="text-center py-2 text-red-600">Yes</td>
                          </tr>
                          <tr className="border-b border-gray-200">
                            <td className="py-2">3</td>
                            <td className="text-center py-2">1</td>
                            <td className="text-center py-2">2</td>
                            <td className="text-center py-2">3</td>
                            <td className="text-center py-2 text-red-600">Yes</td>
                          </tr>
                          <tr className="border-b border-gray-200">
                            <td className="py-2">4</td>
                            <td className="text-center py-2">4</td>
                            <td className="text-center py-2">2</td>
                            <td className="text-center py-2">3</td>
                            <td className="text-center py-2 text-red-600">Yes</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                  <div className="bg-orange-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-800 mb-3">Performance Analysis</h4>
                    <p className="text-gray-700">
                      <strong>Page Faults:</strong> 12 total, <strong>Hit Ratio:</strong> 0%<br/>
                      <strong>Advantage:</strong> Simple implementation<br/>
                      <strong>Disadvantage:</strong> Poor performance with certain access patterns
                    </p>
                  </div>
                  
                  {/* Memory Management Simulation Link */}
                  <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-lg">
                    <div className="flex">
                      <div className="flex-shrink-0">
                        <Play className="h-5 w-5 text-blue-400" />
                      </div>
                      <div className="ml-3">
                        <p className="text-sm text-blue-700">
                          <strong>Ready to play?</strong> Experience memory management algorithms through interactive simulations 
                          including First Fit, Best Fit, Worst Fit, Paging, and Segmentation.
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-r from-orange-50 to-red-50 border-2 border-orange-200 p-6 rounded-xl">
                    <h4 className="text-lg font-semibold text-orange-800 mb-4">🎮 Memory Management Mini-Games</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                          <span className="text-sm text-orange-700">First Fit: Parking lot allocation</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                          <span className="text-sm text-orange-700">Best Fit: Suitcase packing</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                          <span className="text-sm text-orange-700">Worst Fit: Spread out strategy</span>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                          <span className="text-sm text-red-700">Paging: Bookshelf organization</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                          <span className="text-sm text-red-700">Segmentation: City map layout</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                          <span className="text-sm text-red-700">Fragmentation analysis</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-center">
                      <button 
                        onClick={() => window.open('/memory-management', '_blank')}
                        className="bg-gradient-to-r from-orange-500 to-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-red-700 transition-all duration-200 shadow-lg hover:shadow-xl"
                      >
                        <Play className="w-5 h-5 inline mr-2" />
                        Launch Memory Management Games
                      </button>
                    </div>
                  </div>
                </div>
              )}
              
              {algorithm.id === 'dijkstra' && (
                <div className="space-y-4">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-800 mb-3">Example Scenario</h4>
                    <p className="text-gray-700 mb-4">
                      Find shortest path from node A to all other nodes in the graph:
                    </p>
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <h5 className="font-semibold text-gray-800 mb-2">Graph Representation</h5>
                        <div className="text-sm text-gray-600 space-y-1">
                          <div>A → B (weight: 4)</div>
                          <div>A → C (weight: 2)</div>
                          <div>B → C (weight: 1)</div>
                          <div>B → D (weight: 5)</div>
                          <div>C → D (weight: 8)</div>
                          <div>C → E (weight: 10)</div>
                          <div>D → E (weight: 2)</div>
                        </div>
                      </div>
                      <div>
                        <h5 className="font-semibold text-gray-800 mb-2">Shortest Paths</h5>
                        <div className="text-sm text-gray-600 space-y-1">
                          <div>A → A: 0</div>
                          <div>A → B: 4</div>
                          <div>A → C: 2</div>
                          <div>A → D: 9 (A→C→B→D)</div>
                          <div>A → E: 11 (A→C→B→D→E)</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-800 mb-3">Algorithm Steps</h4>
                    <ol className="text-gray-700 text-sm space-y-1 list-decimal list-inside">
                      <li>Initialize distances: A=0, others=∞</li>
                      <li>Select A (min distance), mark visited</li>
                      <li>Update neighbors: B=4, C=2</li>
                      <li>Select C (min distance), mark visited</li>
                      <li>Update neighbors: D=10, E=12</li>
                      <li>Continue until all nodes visited</li>
                    </ol>
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'simulation' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-4"
            >
              <h3 className="text-xl font-semibold text-gray-800">Interactive Simulation</h3>
              {algorithm.id === 'bankers' && (
                <div className="space-y-4">
                  <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-lg">
                    <div className="flex">
                      <div className="flex-shrink-0">
                        <Play className="h-5 w-5 text-blue-400" />
                      </div>
                      <div className="ml-3">
                        <p className="text-sm text-blue-700">
                          <strong>Ready to play?</strong> Experience the Banker's Algorithm through an interactive simulation 
                          where you'll manage resource allocation and avoid deadlock situations.
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-r from-purple-50 to-blue-50 border-2 border-purple-200 p-6 rounded-xl">
                    <h4 className="text-lg font-semibold text-purple-800 mb-4">🎮 Banker's Algorithm Mini-Game</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                          <span className="text-sm text-purple-700">Role-play as a Bank Manager</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                          <span className="text-sm text-purple-700">Make loan approval decisions</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                          <span className="text-sm text-purple-700">Avoid system deadlock</span>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                          <span className="text-sm text-blue-700">Earn XP and badges</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                          <span className="text-sm text-blue-700">Real-time feedback</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                          <span className="text-sm text-blue-700">Visual state tracking</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-center">
                      <button 
                        onClick={() => window.open('/bankers-simulation', '_blank')}
                        className="bg-gradient-to-r from-purple-500 to-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-purple-600 hover:to-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl"
                      >
                        <Play className="w-5 h-5 inline mr-2" />
                        Launch Simulation
                      </button>
                    </div>
                  </div>
                </div>
              )}
              
              {algorithm.id === 'round-robin' && (
                <div className="space-y-4">
                  <div className="bg-green-50 border-l-4 border-green-400 p-4 rounded-lg">
                    <div className="flex">
                      <div className="flex-shrink-0">
                        <Play className="h-5 w-5 text-green-400" />
                      </div>
                      <div className="ml-3">
                        <p className="text-sm text-green-700">
                          <strong>Ready to play?</strong> Experience CPU scheduling algorithms through interactive simulations 
                          including Round Robin, FCFS, SJF, SRTF, and Priority scheduling.
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-r from-green-50 to-blue-50 border-2 border-green-200 p-6 rounded-xl">
                    <h4 className="text-lg font-semibold text-green-800 mb-4">🎮 CPU Scheduling Mini-Games</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                          <span className="text-sm text-green-700">FCFS: Train station queue</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                          <span className="text-sm text-green-700">SJF: Haircut salon priority</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                          <span className="text-sm text-green-700">Round Robin: Merry-go-round</span>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                          <span className="text-sm text-blue-700">Real-time execution</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                          <span className="text-sm text-blue-700">Performance metrics</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                          <span className="text-sm text-blue-700">XP and badges</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-center">
                      <button 
                        onClick={() => window.open('/cpu-scheduling', '_blank')}
                        className="bg-gradient-to-r from-green-500 to-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-green-600 hover:to-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl"
                      >
                        <Play className="w-5 h-5 inline mr-2" />
                        Launch CPU Scheduling Games
                      </button>
                    </div>
                  </div>
                </div>
              )}
              
              {algorithm.id === 'bankers' && (
                <div className="text-center py-8">
                  <Link to="/bankers-simulation" className="inline-block">
                    <button className="bg-primary-500 hover:bg-primary-600 text-white px-8 py-3 rounded-lg font-medium transition-colors duration-200 flex items-center mx-auto">
                      <Play className="w-5 h-5 mr-2" />
                      Try Banker's Algorithm Simulation
                    </button>
                  </Link>
                </div>
              )}
              
              {algorithm.id === 'cpu-scheduling' && (
                <div className="text-center py-8">
                  <Link to="/cpu-scheduling" className="inline-block">
                    <button className="bg-primary-500 hover:bg-primary-600 text-white px-8 py-3 rounded-lg font-medium transition-colors duration-200 flex items-center mx-auto">
                      <Play className="w-5 h-5 mr-2" />
                      Try CPU Scheduling Simulation
                    </button>
                  </Link>
                </div>
              )}
              
              {algorithm.id === 'memory-management' && (
                <div className="text-center py-8">
                  <Link to="/memory-management" className="inline-block">
                    <button className="bg-primary-500 hover:bg-primary-600 text-white px-8 py-3 rounded-lg font-medium transition-colors duration-200 flex items-center mx-auto">
                      <Play className="w-5 h-5 mr-2" />
                      Try Memory Management Simulation
                    </button>
                  </Link>
                </div>
              )}
              
              {algorithm.id === 'process-synchronization' && (
                <div className="text-center py-8">
                  <Link to="/process-synchronization" className="inline-block">
                    <button className="bg-primary-500 hover:bg-primary-600 text-white px-8 py-3 rounded-lg font-medium transition-colors duration-200 flex items-center mx-auto">
                      <Play className="w-5 h-5 mr-2" />
                      Try Process Synchronization Simulation
                    </button>
                  </Link>
                </div>
              )}
              
              {algorithm.id === 'deadlock' && (
                <div className="text-center py-8">
                  <Link to="/deadlock-simulation" className="inline-block">
                    <button className="bg-primary-500 hover:bg-primary-600 text-white px-8 py-3 rounded-lg font-medium transition-colors duration-200 flex items-center mx-auto">
                      <Play className="w-5 h-5 mr-2" />
                      Try Deadlock Simulation
                    </button>
                  </Link>
                </div>
              )}
              
              {algorithm.id === 'disk-scheduling' && (
                <div className="text-center py-8">
                  <Link to="/disk-scheduling" className="inline-block">
                    <button className="bg-primary-500 hover:bg-primary-600 text-white px-8 py-3 rounded-lg font-medium transition-colors duration-200 flex items-center mx-auto">
                      <Play className="w-5 h-5 mr-2" />
                      Try Disk Scheduling Simulation
                    </button>
                  </Link>
                </div>
              )}
              
              {algorithm.id === 'file-system' && (
                <div className="text-center py-8">
                  <Link to="/file-system" className="inline-block">
                    <button className="bg-primary-500 hover:bg-primary-600 text-white px-8 py-3 rounded-lg font-medium transition-colors duration-200 flex items-center mx-auto">
                      <Play className="w-5 h-5 mr-2" />
                      Try File System Simulation
                    </button>
                  </Link>
                </div>
              )}
              
              {algorithm.id === 'page-replacement' && (
                <div className="text-center py-8">
                  <Link to="/page-replacement" className="inline-block">
                    <button className="bg-primary-500 hover:bg-primary-600 text-white px-8 py-3 rounded-lg font-medium transition-colors duration-200 flex items-center mx-auto">
                      <Play className="w-5 h-5 mr-2" />
                      Try Page Replacement Simulation
                    </button>
                  </Link>
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'quiz' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-4"
            >
              <h3 className="text-xl font-semibold text-gray-800">Algorithm Quiz</h3>
              <div className="text-center py-12">
                <div className="w-24 h-24 bg-gradient-to-r from-yellow-100 to-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Trophy className="w-12 h-12 text-yellow-600" />
                </div>
                <p className="text-gray-600 mb-4">
                  Test your knowledge with algorithm-specific questions!
                </p>
                <button className="bg-primary-500 hover:bg-primary-600 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200">
                  Start Quiz
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Operating System Algorithms
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore, understand, and master fundamental OS algorithms through detailed explanations, 
            interactive examples, and hands-on simulations.
          </p>
        </motion.div>

        {/* Help Section */}
        {renderHelpSection()}

        {/* Algorithm Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {algorithms.map((algorithm) => renderAlgorithmCard(algorithm))}
        </div>

        {/* Selected Algorithm Details */}
        {selectedAlgorithm && (
          <>
            <motion.div
              ref={detailsRef}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-xl shadow-lg p-8"
            >
              {renderAlgorithmDetails(selectedAlgorithm)}
            </motion.div>
            <div className="text-center mt-6">
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-2 rounded-lg font-medium transition-colors duration-200"
              >
                Back to top
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default OSAlgorithms;
