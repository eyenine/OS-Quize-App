import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sword, Users, Trophy, Play } from 'lucide-react';
import { useUser } from '../contexts/UserContext';

const ChallengeMode = () => {
  const { recordChallengeResult } = useUser();
  const [gameStarted, setGameStarted] = useState(false);
  const [player1Score, setPlayer1Score] = useState(0);
  const [player2Score, setPlayer2Score] = useState(0);
  const [currentPlayer, setCurrentPlayer] = useState(1);
  const [gameCompleted, setGameCompleted] = useState(false);

  const startGame = () => {
    setGameStarted(true);
    setPlayer1Score(0);
    setPlayer2Score(0);
    setCurrentPlayer(1);
    setGameCompleted(false);
  };

  const handleAnswer = (isCorrect) => {
    if (currentPlayer === 1) {
      setPlayer1Score(prev => prev + (isCorrect ? 10 : 0));
      setCurrentPlayer(2);
    } else {
      setPlayer2Score(prev => prev + (isCorrect ? 10 : 0));
      setCurrentPlayer(1);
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

          {/* Game Controls */}
          <div className="card text-center">
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              Player {currentPlayer}'s Turn
            </h3>
            <p className="text-gray-600 mb-6">
              Answer correctly to earn points!
            </p>
            
            <div className="flex justify-center space-x-4 mb-6">
              <button
                onClick={() => handleAnswer(true)}
                className="px-6 py-3 bg-success-500 text-white rounded-lg hover:bg-success-600 transition-colors"
              >
                ✅ Correct Answer
              </button>
              <button
                onClick={() => handleAnswer(false)}
                className="px-6 py-3 bg-danger-500 text-white rounded-lg hover:bg-danger-600 transition-colors"
              >
                ❌ Wrong Answer
              </button>
            </div>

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


