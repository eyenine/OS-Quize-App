// XP System utility functions for the OS Quiz App

// XP required for each level (exponential growth)
export const calculateXPForLevel = (level) => {
  return Math.floor(100 * Math.pow(1.5, level - 1));
};

// Calculate current level based on total XP
export const calculateLevel = (totalXP) => {
  let level = 1;
  let xpNeeded = 0;
  
  while (totalXP >= xpNeeded) {
    xpNeeded += calculateXPForLevel(level);
    level++;
  }
  
  return level - 1;
};

// Calculate XP progress within current level
export const calculateXPProgress = (totalXP) => {
  const currentLevel = calculateLevel(totalXP);
  let xpForCurrentLevel = 0;
  
  for (let i = 1; i < currentLevel; i++) {
    xpForCurrentLevel += calculateXPForLevel(i);
  }
  
  const xpInCurrentLevel = totalXP - xpForCurrentLevel;
  const xpNeededForNextLevel = calculateXPForLevel(currentLevel);
  
  return {
    currentLevel,
    xpInCurrentLevel,
    xpNeededForNextLevel,
    progressPercentage: Math.min(100, (xpInCurrentLevel / xpNeededForNextLevel) * 100)
  };
};

// Calculate XP reward for question based on difficulty and streak
export const calculateXPReward = (baseXP, difficulty, streak = 0, timeBonus = 0) => {
  let totalXP = baseXP;
  
  // Difficulty multiplier
  const difficultyMultipliers = { 1: 1, 2: 1.5, 3: 2 };
  totalXP *= difficultyMultipliers[difficulty] || 1;
  
  // Streak bonus (every 3 correct answers)
  if (streak >= 3) {
    const streakBonus = Math.floor(streak / 3) * 5;
    totalXP += streakBonus;
  }
  
  // Time bonus (faster answers get more XP)
  if (timeBonus > 0) {
    const timeMultiplier = Math.max(0.5, 1 - (timeBonus / 30)); // Max 50% bonus for very fast answers
    totalXP = Math.floor(totalXP * timeMultiplier);
  }
  
  return Math.floor(totalXP);
};

// Check if user leveled up
export const checkLevelUp = (oldXP, newXP) => {
  const oldLevel = calculateLevel(oldXP);
  const newLevel = calculateLevel(newXP);
  
  return {
    leveledUp: newLevel > oldLevel,
    oldLevel,
    newLevel,
    levelsGained: newLevel - oldLevel
  };
};

// Calculate streak bonus
export const calculateStreakBonus = (streak) => {
  if (streak < 3) return 0;
  if (streak < 5) return 5;
  if (streak < 10) return 10;
  if (streak < 15) return 20;
  return 30; // Max streak bonus
};

// Calculate combo multiplier
export const calculateComboMultiplier = (consecutiveCorrect) => {
  if (consecutiveCorrect < 3) return 1;
  if (consecutiveCorrect < 5) return 1.2;
  if (consecutiveCorrect < 8) return 1.5;
  if (consecutiveCorrect < 12) return 2;
  return 2.5; // Max combo multiplier
};

// Calculate accuracy bonus
export const calculateAccuracyBonus = (correctAnswers, totalQuestions) => {
  if (totalQuestions < 5) return 0;
  
  const accuracy = correctAnswers / totalQuestions;
  if (accuracy >= 0.9) return 20; // 90%+ accuracy
  if (accuracy >= 0.8) return 15; // 80%+ accuracy
  if (accuracy >= 0.7) return 10; // 70%+ accuracy
  if (accuracy >= 0.6) return 5;  // 60%+ accuracy
  return 0;
};

// Calculate time-based bonus
export const calculateTimeBonus = (timeSpent, questionDifficulty) => {
  const baseTime = questionDifficulty * 15; // Base time in seconds per difficulty level
  
  if (timeSpent <= baseTime * 0.5) return 10; // Very fast
  if (timeSpent <= baseTime * 0.75) return 5;  // Fast
  if (timeSpent <= baseTime) return 0;         // Normal
  if (timeSpent <= baseTime * 1.5) return -2; // Slow
  return -5; // Very slow
};

// Calculate daily bonus
export const calculateDailyBonus = (lastQuizDate) => {
  if (!lastQuizDate) return 0;
  
  const now = new Date();
  const lastDate = new Date(lastQuizDate);
  const daysDiff = Math.floor((now - lastDate) / (1000 * 60 * 60 * 24));
  
  if (daysDiff === 1) return 10;  // Daily bonus
  if (daysDiff === 0) return 0;   // Same day
  return 0; // No bonus for longer gaps
};

// Calculate category mastery bonus
export const calculateCategoryBonus = (categoryId, userProgress) => {
  const categoryProgress = userProgress.categories[categoryId];
  if (!categoryProgress || categoryProgress.total < 10) return 0;
  
  const accuracy = categoryProgress.correct / categoryProgress.total;
  if (accuracy >= 0.9) return 15; // Master level
  if (accuracy >= 0.8) return 10; // Expert level
  if (accuracy >= 0.7) return 5;  // Proficient level
  return 0;
};

// Calculate total XP for a quiz session
export const calculateQuizSessionXP = (results, timeSpent, streak) => {
  let totalXP = 0;
  let correctAnswers = 0;
  
  results.forEach((result, index) => {
    if (result.isCorrect) {
      correctAnswers++;
      const questionXP = calculateXPReward(
        result.baseXP,
        result.difficulty,
        Math.min(streak, index + 1),
        result.timeSpent
      );
      totalXP += questionXP;
    }
  });
  
  // Session bonuses
  const accuracyBonus = calculateAccuracyBonus(correctAnswers, results.length);
  const streakBonus = calculateStreakBonus(streak);
  const comboMultiplier = calculateComboMultiplier(correctAnswers);
  
  totalXP = Math.floor((totalXP + accuracyBonus + streakBonus) * comboMultiplier);
  
  return {
    totalXP,
    correctAnswers,
    accuracy: (correctAnswers / results.length) * 100,
    bonuses: {
      accuracy: accuracyBonus,
      streak: streakBonus,
      combo: comboMultiplier
    }
  };
};

// Get level title based on level
export const getLevelTitle = (level) => {
  if (level < 5) return "OS Beginner";
  if (level < 10) return "OS Student";
  if (level < 15) return "OS Apprentice";
  if (level < 20) return "OS Scholar";
  if (level < 25) return "OS Expert";
  if (level < 30) return "OS Master";
  if (level < 40) return "OS Grandmaster";
  if (level < 50) return "OS Legend";
  return "OS God";
};

// Get level color based on level
export const getLevelColor = (level) => {
  if (level < 5) return "text-gray-600";
  if (level < 10) return "text-green-600";
  if (level < 15) return "text-blue-600";
  if (level < 20) return "text-purple-600";
  if (level < 25) return "text-yellow-600";
  if (level < 30) return "text-orange-600";
  if (level < 40) return "text-red-600";
  if (level < 50) return "text-pink-600";
  return "text-rainbow-600";
};




