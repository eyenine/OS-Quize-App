import React, { useState } from 'react';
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
  CheckCircle
} from 'lucide-react';

const OSAlgorithms = () => {
  const [selectedAlgorithm, setSelectedAlgorithm] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');

  const algorithms = [
    {
      id: 'bankers',
      name: "Banker's Algorithm",
      description: "Deadlock avoidance algorithm that ensures system safety",
      icon: Shield,
      difficulty: "Intermediate",
      category: "Process Management",
      timeComplexity: "O(n² × m)",
      spaceComplexity: "O(n × m)"
    },
    {
      id: 'cpu-scheduling',
      name: "CPU Scheduling Algorithms",
      description: "FCFS, SJF, SRTF, Priority, Round Robin scheduling strategies",
      icon: Clock,
      difficulty: "Beginner",
      category: "CPU Scheduling",
      timeComplexity: "O(n log n)",
      spaceComplexity: "O(n)"
    },
    {
      id: 'memory-management',
      name: "Memory Management",
      description: "First Fit, Best Fit, Worst Fit, Paging, Segmentation",
      icon: Users,
      difficulty: "Intermediate",
      category: "Memory Management",
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)"
    },
    {
      id: 'process-synchronization',
      name: "Process Synchronization",
      description: "Peterson's, Bakery, Producer-Consumer, Reader-Writer, Dining Philosophers",
      icon: CheckCircle,
      difficulty: "Advanced",
      category: "Process Management",
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)"
    },
    {
      id: 'deadlock',
      name: "Deadlock Algorithms",
      description: "Detection, Prevention, and Banker's Algorithm",
      icon: AlertTriangle,
      difficulty: "Intermediate",
      category: "Process Management",
      timeComplexity: "O(n² × m)",
      spaceComplexity: "O(n × m)"
    },
    {
      id: 'disk-scheduling',
      name: "Disk Scheduling",
      description: "FCFS, SSTF, SCAN, LOOK, C-SCAN, C-LOOK algorithms",
      icon: Clock,
      difficulty: "Beginner",
      category: "I/O Management",
      timeComplexity: "O(n log n)",
      spaceComplexity: "O(n)"
    },
    {
      id: 'file-system',
      name: "File System Algorithms",
      description: "Contiguous, Linked, and Indexed allocation strategies",
      icon: BookOpen,
      difficulty: "Intermediate",
      category: "File Management",
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)"
    },
    {
      id: 'page-replacement',
      name: "Page Replacement",
      description: "FIFO, LRU, Optimal, and Clock algorithms",
      icon: Users,
      difficulty: "Intermediate",
      category: "Memory Management",
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)"
    }
  ];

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

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Algorithm List */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
                <Brain className="w-6 h-6 mr-2 text-primary-600" />
                Available Algorithms
              </h2>
              <div className="space-y-3">
                {algorithms.map((algorithm) => {
                  const Icon = algorithm.icon;
                  return (
                    <motion.button
                      key={algorithm.id}
                      onClick={() => setSelectedAlgorithm(algorithm)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`w-full p-4 rounded-lg border-2 transition-all duration-200 text-left ${
                        selectedAlgorithm?.id === algorithm.id
                          ? 'border-primary-500 bg-primary-50 shadow-md'
                          : 'border-gray-200 bg-gray-50 hover:border-primary-300 hover:bg-primary-25'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                          selectedAlgorithm?.id === algorithm.id
                            ? 'bg-primary-500 text-white'
                            : 'bg-gray-200 text-gray-600'
                        }`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-800">{algorithm.name}</h3>
                          <p className="text-sm text-gray-600">{algorithm.description}</p>
                          <div className="flex items-center space-x-2 mt-2">
                            <span className="px-2 py-1 bg-gray-200 text-gray-700 rounded-full text-xs">
                              {algorithm.difficulty}
                            </span>
                            <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">
                              {algorithm.category}
                            </span>
                          </div>
                        </div>
                        <ArrowRight className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${
                          selectedAlgorithm?.id === algorithm.id ? 'rotate-90' : ''
                        }`} />
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Algorithm Details */}
          <div className="lg:col-span-2">
            {selectedAlgorithm ? (
              renderAlgorithmDetails(selectedAlgorithm)
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-white rounded-xl shadow-lg p-12 text-center"
              >
                <div className="w-24 h-24 bg-gradient-to-r from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Brain className="w-12 h-12 text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">
                  Select an Algorithm
                </h3>
                <p className="text-gray-600 max-w-md mx-auto">
                  Choose an algorithm from the left panel to explore its details, examples, 
                  and interactive simulations.
                </p>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OSAlgorithms;
