import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle, Star, RotateCcw, BookOpen, Eye, EyeOff, Target } from 'lucide-react';
import { useUser } from '../contexts/UserContext';
import { calculateXPReward } from '../utils/xpSystem';
import { updateFlashcardProgress } from '../utils/enhancedLocalStorage';

const FlashcardMode = ({ 
  question, 
  onAnswer, 
  onNext, 
  questionNumber, 
  totalQuestions,
  showExplanation = true,
  showHint = true
}) => {
  const { addXP } = useUser();
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [startTime, setStartTime] = useState(Date.now());
  const [showHintText, setShowHintText] = useState(false);
  const [hintUsed, setHintUsed] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);
  const [userAnswer, setUserAnswer] = useState('');
  const [confidence, setConfidence] = useState(null);
  const [showAnswer, setShowAnswer] = useState(false);

  // Reset state when question changes
  useEffect(() => {
    setIsAnswered(false);
    setIsCorrect(false);
    setStartTime(Date.now());
    setShowHintText(false);
    setHintUsed(false);
    setIsFlipped(false);
    setUserAnswer('');
    setConfidence(null);
    setShowAnswer(false);
  }, [question.id]);

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleShowAnswer = () => {
    setShowAnswer(true);
  };

  const handleConfidence = (level) => {
    if (isAnswered) return;
    
    setConfidence(level);
    const endTime = Date.now();
    const timeSpent = (endTime - startTime) / 1000;
    
    // For flashcard mode, we don't have a traditional "correct" answer
    // Instead, we reward based on confidence level
    const isCorrectAnswer = level === 'high' || level === 'medium';
    
    setIsAnswered(true);
    setIsCorrect(isCorrectAnswer);
    
    // Calculate XP with flashcard bonus
    const baseXP = question.xp || 15;
    const flashcardBonus = question.type === 'flashcard' ? 1.1 : 1.0;
    const confidenceBonus = level === 'high' ? 1.2 : level === 'medium' ? 1.0 : 0.8;
    const hintPenalty = hintUsed ? 0.9 : 1.0;
    const xpEarned = Math.round(calculateXPReward(baseXP, question.difficulty || 1, 0, timeSpent) * flashcardBonus * confidenceBonus * hintPenalty);
    
    // Add XP to user progress
    addXP(xpEarned, {
      isCorrect: isCorrectAnswer,
      category: question.category || 'general',
      difficulty: question.difficulty || 1,
      timeSpent,
      questionType: question.type,
      hintUsed,
      confidence: level
    });

    // Update flashcard progress based on confidence
    let status = 'new';
    if (level === 'high') status = 'mastered';
    else if (level === 'medium') status = 'learning';
    else status = 'new';
    
    updateFlashcardProgress(question.id, status);

    // Call parent callback
    onAnswer({
      questionId: question.id,
      selectedAnswer: level,
      isCorrect: isCorrectAnswer,
      timeSpent,
      xpEarned,
      hintUsed,
      confidence: level
    });
  };

  const toggleHint = () => {
    if (!hintUsed && question.hint) {
      setShowHintText(!showHintText);
      setHintUsed(true);
    }
  };

  const renderFlashcardHeader = () => {
    return (
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-orange-100 to-red-100 p-4 rounded-lg mb-4 border-l-4 border-orange-500"
      >
        <div className="flex items-center gap-2 mb-2">
          <BookOpen className="w-5 h-5 text-orange-600" />
          <span className="font-semibold text-orange-800">Flashcard Mode</span>
        </div>
        <p className="text-sm text-orange-700 italic">Study and test your knowledge with interactive flashcards</p>
      </motion.div>
    );
  };

  const renderFlashcard = () => {
    if (question.type !== 'flashcard') {
      return (
        <div className="text-center text-gray-500">
          <p>Unsupported question type: {question.type}</p>
        </div>
      );
    }

    const frontContent = question.flashcardSide === 'back' ? question.answer : question.question;
    const backContent = question.flashcardSide === 'back' ? question.question : question.answer;

    return (
      <div className="space-y-6">
        {/* Flashcard */}
        <div className="flex justify-center">
          <motion.div
            className="relative w-96 h-64 cursor-pointer perspective-1000"
            onClick={handleFlip}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <motion.div
              className="absolute w-full h-full"
              animate={{ rotateY: isFlipped ? 180 : 0 }}
              transition={{ duration: 0.6, type: "spring" }}
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Front of card */}
              <div
                className={`absolute w-full h-full bg-white rounded-xl shadow-lg border-2 border-gray-200 p-6 flex flex-col items-center justify-center ${
                  isFlipped ? 'backface-hidden' : ''
                }`}
                style={{ backfaceVisibility: isFlipped ? 'hidden' : 'visible' }}
              >
                <div className="text-4xl mb-4">🎯</div>
                <div className="text-lg font-medium text-gray-800 text-center mb-2">
                  {question.flashcardSide === 'back' ? 'What is this?' : 'Question'}
                </div>
                <div className="text-xl font-bold text-gray-900 text-center">
                  {frontContent}
                </div>
                <div className="text-sm text-gray-500 mt-4">
                  Click to flip
                </div>
              </div>

              {/* Back of card */}
              <div
                className={`absolute w-full h-full bg-gradient-to-br from-blue-50 to-indigo-100 rounded-xl shadow-lg border-2 border-blue-200 p-6 flex flex-col items-center justify-center ${
                  !isFlipped ? 'backface-hidden' : ''
                }`}
                style={{ 
                  backfaceVisibility: !isFlipped ? 'hidden' : 'visible',
                  transform: 'rotateY(180deg)'
                }}
              >
                <div className="text-4xl mb-4">💡</div>
                <div className="text-lg font-medium text-blue-800 text-center mb-2">
                  {question.flashcardSide === 'back' ? 'Question' : 'Answer'}
                </div>
                <div className="text-xl font-bold text-blue-900 text-center">
                  {backContent}
                </div>
                <div className="text-sm text-blue-600 mt-4">
                  Click to flip back
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Emoji visualization */}
        <div className="flex justify-center gap-3">
          {question.emojis.map((emoji, index) => (
            <motion.div
              key={index}
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: index * 0.1, type: "spring" }}
              className="text-2xl"
            >
              {emoji}
            </motion.div>
          ))}
        </div>

        {/* Show Answer Button */}
        {!isAnswered && (
          <div className="flex justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleShowAnswer}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
            >
              <Eye className="w-4 h-4 inline mr-2" />
              Show Answer
            </motion.button>
          </div>
        )}

        {/* Confidence Levels */}
        {showAnswer && !isAnswered && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gray-50 p-6 rounded-lg border border-gray-200"
          >
            <div className="text-center mb-4">
              <div className="text-lg font-medium text-gray-800 mb-2">
                How confident are you with this answer?
              </div>
              <div className="text-sm text-gray-600">
                Rate your confidence to help with spaced repetition learning
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleConfidence('low')}
                className="bg-red-100 hover:bg-red-200 text-red-800 p-4 rounded-lg border-2 border-red-200 transition-colors"
              >
                <div className="text-2xl mb-2">😰</div>
                <div className="font-medium">Low</div>
                <div className="text-sm opacity-75">Need to review</div>
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleConfidence('medium')}
                className="bg-yellow-100 hover:bg-yellow-200 text-yellow-800 p-4 rounded-lg border-2 border-yellow-200 transition-colors"
              >
                <div className="text-2xl mb-2">🤔</div>
                <div className="font-medium">Medium</div>
                <div className="text-sm opacity-75">Somewhat sure</div>
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleConfidence('high')}
                className="bg-green-100 hover:bg-green-200 text-green-800 p-4 rounded-lg border-2 border-green-200 transition-colors"
              >
                <div className="text-2xl mb-2">😎</div>
                <div className="font-medium">High</div>
                <div className="text-sm opacity-75">Very confident</div>
              </motion.button>
            </div>
          </motion.div>
        )}
      </div>
    );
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
          <Target className="w-5 h-5 text-yellow-600" />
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

  const renderResult = () => {
    if (!isAnswered) return null;

    const confidenceLabels = {
      low: { text: 'Low Confidence', color: 'text-red-600', bg: 'bg-red-100', border: 'border-red-200' },
      medium: { text: 'Medium Confidence', color: 'text-yellow-600', bg: 'bg-yellow-100', border: 'border-yellow-200' },
      high: { text: 'High Confidence', color: 'text-green-600', bg: 'bg-green-100', border: 'border-green-200' }
    };

    const result = confidenceLabels[confidence];

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className={`text-center p-6 rounded-lg ${result.bg} border ${result.border}`}
      >
        <div className="text-4xl mb-2">
          {confidence === 'high' ? '🎉' : confidence === 'medium' ? '👍' : '💪'}
        </div>
        <div className={`text-xl font-bold mb-2 ${result.color}`}>
          {result.text}
        </div>
        <div className={`text-lg ${result.color}`}>
          {isCorrect ? 'Great job!' : 'Keep practicing!'}
        </div>
        <div className="text-sm text-gray-600 mt-2">
          This will help optimize your learning schedule
        </div>
      </motion.div>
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
        <Target className="w-4 h-4" />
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
          <div className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium">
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
      </div>

      {/* Flashcard Header */}
      {renderFlashcardHeader()}

      {/* Result Display */}
      {renderResult()}

      {/* Question Content */}
      {renderFlashcard()}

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
            className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 rounded-lg font-medium transition-colors"
          >
            Next Flashcard
          </motion.button>
        </motion.div>
      )}

      {/* Progress Bar */}
      <div className="mt-8">
        <div className="w-full bg-gray-200 rounded-full h-2">
          <motion.div
            className="bg-orange-600 h-2 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${(questionNumber / totalQuestions) * 100}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>
    </motion.div>
  );
};

export default FlashcardMode;
