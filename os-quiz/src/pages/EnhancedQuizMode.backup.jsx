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
  Zap
} from 'lucide-react';
import { useUser } from '../contexts/UserContext';
import QuizCard from '../components/QuizCard';
import ScenarioQuizCard from '../components/ScenarioQuizCard';
import DiagramDragDrop from '../components/DiagramDragDrop';
import FlashcardMode from '../components/FlashcardMode';
import QuestCard from '../components/QuestCard';
import { quizData } from '../data/quizData';
import { 
  comprehensiveQuizData, 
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
  const { progress, addXP, addBadge } = useUser();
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
    console.log('EnhancedQuizMode: Initializing enhanced features...');
    console.log('Enhanced quiz data imported:', enhancedQuizData);
    console.log('Enhanced quiz data length:', enhancedQuizData?.length);
    console.log('Enhanced quiz data types:', enhancedQuizData?.map(q => q.type));
    console.log('Daily quests imported:', dailyQuests);
    console.log('Weekly missions imported:', weeklyMissions);
    
    // Test data access
    if (enhancedQuizData && enhancedQuizData.length > 0) {
      console.log('First enhanced question:', enhancedQuizData[0]);
      console.log('Scenario questions:', enhancedQuizData.filter(q => q.type === 'scenario'));
      console.log('Diagram questions:', enhancedQuizData.filter(q => q.type === 'diagram'));
      console.log('Flashcard questions:', enhancedQuizData.filter(q => q.type === 'flashcard'));
    } else {
      console.error('Enhanced quiz data is empty or undefined!');
    }
    
    // Test comprehensive data
    console.log('Comprehensive quiz data length:', comprehensiveQuizData?.length);
    console.log('Comprehensive quiz data types:', comprehensiveQuizData?.map(q => q.type));
    console.log('All enhanced questions length:', allEnhancedQuestions?.length);
    
    // Test Question Builder data
    console.log('Enhanced scenario questions:', enhancedQuizData.filter(q => q.type === 'scenario').length);
    console.log('Enhanced diagram questions:', enhancedQuizData.filter(q => q.type === 'diagram').length);
    console.log('Enhanced flashcard questions:', enhancedQuizData.filter(q => q.type === 'flashcard').length);
    console.log('Enhanced MCQ questions:', enhancedQuizData.filter(q => q.type === 'mcq').length);
    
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
      console.log('Getting questions for mode:', mode);
      console.log('Comprehensive quiz data available:', comprehensiveQuizData.length);
      console.log('Enhanced questions available:', allEnhancedQuestions.length);
      console.log('Classic quiz data available:', quizData.length);
      
      // Always include classic questions
      allQuestions.push(...quizData);
      
      // Add comprehensive enhanced questions based on mode
      if (mode === 'scenario') {
        const scenarioQuestions = comprehensiveQuizData.filter(q => q.type === 'scenario');
        console.log('Scenario questions found:', scenarioQuestions.length);
        console.log('Scenario questions:', scenarioQuestions);
        allQuestions.push(...scenarioQuestions);
      } else if (mode === 'diagram') {
        const diagramQuestions = comprehensiveQuizData.filter(q => q.type === 'diagram');
        console.log('Diagram questions found:', diagramQuestions.length);
        console.log('Diagram questions:', diagramQuestions);
        allQuestions.push(...diagramQuestions);
      } else if (mode === 'flashcard') {
        const flashcardQuestions = comprehensiveQuizData.filter(q => q.type === 'flashcard');
        console.log('Flashcard questions found:', flashcardQuestions.length);
        console.log('Flashcard questions:', flashcardQuestions);
        allQuestions.push(...flashcardQuestions);
      } else if (mode === 'classic') {
        // For classic mode, prioritize original quiz data but include some enhanced questions
        const enhancedMCQs = comprehensiveQuizData.filter(q => q.type === 'mcq');
        console.log('Enhanced MCQs found:', enhancedMCQs.length);
        allQuestions.push(...enhancedMCQs);
      }
      
      console.log('Total questions before filtering:', allQuestions.length);
      
      // Filter by category if specified
      if (category !== 'all') {
        allQuestions = allQuestions.filter(q => q.category === category);
        console.log('Questions after category filter:', allQuestions.length);
      }
      
      // Filter by difficulty if specified
      if (difficulty !== 'all') {
        allQuestions = allQuestions.filter(q => q.difficulty === parseInt(difficulty));
        console.log('Questions after difficulty filter:', allQuestions.length);
      }
      
      // Shuffle questions for variety
      allQuestions = allQuestions.sort(() => Math.random() - 0.5);
      
      // Limit to reasonable number of questions
      if (allQuestions.length > 20) {
        allQuestions = allQuestions.slice(0, 20);
      }
      
      console.log('Final questions for mode:', allQuestions.length);
      console.log('Question types:', allQuestions.map(q => q.type));
      console.log('Question sources:', allQuestions.map(q => q.source || 'classic'));
      
      return allQuestions;
    } catch (error) {
      console.error('Error getting questions for mode:', error);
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
        className="max-w-4xl mx-auto p-6"
      >
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Enhanced Quiz Mode
          </h1>
          <p className="text-lg text-gray-600">
            Choose your quiz type and challenge yourself with advanced features!
          </p>
        </div>

        {/* Quiz Type Selection */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { id: 'classic', name: 'Classic', icon: Play, color: 'blue', desc: 'Traditional MCQs' },
            { id: 'scenario', name: 'Scenario', icon: Target, color: 'purple', desc: 'Real-world situations' },
            { id: 'diagram', name: 'Diagram', icon: BarChart3, color: 'green', desc: 'Drag & drop puzzles' },
            { id: 'flashcard', name: 'Flashcard', icon: BookOpen, color: 'orange', desc: 'Study & review' }
          ].map(mode => (
            <motion.button
              key={mode.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                console.log('Setting quiz mode to:', mode.id);
                setCurrentMode(mode.id);
              }}
              className={`p-6 rounded-lg border-2 transition-all ${
                currentMode === mode.id
                  ? `border-${mode.color}-500 bg-${mode.color}-50`
                  : 'border-gray-200 bg-white hover:border-gray-300'
              }`}
            >
              <mode.icon className={`w-8 h-8 mx-auto mb-3 text-${mode.color}-600`} />
              <div className="font-semibold text-gray-800 mb-1">{mode.name}</div>
              <div className="text-sm text-gray-600">{mode.desc}</div>
            </motion.button>
          ))}
        </div>

        {/* Debug Info */}
        <div className="bg-gray-100 p-4 rounded-lg mb-4 text-sm">
          <p><strong>Debug Info:</strong></p>
          <p>Current Mode: {currentMode}</p>
          <p>Comprehensive Questions Available: {comprehensiveQuizData.length}</p>
          <p>Enhanced Questions Available: {allEnhancedQuestions.length}</p>
          <p>Classic Questions Available: {quizData.length}</p>
          
          {/* Show enhanced questions by type */}
          <div className="mt-2">
            <p><strong>Enhanced Questions by Type:</strong></p>
            <p>Scenario: {comprehensiveQuizData.filter(q => q.type === 'scenario').length}</p>
            <p>Diagram: {comprehensiveQuizData.filter(q => q.type === 'diagram').length}</p>
            <p>Flashcard: {comprehensiveQuizData.filter(q => q.type === 'flashcard').length}</p>
            <p>Enhanced MCQ: {comprehensiveQuizData.filter(q => q.type === 'mcq').length}</p>
          </div>
          
          {/* Show current questions */}
          <div className="mt-2">
            <p><strong>Current Quiz Questions:</strong></p>
            <p>Total: {questions.length}</p>
            <p>Types: {questions.map(q => q.type).join(', ')}</p>
            <p>Sources: {questions.map(q => q.source || 'classic').join(', ')}</p>
          </div>
          
          {/* Test enhanced questions loading */}
          <div className="mt-2">
            <p><strong>Test Enhanced Questions:</strong></p>
            <button 
              onClick={() => {
                const testQuestions = getQuestionsForMode('scenario', 'all', 'all');
                console.log('Test scenario questions:', testQuestions);
                alert(`Loaded ${testQuestions.length} questions for scenario mode`);
              }}
              className="bg-blue-500 text-white px-2 py-1 rounded text-xs mr-2"
            >
              Test Scenario
            </button>
            <button 
              onClick={() => {
                const testQuestions = getQuestionsForMode('diagram', 'all', 'all');
                console.log('Test diagram questions:', testQuestions);
                alert(`Loaded ${testQuestions.length} questions for diagram mode`);
              }}
              className="bg-green-500 text-white px-2 py-1 rounded text-xs mr-2"
            >
              Test Diagram
            </button>
            <button 
              onClick={() => {
                const testQuestions = getQuestionsForMode('flashcard', 'all', 'all');
                console.log('Test flashcard questions:', testQuestions);
                alert(`Loaded ${testQuestions.length} questions for flashcard mode`);
              }}
              className="bg-orange-500 text-white px-2 py-1 rounded text-xs"
            >
              Test Flashcard
            </button>
          </div>
        </div>

        {/* Quiz Settings */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Quiz Settings</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Category Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Categories</option>
                <option value="processes">Processes</option>
                <option value="memory">Memory</option>
                <option value="scheduling">Scheduling</option>
                <option value="file_systems">File Systems</option>
                <option value="deadlock">Deadlock</option>
              </select>
            </div>

            {/* Difficulty Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Difficulty
              </label>
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Difficulties</option>
                <option value="1">Beginner (⭐)</option>
                <option value="2">Intermediate (⭐⭐)</option>
                <option value="3">Advanced (⭐⭐⭐)</option>
              </select>
            </div>

            {/* Timer Settings */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Timer
              </label>
              <div className="space-y-2">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={isTimed}
                    onChange={(e) => setIsTimed(e.target.checked)}
                    className="mr-2"
                  />
                  <span className="text-sm text-gray-700">Enable timer</span>
                </label>
                {isTimed && (
                  <select
                    value={timeLimit}
                    onChange={(e) => setTimeLimit(parseInt(e.target.value))}
                    className="w-full p-2 border border-gray-300 rounded-md text-sm"
                  >
                    <option value={30}>30 seconds</option>
                    <option value={45}>45 seconds</option>
                    <option value={60}>1 minute</option>
                    <option value={90}>1.5 minutes</option>
                  </select>
                )}
              </div>
            </div>
          </div>

          {/* Additional Settings */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Display Options
              </label>
              <div className="space-y-2">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={showHint}
                    onChange={(e) => setShowHint(e.target.checked)}
                    className="mr-2"
                  />
                  <span className="text-sm text-gray-700">Show hints</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={showExplanation}
                    onChange={(e) => setShowExplanation(e.target.checked)}
                    className="mr-2"
                  />
                  <span className="text-sm text-gray-700">Show explanations</span>
                </label>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Current Streak
              </label>
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-yellow-500" />
                <span className="text-lg font-bold text-yellow-600">
                  {progress.currentStreak} day{progress.currentStreak !== 1 ? 's' : ''}
                </span>
                {streakMultiplier > 1 && (
                  <span className="text-sm text-green-600 font-medium">
                    (+{((streakMultiplier - 1) * 100).toFixed(0)}% XP bonus!)
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Start Quiz Button */}
        <div className="text-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={startQuiz}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-200 shadow-lg"
          >
            <Play className="w-6 h-6 inline mr-2" />
            Start Enhanced Quiz
          </motion.button>
        </div>

        {/* Quests and Missions */}
        <div className="mt-12">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-gray-800">Quests & Missions</h3>
            <button
              onClick={() => setShowQuests(!showQuests)}
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              {showQuests ? 'Hide' : 'Show'} Quests
            </button>
          </div>

          {showQuests && (
            <div className="space-y-6">
              {/* Daily Quests */}
              <div>
                <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-blue-600" />
                  Daily Quests
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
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
              <div>
                <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                  <Target className="w-5 h-5 text-purple-600" />
                  Weekly Missions
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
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
            </div>
          )}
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
              <div className="text-green-800 font-medium">Accuracy</div>
            </div>
            
            <div className="bg-purple-50 p-6 rounded-lg border border-purple-200">
              <div className="text-3xl font-bold text-purple-600 mb-2">
                {completionData?.streakMultiplier?.toFixed(1) || 1.0}x
              </div>
              <div className="text-purple-800 font-medium">Streak Multiplier</div>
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
              onClick={() => window.location.reload()}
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
        {renderQuizCard()}
      </div>
    );
  }

  if (showResults) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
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


