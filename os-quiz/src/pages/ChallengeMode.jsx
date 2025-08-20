import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sword, Users, Trophy, Play } from 'lucide-react';
import { useUser } from '../contexts/UserContext';
import QuizCard from '../components/QuizCard';
import { quizData, categories } from '../data/quizData';

const ChallengeMode = () => {
  const { recordChallengeResult } = useUser();
  const [gameStarted, setGameStarted] = useState(false);
  const [player1Score, setPlayer1Score] = useState(0);
  const [player2Score, setPlayer2Score] = useState(0);
  const [currentPlayer, setCurrentPlayer] = useState(1);
  const [gameCompleted, setGameCompleted] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [questionCount, setQuestionCount] = useState(10);
  const [isTimed, setIsTimed] = useState(true);
  const [timeLimit, setTimeLimit] = useState(30);
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  const startGame = () => {
    // Build question set
    let available = [...quizData];
    if (selectedCategory !== 'all') {
      available = available.filter(q => q.category === selectedCategory);
    }
    const shuffled = available.sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, Math.min(questionCount, shuffled.length));

    setQuestions(selected);
    setCurrentQuestionIndex(0);
    setGameStarted(true);
    setPlayer1Score(0);
    setPlayer2Score(0);
    setCurrentPlayer(1);
    setGameCompleted(false);
  };

  const handleAnswer = (result) => {
    const isCorrect = result?.isCorrect;
    if (currentPlayer === 1) {
      setPlayer1Score(prev => prev + (isCorrect ? 10 : 0));
    } else {
      setPlayer2Score(prev => prev + (isCorrect ? 10 : 0));
    }
  };

  const goToNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setCurrentPlayer(prev => (prev === 1 ? 2 : 1));
    } else {
      endGame();
    }
  };

  const endGame = () => {
    setGameCompleted(true);
    setGameStarted(false);
    const winner = player1Score > player2Score ? 1 : player2Score > player1Score ? 2 : 0;
    recordChallengeResult(player1Score, player2Score, winner);
  };

  const winner = player1Score > player2Score ? 1 : player2Score > player1Score ? 2 : 0;

  if (gameCompleted) {
    return (
      <div className="min-h-screen py-8 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="card"
          >
            <div className="text-6xl mb-6">
              {winner === 0 ? '🤝' : winner === 1 ? '👑' : '🏆'}
            </div>
            
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              {winner === 0 ? 'It\'s a Tie!' : `Player ${winner} Wins!`}
            </h1>
            
            <div className="grid grid-cols-2 gap-8 mb-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{player1Score}</div>
                <div className="text-sm text-gray-600">Player 1</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">{player2Score}</div>
                <div className="text-sm text-gray-600">Player 2</div>
              </div>
            </div>

            <button onClick={startGame} className="btn-primary">
              <Play className="w-5 h-5 mr-2" />
              Play Again
            </button>
          </motion.div>
        </div>
      </div>
    );
  }

  if (gameStarted) {
    const currentQuestion = questions[currentQuestionIndex];
    const progressPercent = (currentQuestionIndex / (questions.length || 1)) * 100;
    return (
      <div className="min-h-screen py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Challenge Mode ⚔️</h1>
            <p className="text-gray-600">Two players take turns answering questions</p>
          </div>

          {/* Score and Turn Display */}
          <div className="grid grid-cols-2 gap-8 mb-6">
            <div className={`card text-center ${currentPlayer === 1 ? 'ring-2 ring-blue-500' : ''}`}>
              <div className="text-3xl font-bold text-blue-600 mb-2">{player1Score}</div>
              <div className="text-lg text-gray-700">Player 1</div>
              {currentPlayer === 1 && <div className="text-sm text-blue-600 mt-2">🎯 Current Turn</div>}
            </div>
            <div className={`card text-center ${currentPlayer === 2 ? 'ring-2 ring-purple-500' : ''}`}>
              <div className="text-3xl font-bold text-purple-600 mb-2">{player2Score}</div>
              <div className="text-lg text-gray-700">Player 2</div>
              {currentPlayer === 2 && <div className="text-sm text-purple-600 mt-2">🎯 Current Turn</div>}
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">
                Question {currentQuestionIndex + 1} of {questions.length}
              </span>
              <button onClick={endGame} className="text-sm text-gray-600 hover:text-gray-800">End Game</button>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-gradient-to-r from-primary-500 to-secondary-500 h-2 rounded-full transition-all duration-300" style={{ width: `${progressPercent}%` }}></div>
            </div>
          </div>

          {/* Question Card */}
          {currentQuestion && (
            <QuizCard
              question={currentQuestion}
              onAnswer={handleAnswer}
              onNext={goToNext}
              questionNumber={currentQuestionIndex + 1}
              totalQuestions={questions.length}
              showExplanation={false}
              isTimed={isTimed}
              timeLimit={timeLimit}
            />
          )}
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
            Challenge Mode ⚔️
          </h1>
          <p className="text-xl text-gray-600">
            Compete with friends on the same device!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card text-center"
        >
          <div className="text-6xl mb-6">👥</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Two-Player Local Challenge
          </h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Take turns answering questions. Each correct answer earns 10 points. 
            The player with the highest score at the end wins!
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="text-center">
              <div className="text-3xl mb-2">🎯</div>
              <h3 className="font-semibold text-gray-900 mb-2">Take Turns</h3>
              <p className="text-sm text-gray-600">Players alternate answering questions</p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">💎</div>
              <h3 className="font-semibold text-gray-900 mb-2">Earn Points</h3>
              <p className="text-sm text-gray-600">10 points for each correct answer</p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">🏆</div>
              <h3 className="font-semibold text-gray-900 mb-2">Win the Game</h3>
              <p className="text-sm text-gray-600">Highest score takes the victory</p>
            </div>
          </div>

          {/* Game Options */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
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
              <label className="block text-sm font-medium text-gray-700 mb-2">Questions</label>
              <select
                value={questionCount}
                onChange={(e) => setQuestionCount(parseInt(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              >
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={15}>15</option>
                <option value={20}>20</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Timer</label>
              <div className="space-y-2">
                <select
                  value={isTimed ? 'timed' : 'off'}
                  onChange={(e) => setIsTimed(e.target.value === 'timed')}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                >
                  <option value="timed">Timed</option>
                  <option value="off">Off</option>
                </select>
                {isTimed && (
                  <select
                    value={timeLimit}
                    onChange={(e) => setTimeLimit(parseInt(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  >
                    <option value={15}>15s</option>
                    <option value={30}>30s</option>
                    <option value={45}>45s</option>
                    <option value={60}>60s</option>
                  </select>
                )}
              </div>
            </div>
          </div>

          <button onClick={startGame} className="btn-primary">
            <Sword className="w-5 h-5 mr-2" />
            Start Challenge
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default ChallengeMode;


