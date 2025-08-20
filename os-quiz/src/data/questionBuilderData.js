// Question Builder Data - Local integration for enhanced quiz system
// This file contains the key data structures from the Question Builder system

// Enhanced scenario questions with real-world context
export const enhancedScenarioQuestions = [
  {
    id: 1001,
    type: 'scenario',
    category: 'processes',
    difficulty: 2,
    scenario: "You're working on a critical system where multiple applications need to run simultaneously. The system needs to manage memory, CPU time, and ensure each application gets fair access to resources.",
    question: "A user opens a text editor, web browser, and music player at the same time. What OS component ensures all three applications can run without interfering with each other?",
    options: [
      'File System Manager',
      'Process Management System',
      'Device Driver',
      'Network Stack'
    ],
    answer: 'Process Management System',
    explanation: 'Process Management creates isolated memory spaces for each application, schedules CPU time fairly among them, and prevents one application from crashing others. Each application becomes a separate process with its own memory space and resources.',
    emojis: ['💻', '🌐', '🎵'],
    xp: 20,
    realWorldContext: "Modern multitasking operating systems",
    consequences: "Without proper process management, applications would crash each other and the system would be unstable."
  },
  {
    id: 1002,
    type: 'scenario',
    category: 'scheduling',
    difficulty: 3,
    scenario: "A hospital's patient monitoring system has three types of processes: Heart rate monitoring (critical), Patient data backup (low priority), and Report generation (medium priority). The system CPU is getting overloaded.",
    question: "The heart rate monitor suddenly detects an emergency condition requiring immediate processing. Which scheduling approach should the system use?",
    options: [
      'First Come First Serve (FCFS)',
      'Round Robin with equal time slices',
      'Preemptive Priority Scheduling',
      'Shortest Job First (SJF)'
    ],
    answer: 'Preemptive Priority Scheduling',
    explanation: 'In life-critical systems, high-priority processes (heart monitoring) must be able to interrupt lower-priority ones immediately. Preemptive priority scheduling allows the OS to stop the current process and give CPU to the emergency handler instantly.',
    emojis: ['❤️', '🏥', '⚡'],
    xp: 25,
    realWorldContext: "Medical monitoring systems",
    consequences: "Using FCFS could delay emergency response, potentially endangering patient lives."
  },
  {
    id: 1003,
    type: 'scenario',
    category: 'memory',
    difficulty: 2,
    scenario: "A gaming laptop is running a graphics-intensive game while also having multiple browser tabs open. The system starts to slow down and applications begin to crash.",
    question: "What memory management technique should the OS use to prevent this situation?",
    options: [
      'Increase physical RAM',
      'Implement virtual memory with paging',
      'Close background applications',
      'Reduce game graphics settings'
    ],
    answer: 'Implement virtual memory with paging',
    explanation: 'Virtual memory with paging allows the OS to use disk space as an extension of RAM. When physical memory is full, less frequently used pages are moved to disk, preventing crashes and maintaining system stability.',
    emojis: ['🎮', '💾', '🔄'],
    xp: 20,
    realWorldContext: "Gaming and multitasking scenarios",
    consequences: "Without virtual memory, the system would crash when physical RAM is exhausted, losing all work."
  }
];

// Enhanced diagram questions with interactive elements
export const enhancedDiagramQuestions = [
  {
    id: 2001,
    type: 'diagram',
    category: 'process_states',
    difficulty: 2,
    question: 'Arrange the process state transitions in the correct order',
    options: ['New', 'Ready', 'Running', 'Waiting', 'Terminated'],
    answer: ['New', 'Ready', 'Running', 'Waiting', 'Terminated'],
    emojis: ['🆕', '🟢', '🔵', '⏸️', '🟥'],
    diagramType: 'state_diagram',
    elements: [
      { id: 'new', label: 'New', emoji: '🆕', x: 100, y: 100 },
      { id: 'ready', label: 'Ready', emoji: '🟢', x: 300, y: 100 },
      { id: 'running', label: 'Running', emoji: '🔵', x: 500, y: 100 },
      { id: 'waiting', label: 'Waiting', emoji: '⏸️', x: 300, y: 250 },
      { id: 'terminated', label: 'Terminated', emoji: '🟥', x: 700, y: 100 }
    ],
    correctConnections: [
      { from: 'new', to: 'ready', label: 'admitted' },
      { from: 'ready', to: 'running', label: 'scheduler dispatch' },
      { from: 'running', to: 'ready', label: 'interrupt' },
      { from: 'running', to: 'waiting', label: 'I/O or event wait' },
      { from: 'waiting', to: 'ready', label: 'I/O or event completion' },
      { from: 'running', to: 'terminated', label: 'exit' }
    ],
    explanation: 'Process lifecycle: New processes are admitted to Ready queue, get CPU when Running, can be interrupted back to Ready, wait for I/O events, and finally terminate.',
    xp: 25,
    hint: 'Start with process creation and follow the natural flow of execution',
    interactionType: 'drag_connect',
    // Convert to our diagram format
    diagramPositions: [
      { id: 'new', x: 100, y: 100, label: 'New' },
      { id: 'ready', x: 300, y: 100, label: 'Ready' },
      { id: 'running', x: 500, y: 100, label: 'Running' },
      { id: 'waiting', x: 300, y: 250, label: 'Waiting' },
      { id: 'terminated', x: 700, y: 100, label: 'Terminated' }
    ],
    diagramConnections: [
      { from: 'new', to: 'ready' },
      { from: 'ready', to: 'running' },
      { from: 'running', to: 'ready' },
      { from: 'running', to: 'waiting' },
      { from: 'waiting', to: 'ready' },
      { from: 'running', to: 'terminated' }
    ]
  },
  {
    id: 2002,
    type: 'diagram',
    category: 'memory_management',
    difficulty: 3,
    question: 'Connect the virtual memory components to show how address translation works',
    options: ['Virtual Address', 'Page Table', 'Physical Address', 'RAM Memory'],
    answer: ['Virtual Address', 'Page Table', 'Physical Address', 'RAM Memory'],
    emojis: ['📍', '📋', '💾', '🧠'],
    diagramType: 'flow_diagram',
    elements: [
      { id: 'virtual_addr', label: 'Virtual Address', emoji: '📍', x: 100, y: 100 },
      { id: 'page_table', label: 'Page Table', emoji: '📋', x: 300, y: 150 },
      { id: 'physical_addr', label: 'Physical Address', emoji: '💾', x: 500, y: 100 },
      { id: 'memory', label: 'RAM Memory', emoji: '🧠', x: 500, y: 250 }
    ],
    correctConnections: [
      { from: 'virtual_addr', to: 'page_table', label: 'page number' },
      { from: 'page_table', to: 'physical_addr', label: 'frame number' },
      { from: 'physical_addr', to: 'memory', label: 'access' }
    ],
    explanation: 'Virtual memory translation: CPU generates virtual address → Page table maps page number to frame number → Physical address accesses actual RAM location.',
    xp: 30,
    hint: 'Follow the data flow from virtual to physical memory',
    interactionType: 'connect_flow',
    // Convert to our diagram format
    diagramPositions: [
      { id: 'virtual_addr', x: 100, y: 100, label: 'Virtual Address' },
      { id: 'page_table', x: 300, y: 150, label: 'Page Table' },
      { id: 'physical_addr', x: 500, y: 100, label: 'Physical Address' },
      { id: 'memory', x: 500, y: 250, label: 'RAM Memory' }
    ],
    diagramConnections: [
      { from: 'virtual_addr', to: 'page_table' },
      { from: 'page_table', to: 'physical_addr' },
      { from: 'physical_addr', to: 'memory' }
    ]
  }
];

// Enhanced flashcard questions with structured content
export const enhancedFlashcardQuestions = [
  {
    id: 3001,
    type: 'flashcard',
    category: 'processes',
    difficulty: 1,
    front: {
      question: 'What is a Process?',
      emoji: '🔄',
      hint: 'Think about a program in action'
    },
    back: {
      answer: 'A process is a program in execution - it includes the program code, current activity, program counter, and allocated resources.',
      keyPoints: [
        'Program in execution state',
        'Has its own memory space',
        'Managed by the operating system',
        'Can be in different states (new, ready, running, waiting, terminated)'
      ],
      example: 'When you open a text editor, the OS creates a process for it with allocated memory and CPU time.'
    },
    xp: 10,
    tags: ['basic', 'fundamental'],
    // Convert to our flashcard format
    question: 'What is a Process?',
    answer: 'A process is a program in execution - it includes the program code, current activity, program counter, and allocated resources.',
    explanation: 'A process is a program in execution state, has its own memory space, is managed by the operating system, and can be in different states (new, ready, running, waiting, terminated). When you open a text editor, the OS creates a process for it with allocated memory and CPU time.',
    emojis: ['🔄'],
    hint: 'Think about a program in action'
  },
  {
    id: 3002,
    type: 'flashcard',
    category: 'processes',
    difficulty: 1,
    front: {
      question: 'What is the difference between Program and Process?',
      emoji: '📄',
      hint: 'Compare static vs dynamic'
    },
    back: {
      answer: 'A program is passive code stored on disk, while a process is the active execution of that program in memory.',
      keyPoints: [
        'Program: Static code file on storage',
        'Process: Dynamic execution in memory',
        'One program can have multiple processes',
        'Process has allocated resources and state'
      ],
      example: 'Chrome.exe is a program file. When you run it, the OS creates a Chrome process in memory.'
    },
    xp: 10,
    tags: ['basic', 'comparison'],
    // Convert to our flashcard format
    question: 'What is the difference between Program and Process?',
    answer: 'A program is passive code stored on disk, while a process is the active execution of that program in memory.',
    explanation: 'A program is a static code file on storage, while a process is the dynamic execution of that program in memory. One program can have multiple processes, and each process has allocated resources and state. Chrome.exe is a program file. When you run it, the OS creates a Chrome process in memory.',
    emojis: ['📄'],
    hint: 'Compare static vs dynamic'
  }
];

// Enhanced MCQ questions with category-specific metadata
export const enhancedMCQQuestions = [
  {
    id: 4001,
    type: 'mcq',
    category: 'processes',
    difficulty: 1,
    question: 'What happens when a program is loaded into memory and begins execution?',
    options: [
      'It becomes a thread',
      'It becomes a process',
      'It becomes a service',
      'It becomes a driver'
    ],
    answer: 'It becomes a process',
    explanation: 'When a program (static code on disk) is loaded into memory and starts executing, the operating system creates a process. A process is a program in execution with allocated memory, CPU time, and system resources.',
    emojis: ['📄', '⚡', '🔄'],
    xp: 10,
    hint: 'Think about the transformation from static code to active execution',
    category_specific: {
      process_states: ['new', 'ready'],
      memory_sections: ['code', 'data', 'stack', 'heap']
    }
  },
  {
    id: 4002,
    type: 'mcq',
    category: 'scheduling',
    difficulty: 2,
    question: 'Which scheduling algorithm is best for time-sharing systems where all processes should get fair CPU time?',
    options: [
      'First Come First Serve (FCFS)',
      'Shortest Job First (SJF)',
      'Round Robin (RR)',
      'Priority Scheduling'
    ],
    answer: 'Round Robin (RR)',
    explanation: 'Round Robin gives each process a fixed time quantum, ensuring all processes get fair CPU time. This prevents starvation and is ideal for time-sharing systems where user interaction is important.',
    emojis: ['⏰', '🔄', '⚖️'],
    xp: 15,
    hint: 'Think about fairness and equal time distribution',
    category_specific: {
      scheduling_algorithms: ['fcfs', 'sjf', 'round_robin', 'priority'],
      time_quantum: 'variable'
    }
  }
];

// Enhanced badge system
export const enhancedBadges = [
  // Beginner Badges
  {
    id: "first-question",
    name: "First Steps 🚶‍♂️",
    description: "Answered your first question",
    icon: "🚶‍♂️",
    color: "blue",
    requirement: { type: "questions", count: 1 },
    xpReward: 5
  },
  {
    id: "scheduling-novice",
    name: "Scheduling Novice ⏰",
    description: "Completed 5 scheduling questions",
    icon: "⏰",
    color: "green",
    requirement: { type: "category", category: "scheduling", count: 5 },
    xpReward: 20
  },
  {
    id: "memory-learner",
    name: "Memory Learner 🧠",
    description: "Completed 5 memory management questions",
    icon: "🧠",
    color: "purple",
    requirement: { type: "category", category: "memory", count: 5 },
    xpReward: 20
  },
  {
    id: "process-explorer",
    name: "Process Explorer 🔄",
    description: "Completed 5 process management questions",
    icon: "🔄",
    color: "orange",
    requirement: { type: "category", category: "processes", count: 5 },
    xpReward: 20
  },
  // Intermediate Badges
  {
    id: "scenario-master",
    name: "Scenario Master 🎭",
    description: "Completed 10 scenario-based questions",
    icon: "🎭",
    color: "purple",
    requirement: { type: "category", category: "scenario", count: 10 },
    xpReward: 50
  },
  {
    id: "diagram-expert",
    name: "Diagram Expert 📊",
    description: "Completed 8 diagram questions",
    icon: "📊",
    color: "green",
    requirement: { type: "category", category: "diagram", count: 8 },
    xpReward: 50
  },
  // Advanced Badges
  {
    id: "os-grandmaster",
    name: "OS Grandmaster 👑",
    description: "Completed 50 questions across all categories",
    icon: "👑",
    color: "gold",
    requirement: { type: "total_questions", count: 50 },
    xpReward: 200
  },
  {
    id: "difficulty-conqueror",
    name: "Difficulty Conqueror 🏆",
    description: "Completed 20 advanced difficulty questions",
    icon: "🏆",
    color: "red",
    requirement: { type: "difficulty", difficulty: 3, count: 20 },
    xpReward: 150
  }
];

// Export all enhanced question data
export const allEnhancedQuestions = [
  ...enhancedScenarioQuestions,
  ...enhancedDiagramQuestions,
  ...enhancedFlashcardQuestions,
  ...enhancedMCQQuestions
];
