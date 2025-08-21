// LocalStorage utility functions for the OS Quiz App

const STORAGE_KEYS = {
  USER_PROGRESS: 'os_quiz_user_progress',
  USER_STATS: 'os_quiz_user_stats',
  USER_BADGES: 'os_quiz_user_badges',
  QUIZ_HISTORY: 'os_quiz_history',
  SETTINGS: 'os_quiz_settings',
  CHALLENGE_SCORES: 'os_quiz_challenge_scores'
};

// Initialize default user progress
export const initializeUserProgress = () => {
  const existing = localStorage.getItem(STORAGE_KEYS.USER_PROGRESS);
  if (!existing) {
    const defaultProgress = {
      level: 1,
      xp: 0,
      totalQuestions: 0,
      correctAnswers: 0,
      currentStreak: 0,
      bestStreak: 0,
      categories: {},
      lastQuizDate: null,
      totalQuizTime: 0,
      challengeWins: 0,
      challengeLosses: 0
    };
    localStorage.setItem(STORAGE_KEYS.USER_PROGRESS, JSON.stringify(defaultProgress));
    return defaultProgress;
  }
  return JSON.parse(existing);
};

// Initialize default user stats
export const initializeUserStats = () => {
  const existing = localStorage.getItem(STORAGE_KEYS.USER_STATS);
  if (!existing) {
    const defaultStats = {
      questionsAnswered: 0,
      accuracy: 0,
      averageTime: 0,
      totalTime: 0,
      quizzesCompleted: 0,
      perfectScores: 0,
      categoryStats: {}
    };
    localStorage.setItem(STORAGE_KEYS.USER_STATS, JSON.stringify(defaultStats));
    return defaultStats;
  }
  return JSON.parse(existing);
};

// Initialize default user badges
export const initializeUserBadges = () => {
  const existing = localStorage.getItem(STORAGE_KEYS.USER_BADGES);
  if (!existing) {
    const defaultBadges = [];
    localStorage.setItem(STORAGE_KEYS.USER_BADGES, JSON.stringify(defaultBadges));
    return defaultBadges;
  }
  return JSON.parse(existing);
};

// Get user progress
export const getUserProgress = () => {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.USER_PROGRESS)) || initializeUserProgress();
};

// Get user stats
export const getUserStats = () => {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.USER_STATS)) || initializeUserStats();
};

// Get user badges
export const getUserBadges = () => {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.USER_BADGES)) || initializeUserBadges();
};

// Update user progress
export const updateUserProgress = (updates) => {
  const currentProgress = getUserProgress();
  const updatedProgress = { ...currentProgress, ...updates };
  localStorage.setItem(STORAGE_KEYS.USER_PROGRESS, JSON.stringify(updatedProgress));
  return updatedProgress;
};

// Update user stats
export const updateUserStats = (updates) => {
  const currentStats = getUserStats();
  const updatedStats = { ...currentStats, ...updates };
  localStorage.setItem(STORAGE_KEYS.USER_STATS, JSON.stringify(updatedStats));
  return updatedStats;
};

// Add badge to user
export const addUserBadge = (badgeId) => {
  const currentBadges = getUserBadges();
  if (!currentBadges.includes(badgeId)) {
    const updatedBadges = [...currentBadges, badgeId];
    localStorage.setItem(STORAGE_KEYS.USER_BADGES, JSON.stringify(updatedBadges));
    return updatedBadges;
  }
  return currentBadges;
};

// Record quiz result
export const recordQuizResult = (quizData) => {
  const history = JSON.parse(localStorage.getItem(STORAGE_KEYS.QUIZ_HISTORY) || '[]');
  const newEntry = {
    id: Date.now(),
    date: new Date().toISOString(),
    ...quizData
  };
  history.unshift(newEntry);
  
  // Keep only last 50 quiz results
  if (history.length > 50) {
    history.splice(50);
  }
  
  localStorage.setItem(STORAGE_KEYS.QUIZ_HISTORY, JSON.stringify(history));
  return history;
};

// Get quiz history
export const getQuizHistory = () => {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.QUIZ_HISTORY) || '[]');
};

// Update category progress
export const updateCategoryProgress = (categoryId, isCorrect) => {
  const progress = getUserProgress();
  if (!progress.categories[categoryId]) {
    progress.categories[categoryId] = { total: 0, correct: 0 };
  }
  
  progress.categories[categoryId].total += 1;
  if (isCorrect) {
    progress.categories[categoryId].correct += 1;
  }
  
  updateUserProgress(progress);
  return progress.categories[categoryId];
};

// Get category progress
export const getCategoryProgress = (categoryId) => {
  const progress = getUserProgress();
  return progress.categories[categoryId] || { total: 0, correct: 0 };
};

// Reset all user data
export const resetUserData = () => {
  localStorage.removeItem(STORAGE_KEYS.USER_PROGRESS);
  localStorage.removeItem(STORAGE_KEYS.USER_STATS);
  localStorage.removeItem(STORAGE_KEYS.USER_BADGES);
  localStorage.removeItem(STORAGE_KEYS.QUIZ_HISTORY);
  localStorage.removeItem(STORAGE_KEYS.CHALLENGE_SCORES);
  
  initializeUserProgress();
  initializeUserStats();
  initializeUserBadges();
};

// Save settings
export const saveSettings = (settings) => {
  localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
};

// Get settings
export const getSettings = () => {
  const defaultSettings = {
    soundEnabled: true,
    animationsEnabled: true,
    theme: 'light',
    difficulty: 'auto'
  };
  
  const saved = localStorage.getItem(STORAGE_KEYS.SETTINGS);
  return saved ? { ...defaultSettings, ...JSON.parse(saved) } : defaultSettings;
};

// Save challenge score
export const saveChallengeScore = (player1Score, player2Score, winner) => {
  const scores = JSON.parse(localStorage.getItem(STORAGE_KEYS.CHALLENGE_SCORES) || '[]');
  const newScore = {
    id: Date.now(),
    date: new Date().toISOString(),
    player1Score,
    player2Score,
    winner
  };
  scores.unshift(newScore);
  
  // Keep only last 20 challenge scores
  if (scores.length > 20) {
    scores.splice(20);
  }
  
  localStorage.setItem(STORAGE_KEYS.CHALLENGE_SCORES, JSON.stringify(scores));
  return scores;
};

// Get challenge scores
export const getChallengeScores = () => {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.CHALLENGE_SCORES) || '[]');
};




