import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useUser } from '../contexts/UserContext';
import { quizData, categories } from '../data/quizData';
import QuizCard from '../components/QuizCard';
import { BookOpen, Filter, Shuffle } from 'lucide-react';

const LearnMode = () => {
  const { progress } = useUser();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [filteredQuestions, setFilteredQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [showQuiz, setShowQuiz] = useState(false);
  const [shuffleOnStart, setShuffleOnStart] = useState(true);
  const [endlessMode, setEndlessMode] = useState(false);

  useEffect(() => {
    filterQuestions();
  }, [selectedCategory]);

  const filterQuestions = () => {
    let filtered = selectedCategory === 'all' 
      ? quizData 
      : quizData.filter(q => q.category === selectedCategory);
    setFilteredQuestions(filtered);
    setCurrentQuestionIndex(0);
  };

  const startQuiz = () => {
    if (filteredQuestions.length === 0) return;
    const qs = shuffleOnStart ? [...filteredQuestions].sort(() => Math.random() - 0.5) : filteredQuestions;
    setFilteredQuestions(qs);
    setShowQuiz(true);
    setCurrentQuestionIndex(0);
  };

  const handleAnswer = (result) => {
    // Handle answer
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < filteredQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else if (endlessMode) {
      const reshuffled = [...filteredQuestions].sort(() => Math.random() - 0.5);
      setFilteredQuestions(reshuffled);
      setCurrentQuestionIndex(0);
    } else {
      setShowQuiz(false);
    }
  };

  if (showQuiz) {
    const currentQuestion = filteredQuestions[currentQuestionIndex];
    return (
      <div className="min-h-screen py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Learning: {selectedCategory !== 'all' ? categories.find(c => c.id === selectedCategory)?.name : 'All Topics'}
            </h1>
            <p className="text-gray-600">
              Question {currentQuestionIndex + 1} of {filteredQuestions.length}
            </p>
          </div>

          <QuizCard
            question={currentQuestion}
            onAnswer={handleAnswer}
            onNext={nextQuestion}
            questionNumber={currentQuestionIndex + 1}
            totalQuestions={filteredQuestions.length}
            showExplanation={true}
            isTimed={false}
          />

          <div className="text-center mt-8">
            <button
              onClick={() => setShowQuiz(false)}
              className="btn-secondary"
            >
              Back to Learn Mode
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Learn Mode 📚
          </h1>
          <p className="text-xl text-gray-600">
            Study Operating Systems concepts at your own pace
          </p>
        </motion.div>

        <div className="card mb-8">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            <div className="flex-1">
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

            <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="inline-flex items-center space-x-2">
                <input type="checkbox" checked={shuffleOnStart} onChange={(e) => setShuffleOnStart(e.target.checked)} />
                <span className="text-sm text-gray-700">Shuffle</span>
              </label>
              <label className="inline-flex items-center space-x-2">
                <input type="checkbox" checked={endlessMode} onChange={(e) => setEndlessMode(e.target.checked)} />
                <span className="text-sm text-gray-700">Endless Mode</span>
              </label>
            </div>

            <button
              onClick={startQuiz}
              disabled={filteredQuestions.length === 0}
              className="btn-primary"
            >
              <BookOpen className="w-5 h-5 mr-2" />
              Start Learning ({filteredQuestions.length} questions)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredQuestions.slice(0, 9).map((question, index) => (
            <motion.div
              key={question.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="card hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() => {
                setCurrentQuestionIndex(index);
                setShowQuiz(true);
              }}
            >
              <div className="text-2xl mb-2">{question.emojis?.join(' ') || '📚'}</div>
              <h3 className="font-semibold text-gray-900 mb-2">
                {question.question}
              </h3>
              <div className="text-sm text-gray-600">
                {question.category} • {question.xp} XP
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LearnMode;
