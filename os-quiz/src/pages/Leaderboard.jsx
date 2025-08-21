import React from 'react';
import { motion } from 'framer-motion';
import { useUser } from '../contexts/UserContext';
import { Trophy, Star, Target, TrendingUp, Award } from 'lucide-react';
import { badges, badgeColors } from '../data/badges';
import { categories } from '../data/quizData';

const Leaderboard = () => {
  const { progress, stats, badges: userBadges } = useUser();

  const earnedBadges = badges.filter(badge => userBadges.includes(badge.id));
  const unearnedBadges = badges.filter(badge => !userBadges.includes(badge.id));

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Leaderboard 🏆
          </h1>
          <p className="text-xl text-gray-600">
            Your progress, achievements, and statistics
          </p>
        </motion.div>

        {/* Stats Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          <div className="card text-center">
            <div className="text-3xl mb-2">🎯</div>
            <div className="text-2xl font-bold text-primary-600">{progress.level}</div>
            <div className="text-sm text-gray-600">Current Level</div>
          </div>
          <div className="card text-center">
            <div className="text-3xl mb-2">💎</div>
            <div className="text-2xl font-bold text-secondary-600">{progress.xp}</div>
            <div className="text-sm text-gray-600">Total XP</div>
          </div>
          <div className="card text-center">
            <div className="text-3xl mb-2">🔥</div>
            <div className="text-2xl font-bold text-orange-600">{progress.bestStreak}</div>
            <div className="text-sm text-gray-600">Best Streak</div>
          </div>
          <div className="card text-center">
            <div className="text-3xl mb-2">✅</div>
            <div className="text-2xl font-bold text-success-600">{stats.accuracy.toFixed(1)}%</div>
            <div className="text-sm text-gray-600">Accuracy</div>
          </div>
        </motion.div>

        {/* Detailed Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12"
        >
          {/* Quiz Statistics */}
          <div className="card">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <TrendingUp className="w-6 h-6 mr-2 text-primary-600" />
              Quiz Statistics
            </h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Questions Answered</span>
                <span className="font-semibold text-gray-900">{stats.questionsAnswered}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Quizzes Completed</span>
                <span className="font-semibold text-gray-900">{stats.quizzesCompleted}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Perfect Scores</span>
                <span className="font-semibold text-gray-900">{stats.perfectScores}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Average Time</span>
                <span className="font-semibold text-gray-900">{stats.averageTime.toFixed(1)}s</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Total Time</span>
                <span className="font-semibold text-gray-900">{Math.floor(stats.totalTime / 60)}m {Math.floor(stats.totalTime % 60)}s</span>
              </div>
            </div>
          </div>

          {/* Category Progress */}
          <div className="card">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <Target className="w-6 h-6 mr-2 text-success-600" />
              Category Progress
            </h2>
            <div className="space-y-4">
              {categories.map((category) => {
                const categoryProgress = progress.categories[category.id] || { total: 0, correct: 0 };
                const accuracy = categoryProgress.total > 0 ? (categoryProgress.correct / categoryProgress.total) * 100 : 0;
                
                return (
                  <div key={category.id} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <span className="text-lg">{category.icon}</span>
                        <span className="text-sm font-medium text-gray-700">{category.name}</span>
                      </div>
                      <span className="text-sm text-gray-500">
                        {categoryProgress.correct}/{categoryProgress.total}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-primary-500 to-secondary-500 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${accuracy}%` }}
                      ></div>
                    </div>
                    <div className="text-xs text-gray-500 text-right">
                      {accuracy.toFixed(0)}% accuracy
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="card mb-12"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Award className="w-6 h-6 mr-2 text-yellow-600" />
            Badges & Achievements
          </h2>
          
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Earned Badges ({earnedBadges.length})
            </h3>
            {earnedBadges.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {earnedBadges.map((badge) => (
                  <div key={badge.id} className={`p-4 rounded-lg bg-gradient-to-r ${badgeColors[badge.color]} text-white`}>
                    <div className="text-2xl mb-2">{badge.icon}</div>
                    <h4 className="font-semibold mb-1">{badge.name}</h4>
                    <p className="text-sm opacity-90">{badge.description}</p>
                    <div className="text-xs opacity-75 mt-2">+{badge.xpReward} XP</div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <div className="text-4xl mb-2">🎯</div>
                <p>No badges earned yet. Keep learning to unlock achievements!</p>
              </div>
            )}
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Available Badges ({unearnedBadges.length})
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {unearnedBadges.slice(0, 9).map((badge) => (
                <div key={badge.id} className="p-4 rounded-lg bg-gray-100 border-2 border-dashed border-gray-300">
                  <div className="text-2xl mb-2 opacity-50">{badge.icon}</div>
                  <h4 className="font-semibold mb-1 text-gray-500">{badge.name}</h4>
                  <p className="text-sm text-gray-400">{badge.description}</p>
                  <div className="text-xs text-gray-400 mt-2">+{badge.xpReward} XP</div>
                </div>
              ))}
            </div>
            {unearnedBadges.length > 9 && (
              <div className="text-center mt-4 text-sm text-gray-500">
                +{unearnedBadges.length - 9} more badges to unlock
              </div>
            )}
          </div>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="card"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Star className="w-6 h-6 mr-2 text-yellow-600" />
            Recent Activity
          </h2>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <span className="text-2xl">📚</span>
                <div>
                  <div className="font-medium text-gray-900">Started Learning</div>
                  <div className="text-sm text-gray-500">You began your OS learning journey</div>
                </div>
              </div>
              <div className="text-sm text-gray-500">Today</div>
            </div>
            
            {progress.totalQuestions > 0 && (
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">🎯</span>
                  <div>
                    <div className="font-medium text-gray-900">Answered Questions</div>
                    <div className="text-sm text-gray-500">{progress.totalQuestions} questions completed</div>
                  </div>
                </div>
                <div className="text-sm text-gray-500">Ongoing</div>
              </div>
            )}
            
            {progress.bestStreak > 0 && (
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">🔥</span>
                  <div>
                    <div className="font-medium text-gray-900">Best Streak</div>
                    <div className="text-sm text-gray-500">{progress.bestStreak} correct answers in a row</div>
                  </div>
                </div>
                <div className="text-sm text-gray-500">Achievement</div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Leaderboard;




