import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle, Clock, Star } from 'lucide-react';
import { useUser } from '../contexts/UserContext';
import { calculateXPReward } from '../utils/xpSystem';

const QuizCard = ({ 
  question, 
  onAnswer, 
  onNext, 
  questionNumber, 
  totalQuestions,
  showExplanation = true,
  isTimed = false,
  timeLimit = 30,
  showHint = true
}) => {
  const { addXP } = useUser();
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [timeLeft, setTimeLeft] = useState(timeLimit);
  const [startTime, setStartTime] = useState(Date.now());

  // Reset state when question changes
  useEffect(() => {
    setSelectedAnswer(null);
    setIsAnswered(false);
    setIsCorrect(false);
    setTimeLeft(timeLimit);
    setStartTime(Date.now());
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

    // Calculate XP
    const baseXP = question.xp || 10;
    const xpEarned = calculateXPReward(baseXP, question.difficulty, 0, timeSpent);
    
    // Add XP to user progress
    addXP(xpEarned, {
      isCorrect: isCorrectAnswer,
      category: question.category,
      difficulty: question.difficulty,
      timeSpent
    });

    // Call parent callback
    onAnswer({
      questionId: question.id,
      selectedAnswer: answer,
      isCorrect: isCorrectAnswer,
      timeSpent,
      xpEarned
    });
  };

  const renderQuestionContent = () => {
    switch (question.type) {
      case 'mcq':
        return (
          <div className="space-y-3">
            {question.options.map((option, index) => (
              <motion.button
                key={index}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleAnswer(option, option === question.answer)}
                disabled={isAnswered}
                className={`quiz-option w-full text-left p-4 border-2 rounded-lg transition-all duration-200 ${
                  isAnswered
                    ? option === question.answer
                      ? 'border-success-500 bg-success-50 text-success-700'
                      : option === selectedAnswer
                      ? 'border-danger-500 bg-danger-50 text-danger-700'
                      : 'border-gray-200 bg-gray-50 text-gray-500'
                    : 'border-gray-200 hover:border-primary-300 hover:bg-primary-50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium">{option}</span>
                  {isAnswered && option === question.answer && (
                    <CheckCircle className="w-5 h-5 text-success-600" />
                  )}
                  {isAnswered && option === selectedAnswer && option !== question.answer && (
                    <XCircle className="w-5 h-5 text-danger-600" />
                  )}
                </div>
              </motion.button>
            ))}
          </div>
        );

      case 'true-false':
        return (
          <div className="grid grid-cols-2 gap-4">
            {['True', 'False'].map((option) => (
              <motion.button
                key={option}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleAnswer(option, option === question.answer)}
                disabled={isAnswered}
                className={`quiz-option text-center p-6 border-2 rounded-lg transition-all duration-200 ${
                  isAnswered
                    ? option === question.answer
                      ? 'border-success-500 bg-success-50 text-success-700'
                      : option === selectedAnswer
                      ? 'border-danger-500 bg-danger-50 text-danger-700'
                      : 'border-gray-200 bg-gray-50 text-gray-500'
                    : 'border-gray-200 hover:border-primary-300 hover:bg-primary-50'
                }`}
              >
                <div className="text-2xl mb-2">
                  {option === 'True' ? '✅' : '❌'}
                </div>
                <div className="font-bold text-lg">{option}</div>
              </motion.button>
            ))}
          </div>
        );

      case 'matching':
        return (
          <div className="space-y-4">
            <div className="text-sm text-gray-600 mb-4">
              Match the left items with the right descriptions:
            </div>
            {question.pairs.map((pair, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="font-medium">{pair.left}</span>
                <span className="text-gray-500">→</span>
                <span className="text-gray-700">{pair.right}</span>
              </div>
            ))}
            <div className="text-center text-sm text-gray-500">
              This is a matching question - select the best overall answer below
            </div>
            <div className="space-y-3">
              {['All matches are correct', 'Some matches are incorrect', 'Most matches are incorrect'].map((option, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleAnswer(option, option === question.answer)}
                  disabled={isAnswered}
                  className={`quiz-option w-full text-left p-4 border-2 rounded-lg transition-all duration-200 ${
                    isAnswered
                      ? option === question.answer
                        ? 'border-success-500 bg-success-50 text-success-700'
                        : option === selectedAnswer
                        ? 'border-danger-500 bg-danger-50 text-danger-700'
                        : 'border-gray-200 bg-gray-50 text-gray-500'
                      : 'border-gray-200 hover:border-primary-300 hover:bg-primary-50'
                  }`}
                >
                  {option}
                </motion.button>
              ))}
            </div>
          </div>
        );

      default:
        return <div>Unsupported question type</div>;
    }
  };

  const renderExplanation = () => {
    if (!showExplanation || !isAnswered) return null;

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className={`mt-6 p-4 rounded-lg border-l-4 ${
          isCorrect
            ? 'bg-success-50 border-success-500 text-success-700'
            : 'bg-danger-50 border-danger-500 text-danger-700'
        }`}
      >
        <div className="flex items-center mb-2">
          {isCorrect ? (
            <CheckCircle className="w-5 h-5 mr-2" />
          ) : (
            <XCircle className="w-5 h-5 mr-2" />
          )}
          <span className="font-semibold">
            {isCorrect ? 'Correct!' : 'Incorrect'}
          </span>
        </div>
        <p className="text-sm">{question.explanation}</p>
      </motion.div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="card max-w-4xl mx-auto"
    >
      {/* Question Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <div className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm font-medium">
            Question {questionNumber} of {totalQuestions}
          </div>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Star className="w-4 h-4" />
            <span>{question.xp || 10} XP</span>
          </div>
        </div>
        
        {isTimed && (
          <div className="flex items-center space-x-2">
            <Clock className="w-5 h-5 text-gray-600" />
            <div className="text-lg font-bold text-gray-900">{timeLeft}s</div>
          </div>
        )}
      </div>

      {/* Question */}
      <div className="mb-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4">
          {question.question}
        </h3>
        
        {/* Emoji Display */}
        {question.emojis && (
          <div className="flex items-center justify-center space-x-2 mb-4">
            {question.emojis.map((emoji, index) => (
              <span key={index} className="text-3xl">{emoji}</span>
            ))}
          </div>
        )}
      </div>

      {/* Answer Options */}
      <div className="mb-6">
        {renderQuestionContent()}
      </div>

      {/* Explanation */}
      {renderExplanation()}

      {/* Next Button */}
      {isAnswered && onNext && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center mt-6"
        >
          <button
            onClick={onNext}
            className="btn-primary"
          >
            Next Question
          </button>
        </motion.div>
      )}

      {/* XP Earned Display */}
      {isAnswered && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className={`text-center mt-4 p-3 rounded-lg ${
            isCorrect ? 'bg-success-100 text-success-700' : 'bg-gray-100 text-gray-700'
          }`}
        >
          <div className="text-sm font-medium">
            {isCorrect ? '🎉 Correct!' : '💡 Keep learning!'}
          </div>
          {isCorrect && (
            <div className="text-xs mt-1">
              +{question.xp || 10} XP earned
            </div>
          )}
        </motion.div>
      )}
    </motion.div>
  );
};

export default QuizCard;
