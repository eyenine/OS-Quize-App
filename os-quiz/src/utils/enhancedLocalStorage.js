// Enhanced localStorage utilities for new features
// This file extends the existing localStorage.js without modifying it

const ENHANCED_STORAGE_KEYS = {
  QUESTS: 'os_quiz_enhanced_quests',
  MISSIONS: 'os_quiz_enhanced_missions',
  LIFELINES: 'os_quiz_enhanced_lifelines',
  STORY_PROGRESS: 'os_quiz_enhanced_story_progress',
  FLASHCARD_PROGRESS: 'os_quiz_enhanced_flashcard_progress',
  DIAGRAM_PROGRESS: 'os_quiz_enhanced_diagram_progress',
  SCENARIO_PROGRESS: 'os_quiz_enhanced_scenario_progress',
  DAILY_STREAKS: 'os_quiz_enhanced_daily_streaks',
  SOUND_SETTINGS: 'os_quiz_enhanced_sound_settings',
  ANIMATION_SETTINGS: 'os_quiz_enhanced_animation_settings'
};

// Quest and Mission Management
export const getQuests = () => {
  try {
    const quests = localStorage.getItem(ENHANCED_STORAGE_KEYS.QUESTS);
    return quests ? JSON.parse(quests) : [];
  } catch (error) {
    console.error('Error getting quests:', error);
    return [];
  }
};

export const updateQuest = (questId, updates) => {
  try {
    const quests = getQuests();
    const updatedQuests = quests.map(quest => 
      quest.id === questId ? { ...quest, ...updates } : quest
    );
    localStorage.setItem(ENHANCED_STORAGE_KEYS.QUESTS, JSON.stringify(updatedQuests));
    return true;
  } catch (error) {
    console.error('Error updating quest:', error);
    return false;
  }
};

export const resetDailyQuests = () => {
  try {
    const quests = getQuests();
    const resetQuests = quests.map(quest => ({
      ...quest,
      current: 0,
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString() // 24 hours from now
    }));
    localStorage.setItem(ENHANCED_STORAGE_KEYS.QUESTS, JSON.stringify(resetQuests));
    return true;
  } catch (error) {
    console.error('Error resetting daily quests:', error);
    return false;
  }
};

export const getMissions = () => {
  try {
    const missions = localStorage.getItem(ENHANCED_STORAGE_KEYS.MISSIONS);
    return missions ? JSON.parse(missions) : [];
  } catch (error) {
    console.error('Error getting missions:', error);
    return [];
  }
};

export const updateMission = (missionId, updates) => {
  try {
    const missions = getMissions();
    const updatedMissions = missions.map(mission => 
      mission.id === missionId ? { ...mission, ...updates } : mission
    );
    localStorage.setItem(ENHANCED_STORAGE_KEYS.MISSIONS, JSON.stringify(updatedMissions));
    return true;
  } catch (error) {
    console.error('Error updating mission:', error);
    return false;
  }
};

export const resetWeeklyMissions = () => {
  try {
    const missions = getMissions();
    const resetMissions = missions.map(mission => ({
      ...mission,
      current: 0,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString() // 7 days from now
    }));
    localStorage.setItem(ENHANCED_STORAGE_KEYS.MISSIONS, JSON.stringify(resetMissions));
    return true;
  } catch (error) {
    console.error('Error resetting weekly missions:', error);
    return false;
  }
};

// Lifeline Management
export const getLifelines = () => {
  try {
    const lifelines = localStorage.getItem(ENHANCED_STORAGE_KEYS.LIFELINES);
    return lifelines ? JSON.parse(lifelines) : [];
  } catch (error) {
    console.error('Error getting lifelines:', error);
    return [];
  }
};

export const updateLifeline = (lifelineId, updates) => {
  try {
    const lifelines = getLifelines();
    const updatedLifelines = lifelines.map(lifeline => 
      lifeline.id === lifelineId ? { ...lifeline, ...updates } : lifeline
    );
    localStorage.setItem(ENHANCED_STORAGE_KEYS.LIFELINES, JSON.stringify(updatedLifelines));
    return true;
  } catch (error) {
    console.error('Error updating lifeline:', error);
    return false;
  }
};

export const useLifeline = (lifelineId) => {
  try {
    const lifelines = getLifelines();
    const lifeline = lifelines.find(l => l.id === lifelineId);
    
    if (!lifeline || lifeline.uses >= lifeline.maxUses) {
      return false;
    }
    
    const updatedLifelines = lifelines.map(l => 
      l.id === lifelineId ? { ...l, uses: (l.uses || 0) + 1 } : l
    );
    
    localStorage.setItem(ENHANCED_STORAGE_KEYS.LIFELINES, JSON.stringify(updatedLifelines));
    return true;
  } catch (error) {
    console.error('Error using lifeline:', error);
    return false;
  }
};

// Story Mode Progress
export const getStoryProgress = () => {
  try {
    const progress = localStorage.getItem(ENHANCED_STORAGE_KEYS.STORY_PROGRESS);
    return progress ? JSON.parse(progress) : { currentChapter: 1, completedStories: [] };
  } catch (error) {
    console.error('Error getting story progress:', error);
    return { currentChapter: 1, completedStories: [] };
  }
};

export const updateStoryProgress = (updates) => {
  try {
    const currentProgress = getStoryProgress();
    const updatedProgress = { ...currentProgress, ...updates };
    localStorage.setItem(ENHANCED_STORAGE_KEYS.STORY_PROGRESS, JSON.stringify(updatedProgress));
    return true;
  } catch (error) {
    console.error('Error updating story progress:', error);
    return false;
  }
};

// Flashcard Progress
export const getFlashcardProgress = () => {
  try {
    const progress = localStorage.getItem(ENHANCED_STORAGE_KEYS.FLASHCARD_PROGRESS);
    return progress ? JSON.parse(progress) : { mastered: [], learning: [], new: [] };
  } catch (error) {
    console.error('Error getting flashcard progress:', error);
    return { mastered: [], learning: [], new: [] };
  }
};

export const updateFlashcardProgress = (cardId, status) => {
  try {
    const progress = getFlashcardProgress();
    
    // Remove from all arrays first
    progress.mastered = progress.mastered.filter(id => id !== cardId);
    progress.learning = progress.learning.filter(id => id !== cardId);
    progress.new = progress.new.filter(id => id !== cardId);
    
    // Add to appropriate array
    if (status === 'mastered') {
      progress.mastered.push(cardId);
    } else if (status === 'learning') {
      progress.learning.push(cardId);
    } else {
      progress.new.push(cardId);
    }
    
    localStorage.setItem(ENHANCED_STORAGE_KEYS.FLASHCARD_PROGRESS, JSON.stringify(progress));
    return true;
  } catch (error) {
    console.error('Error updating flashcard progress:', error);
    return false;
  }
};

// Diagram Progress
export const getDiagramProgress = () => {
  try {
    const progress = localStorage.getItem(ENHANCED_STORAGE_KEYS.DIAGRAM_PROGRESS);
    return progress ? JSON.parse(progress) : { completed: [], bestScores: {} };
  } catch (error) {
    console.error('Error getting diagram progress:', error);
    return { completed: [], bestScores: {} };
  }
};

export const updateDiagramProgress = (diagramId, score, time) => {
  try {
    const progress = getDiagramProgress();
    
    if (!progress.completed.includes(diagramId)) {
      progress.completed.push(diagramId);
    }
    
    if (!progress.bestScores[diagramId] || score > progress.bestScores[diagramId].score) {
      progress.bestScores[diagramId] = { score, time, date: new Date().toISOString() };
    }
    
    localStorage.setItem(ENHANCED_STORAGE_KEYS.DIAGRAM_PROGRESS, JSON.stringify(progress));
    return true;
  } catch (error) {
    console.error('Error updating diagram progress:', error);
    return false;
  }
};

// Scenario Progress
export const getScenarioProgress = () => {
  try {
    const progress = localStorage.getItem(ENHANCED_STORAGE_KEYS.SCENARIO_PROGRESS);
    return progress ? JSON.parse(progress) : { completed: [], choices: {} };
  } catch (error) {
    console.error('Error getting scenario progress:', error);
    return { completed: [], choices: {} };
  }
};

export const updateScenarioProgress = (scenarioId, choice, outcome) => {
  try {
    const progress = getScenarioProgress();
    
    if (!progress.completed.includes(scenarioId)) {
      progress.completed.push(scenarioId);
    }
    
    progress.choices[scenarioId] = { choice, outcome, date: new Date().toISOString() };
    
    localStorage.setItem(ENHANCED_STORAGE_KEYS.SCENARIO_PROGRESS, JSON.stringify(progress));
    return true;
  } catch (error) {
    console.error('Error updating scenario progress:', error);
    return false;
  }
};

// Daily Streaks
export const getDailyStreaks = () => {
  try {
    const streaks = localStorage.getItem(ENHANCED_STORAGE_KEYS.DAILY_STREAKS);
    return streaks ? JSON.parse(streaks) : { current: 0, best: 0, lastDate: null };
  } catch (error) {
    console.error('Error getting daily streaks:', error);
    return { current: 0, best: 0, lastDate: null };
  }
};

export const updateDailyStreak = () => {
  try {
    const streaks = getDailyStreaks();
    const today = new Date().toDateString();
    
    if (streaks.lastDate === today) {
      return streaks; // Already updated today
    }
    
    if (streaks.lastDate === new Date(Date.now() - 24 * 60 * 60 * 1000).toDateString()) {
      // Consecutive day
      streaks.current += 1;
    } else {
      // Break in streak
      streaks.current = 1;
    }
    
    streaks.best = Math.max(streaks.best, streaks.current);
    streaks.lastDate = today;
    
    localStorage.setItem(ENHANCED_STORAGE_KEYS.DAILY_STREAKS, JSON.stringify(streaks));
    return streaks;
  } catch (error) {
    console.error('Error updating daily streak:', error);
    return { current: 0, best: 0, lastDate: null };
  }
};

// Sound and Animation Settings
export const getSoundSettings = () => {
  try {
    const settings = localStorage.getItem(ENHANCED_STORAGE_KEYS.SOUND_SETTINGS);
    return settings ? JSON.parse(settings) : { enabled: true, volume: 0.7 };
  } catch (error) {
    console.error('Error getting sound settings:', error);
    return { enabled: true, volume: 0.7 };
  }
};

export const updateSoundSettings = (updates) => {
  try {
    const currentSettings = getSoundSettings();
    const updatedSettings = { ...currentSettings, ...updates };
    localStorage.setItem(ENHANCED_STORAGE_KEYS.SOUND_SETTINGS, JSON.stringify(updatedSettings));
    return true;
  } catch (error) {
    console.error('Error updating sound settings:', error);
    return false;
  }
};

export const getAnimationSettings = () => {
  try {
    const settings = localStorage.getItem(ENHANCED_STORAGE_KEYS.ANIMATION_SETTINGS);
    return settings ? JSON.parse(settings) : { enabled: true, reducedMotion: false };
  } catch (error) {
    console.error('Error getting animation settings:', error);
    return { enabled: true, reducedMotion: false };
  }
};

export const updateAnimationSettings = (updates) => {
  try {
    const currentSettings = getAnimationSettings();
    const updatedSettings = { ...currentSettings, ...updates };
    localStorage.setItem(ENHANCED_STORAGE_KEYS.ANIMATION_SETTINGS, JSON.stringify(updatedSettings));
    return true;
  } catch (error) {
    console.error('Error updating animation settings:', error);
    return false;
  }
};

// Initialize enhanced features
export const initializeEnhancedFeatures = () => {
  try {
    // Initialize quests if they don't exist
    if (!localStorage.getItem(ENHANCED_STORAGE_KEYS.QUESTS)) {
      localStorage.setItem(ENHANCED_STORAGE_KEYS.QUESTS, JSON.stringify([]));
    }
    
    // Initialize missions if they don't exist
    if (!localStorage.getItem(ENHANCED_STORAGE_KEYS.MISSIONS)) {
      localStorage.setItem(ENHANCED_STORAGE_KEYS.MISSIONS, JSON.stringify([]));
    }
    
    // Initialize lifelines if they don't exist
    if (!localStorage.getItem(ENHANCED_STORAGE_KEYS.LIFELINES)) {
      localStorage.setItem(ENHANCED_STORAGE_KEYS.LIFELINES, JSON.stringify([]));
    }
    
    return true;
  } catch (error) {
    console.error('Error initializing enhanced features:', error);
    return false;
  }
};

// Clean up old data (optional maintenance function)
export const cleanupOldData = () => {
  try {
    const now = new Date();
    
    // Clean up expired quests
    const quests = getQuests();
    const validQuests = quests.filter(quest => {
      if (!quest.expiresAt) return true;
      return new Date(quest.expiresAt) > now;
    });
    localStorage.setItem(ENHANCED_STORAGE_KEYS.QUESTS, JSON.stringify(validQuests));
    
    // Clean up expired missions
    const missions = getMissions();
    const validMissions = missions.filter(mission => {
      if (!mission.expiresAt) return true;
      return new Date(mission.expiresAt) > now;
    });
    localStorage.setItem(ENHANCED_STORAGE_KEYS.MISSIONS, JSON.stringify(validMissions));
    
    return true;
  } catch (error) {
    console.error('Error cleaning up old data:', error);
    return false;
  }
};


