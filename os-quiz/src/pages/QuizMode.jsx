import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useUser } from '../contexts/UserContext';
import { quizData, categories } from '../data/quizData';
import QuizCard from '../components/QuizCard';
import { Gamepad2, Clock, Target, Star } from 'lucide-react';

const QuizMode = () => {
  const { progress, updateQuizStats } = useUser();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [questionCount, setQuestionCount] = useState(10);
  const [timeLimit, setTimeLimit] = useState(30);
  const [quizQuestions, setQuizQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [quizResults, setQuizResults] = useState([]);
  const [startTime, setStartTime] = useState(null);
  const [totalTime, setTotalTime] = useState(0);

  const generateQuiz = () => {
    let availableQuestions = [...quizData];
    
    if (selectedCategory !== 'all') {
      availableQuestions = availableQuestions.filter(q => q.category === selectedCategory);
    }

    // Shuffle and select questions
    const shuffled = availableQuestions.sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, Math.min(questionCount, shuffled.length));
    
    setQuizQuestions(selected);
    setCurrentQuestionIndex(0);
    setQuizResults([]);
    setQuizStarted(false);
    setQuizCompleted(false);
  };

  const startQuiz = () => {
    if (quizQuestions.length === 0) return;
    setQuizStarted(true);
    setStartTime(Date.now());
  };

  const handleAnswer = (result) => {
    setQuizResults(prev => [...prev, result]);
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < quizQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      // Quiz completed
      const endTime = Date.now();
      const totalTimeSpent = (endTime - startTime) / 1000;
      setTotalTime(totalTimeSpent);
      setQuizCompleted(true);
      
      // Update stats
      const correctAnswers = quizResults.filter(r => r.isCorrect).length;
      const accuracy = (correctAnswers / quizResults.length) * 100;
      
      updateQuizStats({
        correctAnswers,
        totalQuestions: quizResults.length,
        timeSpent: totalTimeSpent,
        accuracy
      });
    }
  };

  const restartQuiz = () => {
    generateQuiz();
  };

  const getCategoryIcon = (categoryId) => {
    const category = categories.find(c => c.id === categoryId);
    return category ? category.icon : '📚';
  };

  if (quizCompleted) {
    const correctAnswers = quizResults.filter(r => r.isCorrect).length;
    const accuracy = (correctAnswers / quizResults.length) * 100;
    const totalXP = quizResults.reduce((sum, r) => sum + (r.xpEarned || 0), 0);

    return (
      <div className="min-h-screen py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="card text-center"
          >
            <div className="text-6xl mb-6">
              {accuracy >= 80 ? '🎉' : accuracy >= 60 ? '👍' : '💪'}
            </div>
            
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Quiz Completed!
            </h1>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-600">{accuracy.toFixed(1)}%</div>
                <div className="text-sm text-gray-600">Accuracy</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-secondary-600">{totalXP}</div>
                <div className="text-sm text-gray-600">XP Earned</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-success-600">{totalTime.toFixed(1)}s</div>
                <div className="text-sm text-gray-600">Total Time</div>
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Question Results</h3>
              <div className="space-y-2">
                {quizResults.map((result, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm">Question {index + 1}</span>
                    <div className="flex items-center space-x-2">
                      {result.isCorrect ? (
                        <span className="text-success-600">✅ Correct</span>
                      ) : (
                        <span className="text-danger-600">❌ Incorrect</span>
                      )}
                      <span className="text-xs text-gray-500">+{result.xpEarned || 0} XP</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={restartQuiz} className="btn-primary">
                <Gamepad2 className="w-5 h-5 mr-2" />
                Take Another Quiz
              </button>
              <button onClick={() => window.location.href = '/'} className="btn-secondary">
                Back to Home
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  if (quizStarted) {
    const currentQuestion = quizQuestions[currentQuestionIndex];
    const progress = (currentQuestionIndex / quizQuestions.length) * 100;

    return (
      <div className="min-h-screen py-8 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">
                Question {currentQuestionIndex + 1} of {quizQuestions.length}
              </span>
              <span className="text-sm font-medium text-gray-700">
                {Math.floor((Date.now() - startTime) / 1000)}s elapsed
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-primary-500 to-secondary-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          <QuizCard
            question={currentQuestion}
            onAnswer={handleAnswer}
            onNext={nextQuestion}
            questionNumber={currentQuestionIndex + 1}
            totalQuestions={quizQuestions.length}
            showExplanation={false}
            isTimed={true}
            timeLimit={timeLimit}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Quiz Mode 🎮
          </h1>
          <p className="text-xl text-gray-600">
            Test your knowledge with timed quizzes and earn XP!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card mb-8"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Quiz Settings</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              >
                <option value="all">All Categories</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.icon} {category.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Questions
              </label>
              <select
                value={questionCount}
                onChange={(e) => setQuestionCount(parseInt(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              >
                <option value={5}>5 Questions</option>
                <option value={10}>10 Questions</option>
                <option value={15}>15 Questions</option>
                <option value={20}>20 Questions</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Time Limit
              </label>
              <select
                value={timeLimit}
                onChange={(e) => setTimeLimit(parseInt(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              >
                <option value={15}>15 seconds</option>
                <option value={30}>30 seconds</option>
                <option value={45}>45 seconds</option>
                <option value={60}>60 seconds</option>
              </select>
            </div>
          </div>

          <button
            onClick={generateQuiz}
            className="btn-secondary mr-4"
          >
            Generate Quiz
          </button>

          <button
            onClick={startQuiz}
            disabled={quizQuestions.length === 0}
            className={`btn-primary ${quizQuestions.length === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <Gamepad2 className="w-5 h-5 mr-2" />
            Start Quiz ({quizQuestions.length} questions)
          </button>
        </motion.div>

        {quizQuestions.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="card"
          >
            <h3 className="text-xl font-bold text-gray-900 mb-4">Quiz Preview</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {quizQuestions.slice(0, 6).map((question, index) => (
                <div key={question.id} className="p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="text-lg">{getCategoryIcon(question.category)}</span>
                    <span className="text-sm font-medium text-gray-700">
                      {question.category}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 line-clamp-2">
                    {question.question}
                  </p>
                  <div className="flex items-center justify-between mt-2 text-xs text-gray-500">
                    <span>{question.xp} XP</span>
                    <span>Q{index + 1}</span>
                  </div>
                </div>
              ))}
            </div>
            {quizQuestions.length > 6 && (
              <div className="text-center mt-4 text-sm text-gray-500">
                +{quizQuestions.length - 6} more questions
              </div>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default QuizMode;




