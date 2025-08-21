import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle, Clock, Star, Lightbulb, BookOpen, Target } from 'lucide-react';
import { useUser } from '../contexts/UserContext';
import { calculateXPReward } from '../utils/xpSystem';
import { updateScenarioProgress } from '../utils/enhancedLocalStorage';

const ScenarioQuizCard = ({ 
  question, 
  onAnswer, 
  onNext, 
  questionNumber, 
  totalQuestions,
  showExplanation = true,
  isTimed = false,
  timeLimit = 45, // Longer time for scenario questions
  showHint = true
}) => {
  const { addXP } = useUser();
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [timeLeft, setTimeLeft] = useState(timeLimit);
  const [startTime, setStartTime] = useState(Date.now());
  const [showHintText, setShowHintText] = useState(false);
  const [hintUsed, setHintUsed] = useState(false);

  // Reset state when question changes
  useEffect(() => {
    setSelectedAnswer(null);
    setIsAnswered(false);
    setIsCorrect(false);
    setTimeLeft(timeLimit);
    setStartTime(Date.now());
    setShowHintText(false);
    setHintUsed(false);
  }, [question.id, timeLimit]);

  useEffect(() => {
    if (isTimed && !isAnswered) {
      const timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            handleTimeout();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [isTimed, isAnswered]);

  const handleTimeout = () => {
    if (!isAnswered) {
      handleAnswer(null, false);
    }
  };

  const handleAnswer = (answer, isCorrectAnswer) => {
    if (isAnswered) return;

    const endTime = Date.now();
    const timeSpent = (endTime - startTime) / 1000;
    
    setIsAnswered(true);
    setIsCorrect(isCorrectAnswer);
    setSelectedAnswer(answer);

    // Calculate XP with scenario bonus
    const baseXP = question.xp || 15;
    const scenarioBonus = question.type === 'scenario' ? 1.2 : 1.0;
    const hintPenalty = hintUsed ? 0.9 : 1.0;
    const xpEarned = calculateXPReward(baseXP, question.difficulty, 0, timeSpent) * scenarioBonus * hintPenalty;
    
    // Add XP to user progress
    addXP(xpEarned, {
      isCorrect: isCorrectAnswer,
      category: question.category,
      difficulty: question.difficulty,
      timeSpent,
      questionType: question.type,
      hintUsed
    });

    // Update scenario progress
    if (question.type === 'scenario') {
      updateScenarioProgress(question.id, answer, isCorrectAnswer ? 'correct' : 'incorrect');
    }

    // Call parent callback
    onAnswer({
      questionId: question.id,
      selectedAnswer: answer,
      isCorrect: isCorrectAnswer,
      timeSpent,
      xpEarned,
      hintUsed
    });
  };

  const toggleHint = () => {
    if (!hintUsed && question.hint) {
      setShowHintText(!showHintText);
      setHintUsed(true);
    }
  };

  const renderScenarioHeader = () => {
    if (question.scenario) {
      return (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-purple-100 to-blue-100 p-4 rounded-lg mb-4 border-l-4 border-purple-500"
        >
          <div className="flex items-center gap-2 mb-2">
            <BookOpen className="w-5 h-5 text-purple-600" />
            <span className="font-semibold text-purple-800">Scenario Mode</span>
          </div>
          <p className="text-sm text-purple-700 italic">"{question.scenario}"</p>
        </motion.div>
      );
    }
    return null;
  };

  const renderQuestionContent = () => {
    switch (question.type) {
      case 'scenario':
        return (
          <div className="space-y-4">
            {/* Scenario Question */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="text-lg font-medium text-gray-800 mb-3">
                {question.question}
              </div>
              
              {/* Emoji visualization */}
              <div className="flex justify-center gap-3 mb-4">
                {question.emojis.map((emoji, index) => (
                  <motion.div
                    key={index}
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: index * 0.1, type: "spring" }}
                    className="text-3xl"
                  >
                    {emoji}
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Options */}
            <div className="space-y-3">
              {question.options.map((option, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleAnswer(option, option === question.answer)}
                  disabled={isAnswered}
                  className={`scenario-option w-full text-left p-4 border-2 rounded-lg transition-all duration-200 ${
                    isAnswered
                      ? option === question.answer
                        ? 'border-green-500 bg-green-50 text-green-800'
                        : option === selectedAnswer
                        ? 'border-red-500 bg-red-50 text-red-800'
                        : 'border-gray-200 bg-gray-50 text-gray-500'
                      : 'border-gray-200 bg-white hover:border-purple-300 hover:bg-purple-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full border-2 border-gray-300 flex items-center justify-center text-sm font-medium">
                      {String.fromCharCode(65 + index)}
                    </div>
                    <span className="flex-1">{option}</span>
                    {isAnswered && option === question.answer && (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    )}
                    {isAnswered && option === selectedAnswer && option !== question.answer && (
                      <XCircle className="w-5 h-5 text-red-600" />
                    )}
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        );
      
      default:
        return (
          <div className="text-center text-gray-500">
            <p>Unsupported question type: {question.type}</p>
          </div>
        );
    }
  };

  const renderHint = () => {
    if (!showHint || !question.hint) return null;

    return (
      <motion.div
        initial={{ opacity: 0, height: 0 }}
        animate={{ opacity: 1, height: "auto" }}
        exit={{ opacity: 0, height: 0 }}
        className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mt-4"
      >
        <div className="flex items-center gap-2 mb-2">
          <Lightbulb className="w-5 h-5 text-yellow-600" />
          <span className="font-medium text-yellow-800">Hint</span>
        </div>
        <p className="text-sm text-yellow-700">{question.hint}</p>
      </motion.div>
    );
  };

  const renderExplanation = () => {
    if (!showExplanation || !isAnswered || !question.explanation) return null;

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-4"
      >
        <div className="flex items-center gap-2 mb-2">
          <BookOpen className="w-5 h-5 text-blue-600" />
          <span className="font-medium text-blue-800">Explanation</span>
        </div>
        <p className="text-sm text-blue-700">{question.explanation}</p>
      </motion.div>
    );
  };

  const renderTimer = () => {
    if (!isTimed) return null;

    const timeColor = timeLeft <= 10 ? 'text-red-600' : timeLeft <= 20 ? 'text-yellow-600' : 'text-blue-600';
    const timeBg = timeLeft <= 10 ? 'bg-red-100' : timeLeft <= 20 ? 'bg-yellow-100' : 'bg-blue-100';

    return (
      <div className={`flex items-center gap-2 ${timeBg} px-3 py-2 rounded-full`}>
        <Clock className={`w-4 h-4 ${timeColor}`} />
        <span className={`font-mono font-bold ${timeColor}`}>
          {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
        </span>
      </div>
    );
  };

  const renderHintButton = () => {
    if (!showHint || !question.hint || hintUsed) return null;

    return (
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={toggleHint}
        className="flex items-center gap-2 bg-yellow-100 hover:bg-yellow-200 text-yellow-800 px-4 py-2 rounded-lg transition-colors"
      >
        <Lightbulb className="w-4 h-4" />
        <span className="text-sm font-medium">Show Hint</span>
      </motion.button>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="max-w-4xl mx-auto p-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <div className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">
            Question {questionNumber} of {totalQuestions}
          </div>
          <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
            {question.category.replace('_', ' ').toUpperCase()}
          </div>
          <div className="flex items-center gap-1">
            {[...Array(question.difficulty)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            ))}
          </div>
        </div>
        
        {renderTimer()}
      </div>

      {/* Scenario Header */}
      {renderScenarioHeader()}

      {/* Question Content */}
      {renderQuestionContent()}

      {/* Hint Button */}
      <div className="flex justify-center mt-6">
        {renderHintButton()}
      </div>

      {/* Hint Display */}
      {renderHint()}

      {/* Explanation */}
      {renderExplanation()}

      {/* Next Button */}
      {isAnswered && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-center mt-6"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onNext}
            className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-lg font-medium transition-colors"
          >
            Next Question
          </motion.button>
        </motion.div>
      )}

      {/* Progress Bar */}
      <div className="mt-8">
        <div className="w-full bg-gray-200 rounded-full h-2">
          <motion.div
            className="bg-purple-600 h-2 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${(questionNumber / totalQuestions) * 100}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>
    </motion.div>
  );
};

export default ScenarioQuizCard;


