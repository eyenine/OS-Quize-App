export const badges = [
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
  
  // Intermediate Badges
  {
    id: "streak-3",
    name: "Hot Streak 🔥",
    description: "3 correct answers in a row",
    icon: "🔥",
    color: "orange",
    requirement: { type: "streak", count: 3 },
    xpReward: 15
  },
  {
    id: "streak-5",
    name: "Inferno 🔥🔥",
    description: "5 correct answers in a row",
    icon: "🔥🔥",
    color: "red",
    requirement: { type: "streak", count: 5 },
    xpReward: 30
  },
  {
    id: "deadlock-breaker",
    name: "Deadlock Breaker 🔓",
    description: "Mastered deadlock concepts",
    icon: "🔓",
    color: "red",
    requirement: { type: "category", category: "deadlocks", count: 10 },
    xpReward: 50
  },
  {
    id: "paging-pro",
    name: "Paging Pro 📄",
    description: "Expert in memory paging",
    icon: "📄",
    color: "blue",
    requirement: { type: "category", category: "memory", count: 15 },
    xpReward: 50
  },
  
  // Advanced Badges
  {
    id: "level-10",
    name: "OS Scholar 🎓",
    description: "Reached level 10",
    icon: "🎓",
    color: "gold",
    requirement: { type: "level", count: 10 },
    xpReward: 100
  },
  {
    id: "level-25",
    name: "OS Master 🏆",
    description: "Reached level 25",
    icon: "🏆",
    color: "diamond",
    requirement: { type: "level", count: 25 },
    xpReward: 250
  },
  {
    id: "perfect-quiz",
    name: "Perfect Score 💯",
    description: "100% on a 10+ question quiz",
    icon: "💯",
    color: "rainbow",
    requirement: { type: "perfect_quiz", count: 10 },
    xpReward: 100
  },
  {
    id: "speed-demon",
    name: "Speed Demon ⚡",
    description: "Answered 10 questions in under 2 minutes",
    icon: "⚡",
    color: "yellow",
    requirement: { type: "speed", count: 10, time: 120 },
    xpReward: 75
  },
  
  // Special Badges
  {
    id: "challenge-champion",
    name: "Challenge Champion ⚔️",
    description: "Won 5 challenge mode games",
    icon: "⚔️",
    color: "silver",
    requirement: { type: "challenge_wins", count: 5 },
    xpReward: 100
  },
  {
    id: "all-categories",
    name: "Jack of All Trades 🎭",
    description: "Completed questions from all categories",
    icon: "🎭",
    color: "rainbow",
    requirement: { type: "all_categories" },
    xpReward: 150
  },
  {
    id: "early-bird",
    name: "Early Bird 🌅",
    description: "Completed a quiz before 8 AM",
    icon: "🌅",
    color: "orange",
    requirement: { type: "early_bird" },
    xpReward: 25
  },
  {
    id: "night-owl",
    name: "Night Owl 🌙",
    description: "Completed a quiz after 10 PM",
    icon: "🌙",
    color: "purple",
    requirement: { type: "night_owl" },
    xpReward: 25
  }
];

export const badgeColors = {
  blue: "from-blue-400 to-blue-600",
  green: "from-green-400 to-green-600",
  purple: "from-purple-400 to-purple-600",
  orange: "from-orange-400 to-orange-600",
  red: "from-red-400 to-red-600",
  yellow: "from-yellow-400 to-yellow-600",
  gold: "from-yellow-400 via-yellow-500 to-yellow-600",
  silver: "from-gray-300 via-gray-400 to-gray-500",
  diamond: "from-cyan-300 via-blue-400 to-purple-500",
  rainbow: "from-red-400 via-yellow-400 to-green-400"
};


