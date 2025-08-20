import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Play, 
  Settings, 
  Trophy, 
  Target, 
  BookOpen, 
  RotateCcw, 
  BarChart3,
  Clock,
  Star,
  Zap,
  ArrowLeft
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../contexts/UserContext';
import QuizCard from '../components/QuizCard';
import ScenarioQuizCard from '../components/ScenarioQuizCard';
import DiagramDragDrop from '../components/DiagramDragDrop';
import FlashcardMode from '../components/FlashcardMode';
import QuestCard from '../components/QuestCard';
import { quizData } from '../data/quizData';
import { 
  enhancedQuizData, 
  dailyQuests, 
  weeklyMissions
} from '../data/enhancedQuizData';
import { 
  enhancedBadges,
  allEnhancedQuestions,
  enhancedScenarioQuestions,
  enhancedDiagramQuestions,
  enhancedFlashcardQuestions,
  enhancedMCQQuestions
} from '../data/questionBuilderData';
import { 
  getQuests, 
  updateQuest, 
  getMissions, 
  updateMission,
  initializeEnhancedFeatures 
} from '../utils/enhancedLocalStorage';

const EnhancedQuizMode = () => {
  const navigate = useNavigate();
  const { progress, addXP, addBadge } = useUser();
  
  // Create comprehensive quiz data locally to avoid circular dependency
  const comprehensiveQuizData = [
    // Include original enhanced questions
    ...enhancedQuizData,
    
    // Include Question Builder enhanced questions with fallbacks
    ...(enhancedScenarioQuestions || []),
    ...(enhancedDiagramQuestions || []),
    ...(enhancedFlashcardQuestions || []),
    ...(enhancedMCQQuestions || [])
  ];
  
  const [currentMode, setCurrentMode] = useState('classic'); // classic, scenario, diagram, flashcard
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [isQuizActive, setIsQuizActive] = useState(false);
  const [quizResults, setQuizResults] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [isTimed, setIsTimed] = useState(false);
  const [timeLimit, setTimeLimit] = useState(30);
  const [showHint, setShowHint] = useState(true);
  const [showExplanation, setShowExplanation] = useState(true);
  
  // Enhanced features state
  const [quests, setQuests] = useState([]);
  const [missions, setMissions] = useState([]);
  const [showQuests, setShowQuests] = useState(false);
  const [streakMultiplier, setStreakMultiplier] = useState(1);

  // Initialize enhanced features
  useEffect(() => {
    console.log('=== EnhancedQuizMode: Initializing enhanced features ===');
    console.log('Enhanced quiz data imported:', enhancedQuizData);
    console.log('Enhanced quiz data length:', enhancedQuizData?.length);
    console.log('Enhanced quiz data types:', enhancedQuizData?.map(q => q.type));
    
    // Test comprehensive data
    console.log('Comprehensive quiz data length:', comprehensiveQuizData?.length);
    console.log('Comprehensive quiz data types:', comprehensiveQuizData?.map(q => q.type));
    
    // Test Question Builder data directly
    console.log('Enhanced scenario questions:', enhancedScenarioQuestions?.length);
    console.log('Enhanced diagram questions:', enhancedDiagramQuestions?.length);
    console.log('Enhanced flashcard questions:', enhancedFlashcardQuestions?.length);
    console.log('Enhanced MCQ questions:', enhancedMCQQuestions?.length);
    
    // Test individual question data
    if (enhancedScenarioQuestions && enhancedScenarioQuestions.length > 0) {
      console.log('First scenario question:', enhancedScenarioQuestions[0]);
    }
    if (enhancedDiagramQuestions && enhancedDiagramQuestions.length > 0) {
      console.log('First diagram question:', enhancedDiagramQuestions[0]);
    }
    if (enhancedFlashcardQuestions && enhancedFlashcardQuestions.length > 0) {
      console.log('First flashcard question:', enhancedFlashcardQuestions[0]);
    }
    
    // Test comprehensive data filtering
    const scenarioQuestions = comprehensiveQuizData.filter(q => q.type === 'scenario');
    const diagramQuestions = comprehensiveQuizData.filter(q => q.type === 'diagram');
    const flashcardQuestions = comprehensiveQuizData.filter(q => q.type === 'flashcard');
    
    console.log('Comprehensive data - Scenario questions:', scenarioQuestions.length);
    console.log('Comprehensive data - Diagram questions:', diagramQuestions.length);
    console.log('Comprehensive data - Flashcard questions:', flashcardQuestions.length);
    
    // Test getQuestionsForMode function
    console.log('Testing getQuestionsForMode function...');
    const testScenarioQuestions = getQuestionsForMode('scenario', 'all', 'all');
    const testDiagramQuestions = getQuestionsForMode('diagram', 'all', 'all');
    const testFlashcardQuestions = getQuestionsForMode('flashcard', 'all', 'all');
    
    console.log('getQuestionsForMode - Scenario:', testScenarioQuestions.length);
    console.log('getQuestionsForMode - Diagram:', testDiagramQuestions.length);
    console.log('getQuestionsForMode - Flashcard:', testFlashcardQuestions.length);
    
    try {
      initializeEnhancedFeatures();
      loadQuestsAndMissions();
      console.log('EnhancedQuizMode: Enhanced features initialized successfully');
    } catch (error) {
      console.error('EnhancedQuizMode: Error initializing enhanced features:', error);
    }
  }, []);

  const loadQuestsAndMissions = () => {
    const userQuests = getQuests();
    const userMissions = getMissions();
    
    if (userQuests.length === 0) {
      // Initialize with default quests
      const initializedQuests = dailyQuests.map(quest => ({
        ...quest,
        current: 0,
        claimed: false,
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()
      }));
      setQuests(initializedQuests);
    } else {
      setQuests(userQuests);
    }
    
    if (userMissions.length === 0) {
      // Initialize with default missions
      const initializedMissions = weeklyMissions.map(mission => ({
        ...mission,
        current: 0,
        claimed: false,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
      }));
      setMissions(initializedMissions);
    } else {
      setMissions(userMissions);
    }
  };

  const getQuestionsForMode = (mode, category = 'all', difficulty = 'all') => {
    let allQuestions = [];
    
    try {
      console.log('=== getQuestionsForMode called ===');
      console.log('Mode:', mode);
      console.log('Category:', category);
      console.log('Difficulty:', difficulty);
      console.log('Comprehensive quiz data available:', comprehensiveQuizData?.length || 0);
      console.log('Enhanced questions available:', allEnhancedQuestions?.length || 0);
      console.log('Classic quiz data available:', quizData?.length || 0);
      
      // For enhanced modes, prioritize enhanced questions
      if (mode === 'scenario') {
        const scenarioQuestions = comprehensiveQuizData.filter(q => q.type === 'scenario');
        console.log('Found scenario questions in comprehensive data:', scenarioQuestions.length);
        if (scenarioQuestions.length > 0) {
          console.log('Sample scenario question:', scenarioQuestions[0]);
        }
        allQuestions.push(...scenarioQuestions);
        
        // Add some classic questions as backup if we don't have enough enhanced ones
        if (allQuestions.length < 10) {
          const backupQuestions = quizData.filter(q => q.type === 'mcq').slice(0, 10 - allQuestions.length);
          allQuestions.push(...backupQuestions);
        }
      } else if (mode === 'diagram') {
        const diagramQuestions = comprehensiveQuizData.filter(q => q.type === 'diagram');
        console.log('Found diagram questions in comprehensive data:', diagramQuestions.length);
        if (diagramQuestions.length > 0) {
          console.log('Sample diagram question:', diagramQuestions[0]);
        }
        allQuestions.push(...diagramQuestions);
        
        // Add some classic questions as backup if we don't have enough enhanced ones
        if (allQuestions.length < 10) {
          const backupQuestions = quizData.filter(q => q.type === 'mcq').slice(0, 10 - allQuestions.length);
          allQuestions.push(...backupQuestions);
        }
      } else if (mode === 'flashcard') {
        const flashcardQuestions = comprehensiveQuizData.filter(q => q.type === 'flashcard');
        console.log('Found flashcard questions in comprehensive data:', flashcardQuestions.length);
        if (flashcardQuestions.length > 0) {
          console.log('Sample flashcard question:', flashcardQuestions[0]);
        }
        allQuestions.push(...flashcardQuestions);
        
        // Add some classic questions as backup if we don't have enough enhanced ones
        if (allQuestions.length < 10) {
          const backupQuestions = quizData.filter(q => q.type === 'mcq').slice(0, 10 - allQuestions.length);
          allQuestions.push(...backupQuestions);
        }
      } else if (mode === 'classic') {
        // For classic mode, prioritize original quiz data but include some enhanced questions
        allQuestions.push(...quizData);
        const enhancedMCQs = comprehensiveQuizData.filter(q => q.type === 'mcq');
        console.log('Enhanced MCQs found:', enhancedMCQs.length);
        allQuestions.push(...enhancedMCQs);
      }
      
      console.log('Total questions before filtering:', allQuestions.length);
      console.log('Question types before filtering:', allQuestions.map(q => q.type));
      
      // Filter by category if specified
      if (category !== 'all') {
        const beforeCategoryFilter = allQuestions.length;
        allQuestions = allQuestions.filter(q => q.category === category);
        console.log('Questions after category filter:', allQuestions.length, '(filtered from', beforeCategoryFilter, ')');
      }
      
      // Filter by difficulty if specified
      if (difficulty !== 'all') {
        const beforeDifficultyFilter = allQuestions.length;
        allQuestions = allQuestions.filter(q => q.difficulty === parseInt(difficulty));
        console.log('Questions after difficulty filter:', allQuestions.length, '(filtered from', beforeDifficultyFilter, ')');
      }
      
      // Shuffle questions for variety
      allQuestions = allQuestions.sort(() => Math.random() - 0.5);
      
      // For enhanced modes, ensure we have enough questions and prioritize enhanced ones
      if (mode === 'scenario' || mode === 'diagram' || mode === 'flashcard') {
        // First, get all enhanced questions of the selected type
        const enhancedQuestions = allQuestions.filter(q => q.type === mode);
        // Then, get classic questions as backup
        const classicQuestions = allQuestions.filter(q => q.type !== mode);
        
        // Combine: enhanced questions first, then classic questions
        allQuestions = [...enhancedQuestions, ...classicQuestions];
        
        // Limit to reasonable number but ensure enhanced questions are included
        if (allQuestions.length > 20) {
          // Keep all enhanced questions and fill the rest with classic
          const enhancedCount = enhancedQuestions.length;
          const classicToKeep = Math.min(20 - enhancedCount, classicQuestions.length);
          allQuestions = [
            ...enhancedQuestions,
            ...classicQuestions.slice(0, classicToKeep)
          ];
        }
      } else {
        // For classic mode, limit to reasonable number
        if (allQuestions.length > 20) {
          allQuestions = allQuestions.slice(0, 20);
        }
      }
      
      console.log('Final questions for mode:', allQuestions.length);
      console.log('Final question types:', allQuestions.map(q => q.type));
      console.log('Final question sources:', allQuestions.map(q => q.source || 'classic'));
      
      return allQuestions;
    } catch (error) {
      console.error('Error getting questions for mode:', error);
      console.error('Error stack:', error.stack);
      // Fallback to classic questions only
      return quizData.slice(0, 10);
    }
  };

  const startQuiz = () => {
    try {
      console.log('Starting quiz with mode:', currentMode);
      console.log('Selected category:', selectedCategory);
      console.log('Selected difficulty:', selectedDifficulty);
      
      const quizQuestions = getQuestionsForMode(currentMode, selectedCategory, selectedDifficulty);
      console.log('Questions loaded:', quizQuestions.length);
      
      if (quizQuestions.length === 0) {
        alert('No questions available for the selected criteria. Please try different settings.');
        return;
      }
      
      setQuestions(quizQuestions);
      setCurrentQuestionIndex(0);
      setIsQuizActive(true);
      setShowResults(false);
      setQuizResults([]);
      setStreakMultiplier(1);
      
      console.log('Quiz started successfully');
    } catch (error) {
      console.error('Error starting quiz:', error);
      alert('Error starting quiz. Please try again.');
    }
  };

  const handleAnswer = (answerData) => {
    const newResults = [...quizResults, answerData];
    setQuizResults(newResults);
    
    // Update quests and missions
    updateQuestsAndMissions(answerData);
    
    // Update streak multiplier
    if (answerData.isCorrect) {
      setStreakMultiplier(prev => Math.min(prev + 0.1, 2.0)); // Max 2x multiplier
    } else {
      setStreakMultiplier(1); // Reset on wrong answer
    }
  };

  const updateQuestsAndMissions = (answerData) => {
    // Update quests
    const updatedQuests = quests.map(quest => {
      if (quest.category === 'any' || quest.category === answerData.category) {
        if (quest.title.includes('questions') && answerData.isCorrect) {
          return { ...quest, current: quest.current + 1 };
        }
        if (quest.title.includes('perfect scores') && answerData.isCorrect) {
          return { ...quest, current: quest.current + 1 };
        }
        if (quest.title.includes('under 2 minutes') && answerData.timeSpent < 120) {
          return { ...quest, current: quest.current + 1 };
        }
      }
      return quest;
    });
    
    setQuests(updatedQuests);
    
    // Update missions
    const updatedMissions = missions.map(mission => {
      if (mission.category === 'any' || mission.category === answerData.category) {
        if (mission.title.includes('quizzes')) {
          return { ...mission, current: mission.current + 1 };
        }
        if (mission.title.includes('categories') && answerData.isCorrect) {
          // This would need more complex logic for category mastery
          return mission;
        }
      }
      return mission;
    });
    
    setMissions(updatedMissions);
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      finishQuiz();
    }
  };

  const finishQuiz = () => {
    setIsQuizActive(false);
    setShowResults(true);
    
    // Calculate final results
    const correctAnswers = quizResults.filter(r => r.isCorrect).length;
    const totalQuestions = quizResults.length;
    const accuracy = (correctAnswers / totalQuestions) * 100;
    const totalTime = quizResults.reduce((sum, r) => sum + r.timeSpent, 0);
    const averageTime = totalTime / totalQuestions;
    
    // Apply streak multiplier to final XP
    const totalXP = quizResults.reduce((sum, r) => sum + r.xpEarned, 0) * streakMultiplier;
    
    // Add bonus XP for completion
    const completionBonus = Math.floor(accuracy / 10) * 10; // 10 XP per 10% accuracy
    addXP(completionBonus, {
      isCorrect: true,
      category: 'quiz_completion',
      difficulty: 1,
      timeSpent: 0,
      questionType: 'completion_bonus'
    });
    
    setQuizResults(prev => [...prev, {
      type: 'completion',
      accuracy,
      totalTime,
      averageTime,
      streakMultiplier,
      completionBonus
    }]);
  };

  const resetQuiz = () => {
    setCurrentQuestionIndex(0);
    setIsQuizActive(false);
    setQuizResults([]);
    setShowResults(false);
    setStreakMultiplier(1);
  };

  const claimQuestReward = (questId) => {
    const quest = quests.find(q => q.id === questId);
    if (quest && quest.reward) {
      // Add XP reward
      if (quest.reward.xp) {
        addXP(quest.reward.xp, {
          isCorrect: true,
          category: 'quest_reward',
          difficulty: 1,
          timeSpent: 0,
          questionType: 'quest_completion'
        });
      }
      
      // Add badge reward
      if (quest.reward.badge) {
        addBadge(quest.reward.badge);
      }
      
      // Mark quest as claimed
      const updatedQuests = quests.map(q => 
        q.id === questId ? { ...q, claimed: true } : q
      );
      setQuests(updatedQuests);
      
      // Update localStorage
      updateQuest(questId, { claimed: true });
    }
  };

  const claimMissionReward = (missionId) => {
    const mission = missions.find(m => m.id === missionId);
    if (mission && mission.reward) {
      // Add XP reward
      if (mission.reward.xp) {
        addXP(mission.reward.xp, {
          isCorrect: true,
          category: 'mission_reward',
          difficulty: 1,
          timeSpent: 0,
          questionType: 'mission_completion'
        });
      }
      
      // Add badge reward
      if (mission.reward.badge) {
        addBadge(mission.reward.badge);
      }
      
      // Mark mission as claimed
      const updatedMissions = missions.map(m => 
        m.id === missionId ? { ...m, claimed: true } : m
      );
      setMissions(updatedMissions);
      
      // Update localStorage
      updateMission(missionId, { claimed: true });
    }
  };

  const renderQuizCard = () => {
    if (!questions[currentQuestionIndex]) {
      return (
        <div className="text-center py-12">
          <p className="text-gray-600">No questions available for this mode.</p>
        </div>
      );
    }

    const currentQuestion = questions[currentQuestionIndex];
    
    try {
      switch (currentQuestion.type) {
        case 'scenario':
          return (
            <ScenarioQuizCard
              question={currentQuestion}
              onAnswer={handleAnswer}
              onNext={handleNext}
              questionNumber={currentQuestionIndex + 1}
              totalQuestions={questions.length}
              showExplanation={showExplanation}
              isTimed={isTimed}
              timeLimit={timeLimit}
              showHint={showHint}
            />
          );
        
        case 'diagram':
          return (
            <DiagramDragDrop
              question={currentQuestion}
              onAnswer={handleAnswer}
              onNext={handleNext}
              questionNumber={currentQuestionIndex + 1}
              totalQuestions={questions.length}
              showExplanation={showExplanation}
              isTimed={isTimed}
              timeLimit={timeLimit}
              showHint={showHint}
            />
          );
        
        case 'flashcard':
          return (
            <FlashcardMode
              question={currentQuestion}
              onAnswer={handleAnswer}
              onNext={handleNext}
              questionNumber={currentQuestionIndex + 1}
              totalQuestions={questions.length}
              showExplanation={showExplanation}
              showHint={showHint}
            />
          );
        
        default:
          // Classic quiz types (MCQ, True/False, Matching)
          return (
            <QuizCard
              question={currentQuestion}
              onAnswer={handleAnswer}
              onNext={handleNext}
              questionNumber={currentQuestionIndex + 1}
              totalQuestions={questions.length}
              showExplanation={showExplanation}
              isTimed={isTimed}
              timeLimit={timeLimit}
              showHint={showHint}
            />
          );
      }
    } catch (error) {
      console.error('Error rendering quiz card:', error);
      return (
        <div className="text-center py-12">
          <p className="text-red-600">Error loading question. Please try again.</p>
          <button
            onClick={handleNext}
            className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg"
          >
            Skip Question
          </button>
        </div>
      );
    }
  };

  const renderQuizSetup = () => {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 relative overflow-hidden"
      >
        {/* Background decorative elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-200/20 to-purple-200/20 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-indigo-200/20 to-pink-200/20 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-cyan-200/10 to-blue-200/10 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto p-6">
          {/* Back Button */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-6"
          >
            <motion.button
              whileHover={{ scale: 1.05, x: -5 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/quiz')}
              className="flex items-center gap-2 bg-white/80 hover:bg-white backdrop-blur-sm border border-gray-200 hover:border-gray-300 text-gray-700 hover:text-gray-900 px-4 py-2 rounded-lg shadow-sm hover:shadow-md transition-all duration-200"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Quiz
            </motion.button>
          </motion.div>

          {/* Enhanced Header */}
          <motion.div 
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full mb-6 shadow-2xl">
              <Trophy className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent mb-4">
              Enhanced Quiz Mode
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Choose your quiz type and challenge yourself with advanced features! 
              <span className="block text-sm text-gray-500 mt-2">🎯 Master scenarios • 🧩 Solve diagrams • 📚 Study flashcards</span>
            </p>
          </motion.div>

        {/* Quiz Type Selection */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12"
        >
          {[
            { 
              id: 'classic', 
              name: 'Classic', 
              icon: Play, 
              color: 'blue', 
              desc: 'Traditional MCQs',
              gradient: 'from-blue-500 to-cyan-500',
              bgGradient: 'from-blue-50 to-cyan-50',
              borderColor: 'border-blue-300',
              iconColor: 'text-blue-600'
            },
            { 
              id: 'scenario', 
              name: 'Scenario', 
              icon: Target, 
              color: 'purple', 
              desc: 'Real-world situations',
              gradient: 'from-purple-500 to-pink-500',
              bgGradient: 'from-purple-50 to-pink-50',
              borderColor: 'border-purple-300',
              iconColor: 'text-purple-600'
            },
            { 
              id: 'diagram', 
              name: 'Diagram', 
              icon: BarChart3, 
              color: 'green', 
              desc: 'Drag & drop puzzles',
              gradient: 'from-green-500 to-emerald-500',
              bgGradient: 'from-green-50 to-emerald-50',
              borderColor: 'border-green-300',
              iconColor: 'text-green-600'
            },
            { 
              id: 'flashcard', 
              name: 'Flashcard', 
              icon: BookOpen, 
              color: 'orange', 
              desc: 'Study & review',
              gradient: 'from-orange-500 to-red-500',
              bgGradient: 'from-orange-50 to-red-50',
              borderColor: 'border-orange-300',
              iconColor: 'text-orange-600'
            }
          ].map((mode, index) => (
            <motion.button
              key={mode.id}
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              whileHover={{ 
                scale: 1.05, 
                y: -5,
                transition: { duration: 0.2 }
              }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                console.log('Setting quiz mode to:', mode.id);
                setCurrentMode(mode.id);
              }}
              className={`group relative p-8 rounded-2xl border-2 transition-all duration-300 shadow-lg hover:shadow-2xl ${
                currentMode === mode.id
                  ? `border-${mode.color}-400 bg-gradient-to-br ${mode.bgGradient} shadow-${mode.color}-200/50`
                  : `border-gray-200 bg-white/80 backdrop-blur-sm hover:border-${mode.color}-300 hover:bg-gradient-to-br ${mode.bgGradient}`
              }`}
            >
              {/* Hover effect overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${mode.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300 rounded-2xl`}></div>
              
              {/* Icon with enhanced styling */}
              <div className={`relative z-10 w-16 h-16 mx-auto mb-4 p-3 rounded-2xl bg-gradient-to-br ${mode.gradient} shadow-lg group-hover:shadow-xl transition-all duration-300`}>
                <mode.icon className="w-10 h-10 text-white" />
              </div>
              
              {/* Content */}
              <div className="relative z-10 text-center">
                <div className={`font-bold text-xl text-gray-800 mb-2 group-hover:text-${mode.color}-700 transition-colors duration-300`}>
                  {mode.name}
                </div>
                <div className="text-sm text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
                  {mode.desc}
                </div>
              </div>
              
              {/* Selection indicator */}
              {currentMode === mode.id && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className={`absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-br ${mode.gradient} rounded-full flex items-center justify-center shadow-lg`}
                >
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </motion.div>
              )}
            </motion.button>
          ))}
        </motion.div>

        {/* Enhanced Debug Info */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-gradient-to-r from-gray-50 to-gray-100 p-6 rounded-2xl mb-8 border border-gray-200/50 shadow-lg backdrop-blur-sm"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <BarChart3 className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-lg font-bold text-gray-800">System Status & Debug Info</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div className="bg-white/60 p-4 rounded-xl border border-gray-200/50">
              <div className="text-sm text-gray-600 mb-1">Current Mode</div>
              <div className="text-lg font-bold text-blue-600">{currentMode}</div>
            </div>
            <div className="bg-white/60 p-4 rounded-xl border border-gray-200/50">
              <div className="text-sm text-gray-600 mb-1">Total Questions</div>
              <div className="text-lg font-bold text-green-600">{comprehensiveQuizData.length}</div>
            </div>
            <div className="bg-white/60 p-4 rounded-xl border border-gray-200/50">
              <div className="text-sm text-gray-600 mb-1">Enhanced Questions</div>
              <div className="text-lg font-bold text-purple-600">{allEnhancedQuestions.length}</div>
            </div>
            <div className="bg-white/60 p-4 rounded-xl border border-gray-200/50">
              <div className="text-sm text-gray-600 mb-1">Classic Questions</div>
              <div className="text-lg font-bold text-orange-600">{quizData.length}</div>
            </div>
          </div>
          
          {/* Enhanced Questions Breakdown */}
          <div className="bg-white/60 p-4 rounded-xl border border-gray-200/50 mb-4">
            <div className="text-sm font-semibold text-gray-700 mb-3">Enhanced Questions by Type:</div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{comprehensiveQuizData.filter(q => q.type === 'scenario').length}</div>
                <div className="text-xs text-gray-600">Scenario</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">{comprehensiveQuizData.filter(q => q.type === 'diagram').length}</div>
                <div className="text-xs text-gray-600">Diagram</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">{comprehensiveQuizData.filter(q => q.type === 'flashcard').length}</div>
                <div className="text-xs text-gray-600">Flashcard</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">{comprehensiveQuizData.filter(q => q.type === 'mcq').length}</div>
                <div className="text-xs text-gray-600">Enhanced MCQ</div>
              </div>
            </div>
          </div>
          
          {/* Test Buttons */}
          <div className="flex flex-wrap gap-3">
            <span className="text-sm font-semibold text-gray-700 mr-2">Test Enhanced Questions:</span>
            {[
              { name: 'Test Scenario', mode: 'scenario', color: 'blue' },
              { name: 'Test Diagram', mode: 'diagram', color: 'green' },
              { name: 'Test Flashcard', mode: 'flashcard', color: 'orange' }
            ].map((test, index) => (
              <motion.button 
                key={test.mode}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  console.log(`=== Testing ${test.mode} mode ===`);
                  const testQuestions = getQuestionsForMode(test.mode, 'all', 'all');
                  console.log(`Test ${test.mode} questions:`, testQuestions);
                  console.log(`Question types:`, testQuestions.map(q => q.type));
                  console.log(`Question sources:`, testQuestions.map(q => q.source || 'classic'));
                  
                  // Show detailed info about each question
                  testQuestions.forEach((q, i) => {
                    console.log(`Question ${i + 1}:`, {
                      id: q.id,
                      type: q.type,
                      category: q.category,
                      difficulty: q.difficulty,
                      question: q.question?.substring(0, 50) + '...',
                      hasOptions: !!q.options,
                      hasAnswer: !!q.answer,
                      hasExplanation: !!q.explanation
                    });
                  });
                  
                  alert(`Loaded ${testQuestions.length} questions for ${test.mode} mode\n\nCheck console for detailed info.`);
                }}
                className={`bg-gradient-to-r from-${test.color}-500 to-${test.color}-600 hover:from-${test.color}-600 hover:to-${test.color}-700 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-md hover:shadow-lg transition-all duration-200`}
              >
                {test.name}
              </motion.button>
            ))}
            
            {/* Test Data Loading */}
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                console.log('=== Testing Data Loading ===');
                console.log('comprehensiveQuizData:', comprehensiveQuizData);
                console.log('comprehensiveQuizData length:', comprehensiveQuizData?.length);
                console.log('comprehensiveQuizData types:', comprehensiveQuizData?.map(q => q.type));
                
                // Test individual data sources
                console.log('enhancedQuizData:', enhancedQuizData);
                console.log('enhancedScenarioQuestions:', enhancedScenarioQuestions);
                console.log('enhancedDiagramQuestions:', enhancedDiagramQuestions);
                console.log('enhancedFlashcardQuestions:', enhancedFlashcardQuestions);
                console.log('enhancedMCQQuestions:', enhancedMCQQuestions);
                
                alert('Check console for data loading info');
              }}
              className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-md hover:shadow-lg transition-all duration-200"
            >
              Test Data Loading
            </motion.button>
            
            {/* Test Enhanced Questions Loading */}
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                console.log('=== Testing Enhanced Questions Loading ===');
                
                // Test each mode to see if enhanced questions are loaded
                ['scenario', 'diagram', 'flashcard'].forEach(mode => {
                  console.log(`\n--- Testing ${mode} mode ---`);
                  const questions = getQuestionsForMode(mode, 'all', 'all');
                  const enhancedCount = questions.filter(q => q.type === mode).length;
                  const classicCount = questions.filter(q => q.type !== mode).length;
                  
                  console.log(`${mode} mode: ${questions.length} total questions`);
                  console.log(`${mode} mode: ${enhancedCount} enhanced questions`);
                  console.log(`${mode} mode: ${classicCount} classic questions`);
                  console.log(`${mode} mode question types:`, questions.map(q => q.type));
                });
                
                alert('Check console for enhanced questions loading test');
              }}
              className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-md hover:shadow-lg transition-all duration-200"
            >
              Test Enhanced Loading
            </motion.button>
          </div>
        </motion.div>

        {/* Enhanced Quiz Settings */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-gradient-to-r from-white to-blue-50/50 rounded-2xl shadow-xl border border-gray-200/50 p-8 mb-12 backdrop-blur-sm"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
              <Settings className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Quiz Settings & Configuration
            </h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {/* Category Selection */}
            <div className="space-y-3">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                📚 Category
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full p-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white/80 backdrop-blur-sm shadow-sm hover:shadow-md"
              >
                <option value="all">🌐 All Categories</option>
                <option value="processes">🔄 Processes</option>
                <option value="memory">🧠 Memory</option>
                <option value="scheduling">⏰ Scheduling</option>
                <option value="file_systems">📁 File Systems</option>
                <option value="deadlock">🔒 Deadlock</option>
              </select>
            </div>

            {/* Difficulty Selection */}
            <div className="space-y-3">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                ⭐ Difficulty
              </label>
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="w-full p-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200 bg-white/80 backdrop-blur-sm shadow-sm hover:shadow-md"
              >
                <option value="all">🌟 All Difficulties</option>
                <option value="1">⭐ Beginner</option>
                <option value="2">⭐⭐ Intermediate</option>
                <option value="3">⭐⭐⭐ Advanced</option>
              </select>
            </div>

            {/* Timer Settings */}
            <div className="space-y-3">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                ⏱️ Timer
              </label>
              <div className="space-y-3">
                <label className="flex items-center p-3 bg-white/60 rounded-xl border border-gray-200/50 hover:bg-white/80 transition-colors duration-200">
                  <input
                    type="checkbox"
                    checked={isTimed}
                    onChange={(e) => setIsTimed(e.target.checked)}
                    className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                  />
                  <span className="ml-3 text-sm font-medium text-gray-700">Enable timer</span>
                </label>
                {isTimed && (
                  <select
                    value={timeLimit}
                    onChange={(e) => setTimeLimit(parseInt(e.target.value))}
                    className="w-full p-3 border-2 border-orange-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200 bg-white/80 backdrop-blur-sm shadow-sm"
                  >
                    <option value={30}>⏱️ 30 seconds</option>
                    <option value={45}>⏱️ 45 seconds</option>
                    <option value={60}>⏱️ 1 minute</option>
                    <option value={90}>⏱️ 1.5 minutes</option>
                  </select>
                )}
              </div>
            </div>
          </div>

          {/* Additional Settings */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                🎛️ Display Options
              </label>
              <div className="space-y-3">
                <label className="flex items-center p-3 bg-white/60 rounded-xl border border-gray-200/50 hover:bg-white/80 transition-colors duration-200">
                  <input
                    type="checkbox"
                    checked={showHint}
                    onChange={(e) => setShowHint(e.target.checked)}
                    className="w-5 h-5 text-purple-600 border-gray-300 rounded focus:ring-purple-500 focus:ring-2"
                  />
                  <span className="ml-3 text-sm font-medium text-gray-700">💡 Show hints</span>
                </label>
                <label className="flex items-center p-3 bg-white/60 rounded-xl border border-gray-200/50 hover:bg-white/80 transition-colors duration-200">
                  <input
                    type="checkbox"
                    checked={showExplanation}
                    onChange={(e) => setShowExplanation(e.target.checked)}
                    className="w-5 h-5 text-green-600 border-gray-300 rounded focus:ring-green-500 focus:ring-2"
                  />
                  <span className="ml-3 text-sm font-medium text-gray-700">📖 Show explanations</span>
                </label>
              </div>
            </div>

            <div className="space-y-4">
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                🔥 Current Streak
              </label>
              <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-6 rounded-xl border border-yellow-200/50">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg">
                    <Zap className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-yellow-600">
                      {progress.currentStreak} day{progress.currentStreak !== 1 ? 's' : ''}
                    </div>
                    {streakMultiplier > 1 && (
                      <div className="text-sm text-green-600 font-medium">
                        ✨ +{((streakMultiplier - 1) * 100).toFixed(0)}% XP bonus!
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Enhanced Start Quiz Button */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="text-center mb-12"
        >
          <motion.button
            whileHover={{ 
              scale: 1.05, 
              y: -2,
              transition: { duration: 0.2 }
            }}
            whileTap={{ scale: 0.95 }}
            onClick={startQuiz}
            className="group relative bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 hover:from-blue-700 hover:via-purple-700 hover:to-indigo-700 text-white px-12 py-6 rounded-2xl text-xl font-bold transition-all duration-300 shadow-2xl hover:shadow-3xl transform hover:-translate-y-1"
          >
            {/* Button background glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400 via-purple-400 to-indigo-400 rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
            
            {/* Button content */}
            <div className="relative z-10 flex items-center justify-center gap-3">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Play className="w-5 h-5 text-white" />
              </div>
              <span>Start Enhanced Quiz</span>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-2 -right-2 w-4 h-4 bg-yellow-400 rounded-full animate-pulse"></div>
            <div className="absolute -bottom-2 -left-2 w-3 h-3 bg-pink-400 rounded-full animate-pulse delay-100"></div>
          </motion.button>
          
          <p className="text-gray-500 mt-4 text-sm">
            🚀 Ready to challenge yourself? Choose your settings above and start learning!
          </p>
        </motion.div>

        {/* Enhanced Quests and Missions */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-16"
        >
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center shadow-lg">
                <Trophy className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-3xl font-bold bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent">
                Quests & Missions
              </h3>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowQuests(!showQuests)}
              className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-6 py-3 rounded-xl font-medium shadow-lg hover:shadow-xl transition-all duration-200"
            >
              {showQuests ? '👁️ Hide Quests' : '🎯 Show Quests'}
            </motion.button>
          </div>

          {showQuests && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="space-y-8"
            >
              {/* Daily Quests */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 border border-blue-200/50 shadow-lg">
                <h4 className="text-xl font-bold text-blue-800 mb-6 flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
                    <Clock className="w-5 h-5 text-white" />
                  </div>
                  Daily Quests
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {quests.filter(q => q.type === 'daily').map(quest => (
                    <QuestCard
                      key={quest.id}
                      quest={quest}
                      onClaim={claimQuestReward}
                      isCompleted={quest.current >= quest.target}
                    />
                  ))}
                </div>
              </div>

              {/* Weekly Missions */}
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-8 border border-purple-200/50 shadow-lg">
                <h4 className="text-xl font-bold text-purple-800 mb-6 flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center">
                    <Target className="w-5 h-5 text-white" />
                  </div>
                  Weekly Missions
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {missions.filter(m => m.type === 'weekly').map(mission => (
                    <QuestCard
                      key={mission.id}
                      quest={mission}
                      onClaim={claimMissionReward}
                      isCompleted={mission.current >= mission.target}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
};

  const renderResults = () => {
    if (!showResults || quizResults.length === 0) return null;

    const completionData = quizResults.find(r => r.type === 'completion');
    const correctAnswers = quizResults.filter(r => r.isCorrect).length;
    const totalQuestions = quizResults.length - 1; // Exclude completion data

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-4xl mx-auto p-6"
      >
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Quiz Complete! 🎉</h2>
          
          {/* Results Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
              <div className="text-3xl font-bold text-blue-600 mb-2">{correctAnswers}/{totalQuestions}</div>
              <div className="text-blue-800 font-medium">Correct Answers</div>
            </div>
            
            <div className="bg-green-50 p-6 rounded-lg border border-green-200">
              <div className="text-3xl font-bold text-green-600 mb-2">
                {completionData?.accuracy?.toFixed(1) || 0}%
              </div>
              <div className="text-blue-800 font-medium">Accuracy</div>
            </div>
            
            <div className="bg-purple-50 p-6 rounded-lg border border-purple-200">
              <div className="text-3xl font-bold text-purple-600 mb-2">
                {completionData?.streakMultiplier?.toFixed(1) || 1.0}x
              </div>
              <div className="text-blue-800 font-medium">Streak Multiplier</div>
            </div>
          </div>

          {/* Detailed Results */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Question Results</h3>
            <div className="space-y-3">
              {quizResults.filter(r => r.type !== 'completion').map((result, index) => (
                <div
                  key={index}
                  className={`flex items-center justify-between p-3 rounded-lg ${
                    result.isCorrect ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-medium">Q{index + 1}</span>
                    <span className={result.isCorrect ? 'text-green-700' : 'text-red-700'}>
                      {result.isCorrect ? 'Correct' : 'Incorrect'}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span>Time: {result.timeSpent?.toFixed(1)}s</span>
                    <span>XP: +{result.xpEarned?.toFixed(0)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={resetQuiz}
              className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
            >
              <RotateCcw className="w-4 h-4 inline mr-2" />
              Try Again
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setShowResults(false);
                setQuestions([]);
                setCurrentQuestionIndex(0);
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
            >
              <Play className="w-4 h-4 inline mr-2" />
              New Quiz
            </motion.button>
          </div>
        </div>
      </motion.div>
    );
  };

  if (isQuizActive) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        {/* Back Button for Quiz Active State */}
        <div className="absolute top-6 left-6 z-20">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              setIsQuizActive(false);
              setShowResults(false);
              setQuestions([]);
              setCurrentQuestionIndex(0);
            }}
            className="flex items-center gap-2 bg-white/80 hover:bg-white backdrop-blur-sm border border-gray-200 hover:border-gray-300 text-gray-700 hover:text-gray-900 px-4 py-2 rounded-lg shadow-sm hover:shadow-md transition-all duration-200"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Setup
          </motion.button>
        </div>
        {renderQuizCard()}
      </div>
    );
  }

  if (showResults) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        {/* Back Button for Results State */}
        <div className="absolute top-6 left-6 z-20">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              setShowResults(false);
              setQuestions([]);
              setCurrentQuestionIndex(0);
            }}
            className="flex items-center gap-2 bg-white/80 hover:bg-white backdrop-blur-sm border border-gray-200 hover:border-gray-300 text-gray-700 hover:text-gray-900 px-4 py-2 rounded-lg shadow-sm hover:shadow-md transition-all duration-200"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Setup
          </motion.button>
        </div>
        {renderResults()}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {renderQuizSetup()}
    </div>
  );
};

export default EnhancedQuizMode;
