// Enhanced Quiz Data - Comprehensive OS Quiz System
// This file combines original enhanced questions with Question Builder data

import { 
  enhancedScenarioQuestions,
  enhancedDiagramQuestions,
  enhancedFlashcardQuestions,
  enhancedMCQQuestions,
  allEnhancedQuestions,
  enhancedBadges
} from './questionBuilderData.js';

// Original enhanced quiz data (keeping for backward compatibility)
export const enhancedQuizData = [
  // Original scenario questions
  {
    id: 1001,
    type: "scenario",
    category: "scheduling",
    difficulty: 2,
    question: "⚡ + 🖥️ + 🕒 = ?",
    options: ["Process", "Interrupt", "Deadlock", "Scheduler"],
    answer: "Interrupt",
    explanation: "Scenario: A power surge (⚡) occurs while your computer (🖥️) is processing data, causing a time-sensitive event (🕒) that requires immediate attention. This represents an interrupt - a signal sent to the CPU to handle an urgent event, temporarily suspending the current process.",
    emojis: ["⚡", "🖥️", "🕒"],
    xp: 20,
    hint: "Look at the interrupt symbol ⚡ - it represents something urgent that needs immediate attention",
    scenario: "Emergency system alert scenario",
    diagramPositions: null,
    diagramConnections: null
  },
  
  // Original diagram questions
  {
    id: 2001,
    type: "diagram",
    category: "process_states",
    difficulty: 2,
    question: "Arrange the process states in correct order",
    options: ["New", "Ready", "Running", "Waiting", "Terminated"],
    answer: ["New", "Ready", "Running", "Waiting", "Terminated"],
    explanation: "Process lifecycle: New → Ready → Running → (can go back to Ready or to Waiting) → Terminated. A process starts as New, becomes Ready when loaded into memory, gets CPU time when Running, may Wait for I/O, and finally Terminates.",
    emojis: ["🆕", "🟢", "🔵", "⏸️", "🟥"],
    xp: 20,
    hint: "Think about the natural progression: creation → preparation → execution → completion",
    diagramPositions: [
      { id: "new", x: 50, y: 100, label: "New" },
      { id: "ready", x: 200, y: 100, label: "Ready" },
      { id: "running", x: 350, y: 100, label: "Running" },
      { id: "waiting", x: 200, y: 200, label: "Waiting" },
      { id: "terminated", x: 500, y: 100, label: "Terminated" }
    ],
    diagramConnections: [
      { from: "new", to: "ready" },
      { from: "ready", to: "running" },
      { from: "running", to: "ready" },
      { from: "running", to: "waiting" },
      { from: "waiting", to: "ready" },
      { from: "running", to: "terminated" }
    ]
  },

  // Original flashcard questions
  {
    id: 3001,
    type: "flashcard",
    category: "concepts",
    difficulty: 1,
    question: "What is an Operating System?",
    answer: "An operating system is system software that manages computer hardware, software resources, and provides common services for computer programs.",
    explanation: "The OS acts as an intermediary between computer hardware and the user, managing resources like CPU, memory, storage, and providing a user interface.",
    emojis: ["💻", "⚙️", "🔧"],
    xp: 15,
    hint: "Think about what manages all the programs and hardware on your computer",
    scenario: "Basic OS concept",
    diagramPositions: null,
    diagramConnections: null
  }
];

// Comprehensive enhanced quiz data combining both systems
export const comprehensiveQuizData = [
  // Include original enhanced questions
  ...enhancedQuizData,
  
  // Include Question Builder enhanced questions with fallbacks
  ...(enhancedScenarioQuestions || []),
  ...(enhancedDiagramQuestions || []),
  ...(enhancedFlashcardQuestions || []),
  ...(enhancedMCQQuestions || [])
];

// Log the data for debugging
console.log('EnhancedQuizData: comprehensiveQuizData created with', comprehensiveQuizData.length, 'questions');
console.log('EnhancedQuizData: enhancedQuizData length:', enhancedQuizData?.length || 0);
console.log('EnhancedQuizData: enhancedScenarioQuestions length:', enhancedScenarioQuestions?.length || 0);
console.log('EnhancedQuizData: enhancedDiagramQuestions length:', enhancedDiagramQuestions?.length || 0);
console.log('EnhancedQuizData: enhancedFlashcardQuestions length:', enhancedFlashcardQuestions?.length || 0);
console.log('EnhancedQuizData: enhancedMCQQuestions length:', enhancedMCQQuestions?.length || 0);

// Enhanced daily quests with Question Builder integration
export const dailyQuests = [
  {
    id: "quest_001",
    title: "Process Explorer",
    description: "Answer 5 questions about process management",
    target: 5,
    current: 0,
    category: "processes",
    reward: { xp: 50, badge: "process_explorer" },
    expiresAt: null,
    type: "daily"
  },
  {
    id: "quest_002",
    title: "Memory Master",
    description: "Get 3 perfect scores in memory-related quizzes",
    target: 3,
    current: 0,
    category: "memory",
    reward: { xp: 75, badge: "memory_master" },
    expiresAt: null,
    type: "daily"
  },
  {
    id: "quest_003",
    title: "Speed Demon",
    description: "Complete 3 quizzes in under 2 minutes each",
    target: 3,
    current: 0,
    category: "any",
    reward: { xp: 100, badge: "speed_demon" },
    expiresAt: null,
    type: "daily"
  },
  // New Question Builder integration quests
  {
    id: "quest_004",
    title: "Scenario Master",
    description: "Complete 5 scenario-based questions",
    target: 5,
    current: 0,
    category: "scenario",
    reward: { xp: 80, badge: "scenario_master" },
    expiresAt: null,
    type: "daily"
  },
  {
    id: "quest_005",
    title: "Diagram Expert",
    description: "Complete 3 diagram questions",
    target: 3,
    current: 0,
    category: "diagram",
    reward: { xp: 90, badge: "diagram_expert" },
    expiresAt: null,
    type: "daily"
  }
];

// Enhanced weekly missions
export const weeklyMissions = [
  {
    id: "mission_001",
    title: "OS Grandmaster",
    description: "Complete 20 quizzes across all categories",
    target: 20,
    current: 0,
    category: "any",
    reward: { xp: 200, badge: "os_grandmaster" },
    expiresAt: null,
    type: "weekly"
  },
  {
    id: "mission_002",
    title: "Category Conqueror",
    description: "Master 3 different OS categories with 80%+ accuracy",
    target: 3,
    current: 0,
    category: "any",
    reward: { xp: 150, badge: "category_conqueror" },
    expiresAt: null,
    type: "weekly"
  },
  // New Question Builder integration missions
  {
    id: "mission_003",
    title: "Enhanced Learning Path",
    description: "Complete questions from all enhanced question types",
    target: 4,
    current: 0,
    category: "any",
    reward: { xp: 300, badge: "enhanced_learner" },
    expiresAt: null,
    type: "weekly"
  },
  {
    id: "mission_004",
    title: "Difficulty Climber",
    description: "Complete 10 advanced difficulty questions",
    target: 10,
    current: 0,
    category: "any",
    reward: { xp: 250, badge: "difficulty_conqueror" },
    expiresAt: null,
    type: "weekly"
  }
];

// Enhanced hints and lifelines
export const lifelines = [
  {
    id: "hint_50_50",
    name: "50:50",
    description: "Eliminate two wrong answers",
    cost: 0,
    maxUses: 3,
    icon: "🎯"
  },
  {
    id: "hint_skip",
    name: "Skip Question",
    description: "Skip this question without penalty",
    cost: 10,
    maxUses: 2,
    icon: "⏭️"
  },
  {
    id: "hint_extra_time",
    name: "Extra Time",
    description: "Get 30 extra seconds",
    cost: 15,
    maxUses: 2,
    icon: "⏰"
  },
  // New Question Builder integration lifelines
  {
    id: "hint_scenario_context",
    name: "Scenario Context",
    description: "Get additional context for scenario questions",
    cost: 20,
    maxUses: 1,
    icon: "🎭"
  },
  {
    id: "hint_diagram_preview",
    name: "Diagram Preview",
    description: "See a preview of the correct diagram structure",
    cost: 25,
    maxUses: 1,
    icon: "📊"
  }
];

// Enhanced sound effects configuration
export const soundEffects = {
  correct: "🎉",
  incorrect: "💥",
  levelUp: "🚀",
  badge: "🏆",
  streak: "🔥",
  timer: "⏰",
  hint: "💡",
  // New Question Builder integration sounds
  scenario: "🎭",
  diagram: "📊",
  flashcard: "📚",
  enhanced: "🚀"
};

// Enhanced animation configurations
export const animations = {
  correct: {
    initial: { scale: 0.8, opacity: 0 },
    animate: { scale: 1.1, opacity: 1 },
    exit: { scale: 0.8, opacity: 0 },
    transition: { duration: 0.3, type: "spring" }
  },
  incorrect: {
    initial: { x: -20, opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: 20, opacity: 0 },
    transition: { duration: 0.2 }
  },
  streak: {
    initial: { scale: 0, rotate: -180 },
    animate: { scale: 1, rotate: 0 },
    exit: { scale: 0, rotate: 180 },
    transition: { duration: 0.5, type: "spring" }
  },
  // New Question Builder integration animations
  scenario: {
    initial: { y: -30, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    exit: { y: 30, opacity: 0 },
    transition: { duration: 0.4, type: "spring" }
  },
  diagram: {
    initial: { scale: 0.9, rotate: -5 },
    animate: { scale: 1, rotate: 0 },
    exit: { scale: 0.9, rotate: 5 },
    transition: { duration: 0.3, type: "spring" }
  },
  flashcard: {
    initial: { rotateY: -90, opacity: 0 },
    animate: { rotateY: 0, opacity: 1 },
    exit: { rotateY: 90, opacity: 0 },
    transition: { duration: 0.6, type: "spring" }
  }
};
