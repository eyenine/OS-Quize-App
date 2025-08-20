import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { 
  getUserProgress, 
  updateUserProgress, 
  getUserStats, 
  updateUserStats,
  getUserBadges,
  addUserBadge,
  saveChallengeScore
} from '../utils/localStorage';
import { calculateLevel, checkLevelUp } from '../utils/xpSystem';
import { badges } from '../data/badges';

const UserContext = createContext();

const initialState = {
  progress: {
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
  },
  stats: {
    questionsAnswered: 0,
    accuracy: 0,
    averageTime: 0,
    totalTime: 0,
    quizzesCompleted: 0,
    perfectScores: 0,
    categoryStats: {}
  },
  badges: [],
  loading: true
};

const userReducer = (state, action) => {
  switch (action.type) {
    case 'INITIALIZE_USER':
      return {
        ...state,
        progress: action.payload.progress,
        stats: action.payload.stats,
        badges: action.payload.badges,
        loading: false
      };
    
    case 'UPDATE_PROGRESS':
      return {
        ...state,
        progress: { ...state.progress, ...action.payload }
      };
    
    case 'UPDATE_STATS':
      return {
        ...state,
        stats: { ...state.stats, ...action.payload }
      };
    
    case 'ADD_BADGE':
      return {
        ...state,
        badges: [...state.badges, action.payload]
      };
    
    case 'RESET_USER':
      return {
        ...initialState,
        loading: false
      };
    
    default:
      return state;
  }
};

export const UserProvider = ({ children }) => {
  const [state, dispatch] = useReducer(userReducer, initialState);

  // Initialize user data from localStorage
  useEffect(() => {
    const initializeUser = () => {
      const progress = getUserProgress();
      const stats = getUserStats();
      const badges = getUserBadges();
      
      dispatch({
        type: 'INITIALIZE_USER',
        payload: { progress, stats, badges }
      });
    };

    initializeUser();
  }, []);

  // Add XP and update progress
  const addXP = (xpAmount, questionData = null) => {
    const oldXP = state.progress.xp;
    const newXP = oldXP + xpAmount;
    
    // Update progress
    const updatedProgress = {
      ...state.progress,
      xp: newXP,
      totalQuestions: state.progress.totalQuestions + 1,
      lastQuizDate: new Date().toISOString()
    };

    // Check for level up
    const levelUpInfo = checkLevelUp(oldXP, newXP);
    if (levelUpInfo.leveledUp) {
      updatedProgress.level = levelUpInfo.newLevel;
    }

    // Update category progress if question data provided
    if (questionData) {
      const isCorrect = questionData.isCorrect;
      if (isCorrect) {
        updatedProgress.correctAnswers = state.progress.correctAnswers + 1;
        updatedProgress.currentStreak = state.progress.currentStreak + 1;
        if (updatedProgress.currentStreak > state.progress.bestStreak) {
          updatedProgress.bestStreak = updatedProgress.currentStreak;
        }
      } else {
        updatedProgress.currentStreak = 0;
      }

      // Update category progress
      if (!updatedProgress.categories[questionData.category]) {
        updatedProgress.categories[questionData.category] = { total: 0, correct: 0 };
      }
      updatedProgress.categories[questionData.category].total += 1;
      if (isCorrect) {
        updatedProgress.categories[questionData.category].correct += 1;
      }
    }

    // Save to localStorage and update state
    updateUserProgress(updatedProgress);
    dispatch({ type: 'UPDATE_PROGRESS', payload: updatedProgress });

    // Check for new badges
    checkForNewBadges(updatedProgress, state.badges);

    return { levelUpInfo, newXP };
  };

  // Check for new badges
  const checkForNewBadges = (progress, currentBadges) => {
    badges.forEach(badge => {
      if (currentBadges.includes(badge.id)) return; // Already earned

      let shouldAward = false;

      switch (badge.requirement.type) {
        case 'questions':
          if (progress.totalQuestions >= badge.requirement.count) {
            shouldAward = true;
          }
          break;
        
        case 'category':
          const categoryProgress = progress.categories[badge.requirement.category];
          if (categoryProgress && categoryProgress.total >= badge.requirement.count) {
            shouldAward = true;
          }
          break;
        
        case 'level':
          if (progress.level >= badge.requirement.count) {
            shouldAward = true;
          }
          break;
        
        case 'streak':
          if (progress.bestStreak >= badge.requirement.count) {
            shouldAward = true;
          }
          break;
        
        case 'perfect_quiz':
          // This would be checked when a quiz is completed
          break;
        
        case 'speed':
          // This would be checked when a quiz is completed
          break;
        
        case 'challenge_wins':
          if (progress.challengeWins >= badge.requirement.count) {
            shouldAward = true;
          }
          break;
        
        case 'all_categories':
          const categoryCount = Object.keys(progress.categories).length;
          if (categoryCount >= 7) { // Assuming 7 categories
            shouldAward = true;
          }
          break;
        
        case 'early_bird':
          const earlyHour = new Date().getHours();
          if (earlyHour < 8) {
            shouldAward = true;
          }
          break;
        
        case 'night_owl':
          const nightHour = new Date().getHours();
          if (nightHour >= 22) {
            shouldAward = true;
          }
          break;
      }

      if (shouldAward) {
        awardBadge(badge.id);
      }
    });
  };

  // Award a badge
  const awardBadge = (badgeId) => {
    const badge = badges.find(b => b.id === badgeId);
    if (badge) {
      addUserBadge(badgeId);
      dispatch({ type: 'ADD_BADGE', payload: badgeId });
      
      // Add XP reward for the badge
      addXP(badge.xpReward);
      
      // You could also show a notification here
      console.log(`🎉 New badge earned: ${badge.name}!`);
    }
  };

  // Update quiz statistics
  const updateQuizStats = (quizData) => {
    const { correctAnswers, totalQuestions, timeSpent, accuracy } = quizData;
    
    const updatedStats = {
      ...state.stats,
      questionsAnswered: state.stats.questionsAnswered + totalQuestions,
      quizzesCompleted: state.stats.quizzesCompleted + 1,
      totalTime: state.stats.totalTime + timeSpent
    };

    // Calculate new accuracy
    const totalCorrect = state.stats.questionsAnswered * (state.stats.accuracy / 100) + correctAnswers;
    const totalAnswered = state.stats.questionsAnswered + totalQuestions;
    updatedStats.accuracy = totalCorrect / totalAnswered * 100;

    // Calculate new average time
    updatedStats.averageTime = updatedStats.totalTime / updatedStats.quizzesCompleted;

    // Check for perfect score
    if (accuracy === 100 && totalQuestions >= 10) {
      updatedStats.perfectScores = state.stats.perfectScores + 1;
    }

    // Update localStorage and state
    updateUserStats(updatedStats);
    dispatch({ type: 'UPDATE_STATS', payload: updatedStats });
  };

  // Reset user data
  const resetUser = () => {
    localStorage.clear();
    dispatch({ type: 'RESET_USER' });
  };

  // Record a challenge mode result (wins/losses + persist recent scores)
  const recordChallengeResult = (player1Score, player2Score, winner) => {
    const updatedProgress = { ...state.progress };
    if (winner === 1) {
      updatedProgress.challengeWins = (updatedProgress.challengeWins || 0) + 1;
    } else if (winner === 2) {
      updatedProgress.challengeLosses = (updatedProgress.challengeLosses || 0) + 1;
    }

    updateUserProgress(updatedProgress);
    dispatch({ type: 'UPDATE_PROGRESS', payload: updatedProgress });

    // Persist the score history and re-check badges tied to challenge wins
    saveChallengeScore(player1Score, player2Score, winner);
    checkForNewBadges(updatedProgress, state.badges);
  };

  const value = {
    ...state,
    addXP,
    updateQuizStats,
    awardBadge,
    resetUser,
    checkForNewBadges,
    recordChallengeResult
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
