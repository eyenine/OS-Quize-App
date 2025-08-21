import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sword, Users, Trophy, Play, Clock, Target } from 'lucide-react';
import QuizCard from '../components/QuizCard';
import { quizData, categories } from '../data/quizData';
import { useUser } from '../contexts/UserContext';
import { saveChallengeScore } from '../utils/localStorage';

const ChallengeMode = () => {
  const { recordChallengeOutcome } = useUser();
  const [gameStarted, setGameStarted] = useState(false);
  const [player1Score, setPlayer1Score] = useState(0);
  const [player2Score, setPlayer2Score] = useState(0);
  const [currentPlayer, setCurrentPlayer] = useState(1);
  const [gameCompleted, setGameCompleted] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [questionCount, setQuestionCount] = useState(10);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isTimed, setIsTimed] = useState(false);
  const [timeLimit, setTimeLimit] = useState(30);
  const [isOvertime, setIsOvertime] = useState(false);
  const [overtimeBaseline, setOvertimeBaseline] = useState({ p1: 0, p2: 0 });
  const [overtimeTurnsThisRound, setOvertimeTurnsThisRound] = useState(0);

  const startGame = () => {
    setGameStarted(true);
    setPlayer1Score(0);
    setPlayer2Score(0);
    setCurrentPlayer(1);
    setGameCompleted(false);
    setIsOvertime(false);
    setOvertimeBaseline({ p1: 0, p2: 0 });
    setOvertimeTurnsThisRound(0);

    // Generate questions for this challenge
    let available = [...quizData];
    if (selectedCategory !== 'all') {
      available = available.filter(q => q.category === selectedCategory);
    }
    const shuffled = available.sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, Math.min(questionCount, shuffled.length));
    if (selected.length === 0) {
      alert('No questions available for the selected category. Please choose another.');
      setGameStarted(false);
      return;
    }
    setQuestions(selected);
    setCurrentQuestionIndex(0);
  };

  const handleQuizAnswer = (result) => {
    const isCorrect = !!result?.isCorrect;
    if (currentPlayer === 1) {
      setPlayer1Score(prev => prev + (isCorrect ? 10 : 0));
    } else {
      setPlayer2Score(prev => prev + (isCorrect ? 10 : 0));
    }
  };

  const appendRandomQuestion = () => {
    let pool = [...quizData];
    if (selectedCategory !== 'all') {
      pool = pool.filter(q => q.category === selectedCategory);
    }
    if (pool.length === 0) return;
    const next = pool[Math.floor(Math.random() * pool.length)];
    setQuestions(prev => [...prev, next]);
  };

  const nextTurn = () => {
    // Handle overtime resolution after each turn
    if (isOvertime) {
      const newTurns = overtimeTurnsThisRound + 1;
      setOvertimeTurnsThisRound(newTurns);
      if (newTurns >= 2) {
        const delta1 = player1Score - overtimeBaseline.p1;
        const delta2 = player2Score - overtimeBaseline.p2;
        if (delta1 !== delta2) {
          endGame();
          return;
        } else {
          // Start a new overtime round
          setOvertimeBaseline({ p1: player1Score, p2: player2Score });
          setOvertimeTurnsThisRound(0);
        }
      }
    }

    // Advance to next question, appending if needed
    if (currentQuestionIndex >= questions.length - 1) {
      if (!isOvertime) {
        // Regulation: if tie, enter overtime; else end game
        if (player1Score === player2Score) {
          setIsOvertime(true);
          setOvertimeBaseline({ p1: player1Score, p2: player2Score });
          setOvertimeTurnsThisRound(0);
          appendRandomQuestion();
          setCurrentQuestionIndex(prev => prev + 1);
          setCurrentPlayer(prev => (prev === 1 ? 2 : 1));
          return;
        }
        endGame();
        return;
      }
      // In overtime: keep appending questions
      appendRandomQuestion();
    }

    setCurrentQuestionIndex(prev => prev + 1);
    setCurrentPlayer(prev => (prev === 1 ? 2 : 1));
  };

  const endGame = () => {
    setGameCompleted(true);
    setGameStarted(false);
  };

  const winner = player1Score > player2Score ? 1 : player2Score > player1Score ? 2 : 0;

  if (gameCompleted) {
    const winner = player1Score > player2Score ? 1 : player2Score > player1Score ? 2 : 0;
    // Persist challenge result and update user progress/badges
    if (winner !== 0) {
      saveChallengeScore(player1Score, player2Score, winner);
      recordChallengeOutcome(winner);
    } else {
      saveChallengeScore(player1Score, player2Score, winner);
    }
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
    return (
      <div className="min-h-screen py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Challenge Mode ⚔️
            </h1>
            <p className="text-gray-600">
              Two players compete on the same device
            </p>
          </div>

          {isOvertime && (
            <div className="card bg-yellow-50 border-2 border-yellow-200 mb-6 text-center">
              <div className="text-lg font-semibold text-yellow-800">Sudden Death Overtime</div>
              <div className="text-sm text-yellow-700">First to lead after both turns wins</div>
            </div>
          )}

          {/* Score Display */}
          <div className="grid grid-cols-2 gap-8 mb-8">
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

          {/* Progress + Settings Summary */}
          <div className="flex items-center justify-between mb-6">
            <div className="text-sm text-gray-600">
              Question {currentQuestionIndex + 1} of {questions.length}
            </div>
            <div className="flex items-center space-x-4 text-sm text-gray-600">
              <div className="flex items-center space-x-1">
                <Target className="w-4 h-4" />
                <span>{selectedCategory === 'all' ? 'All Categories' : selectedCategory}</span>
              </div>
              {isTimed && (
                <div className="flex items-center space-x-1">
                  <Clock className="w-4 h-4" />
                  <span>{timeLimit}s</span>
                </div>
              )}
            </div>
          </div>

          {/* Question Card */}
          {currentQuestion && (
            <QuizCard
              question={currentQuestion}
              onAnswer={handleQuizAnswer}
              onNext={nextTurn}
              questionNumber={currentQuestionIndex + 1}
              totalQuestions={questions.length}
              showExplanation={false}
              isTimed={isTimed}
              timeLimit={timeLimit}
            />
          )}

          <div className="text-center mt-6">
            <button onClick={endGame} className="btn-secondary">
              End Game
            </button>
          </div>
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
          className="card"
        >
          <div className="text-center mb-6">
            <div className="text-6xl mb-4">👥</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Two-Player Local Challenge
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Take turns answering questions. Each correct answer earns 10 points. The player with the highest score wins!
            </p>
          </div>

          {/* Settings */}
          <h3 className="text-xl font-bold text-gray-900 mb-4">Game Settings</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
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
                <option value={5}>5 Questions</option>
                <option value={10}>10 Questions</option>
                <option value={15}>15 Questions</option>
                <option value={20}>20 Questions</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Timer</label>
              <div className="flex items-center space-x-3">
                <input
                  id="timed-toggle"
                  type="checkbox"
                  checked={isTimed}
                  onChange={(e) => setIsTimed(e.target.checked)}
                />
                <label htmlFor="timed-toggle" className="text-sm text-gray-700">Enable timer</label>
              </div>
              {isTimed && (
                <select
                  value={timeLimit}
                  onChange={(e) => setTimeLimit(parseInt(e.target.value))}
                  className="mt-2 w-full px-3 py-2 border border-gray-300 rounded-lg"
                >
                  <option value={15}>15 seconds</option>
                  <option value={30}>30 seconds</option>
                  <option value={45}>45 seconds</option>
                  <option value={60}>60 seconds</option>
                </select>
              )}
            </div>
          </div>

          <div className="text-center">
            <button onClick={startGame} className="btn-primary">
              <Sword className="w-5 h-5 mr-2" />
              Start Challenge
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ChallengeMode;




