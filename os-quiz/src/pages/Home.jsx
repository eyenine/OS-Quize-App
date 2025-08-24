import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useUser } from '../contexts/UserContext';
import { 
  BookOpen, 
  Gamepad2, 
  Sword, 
  Trophy, 
  TrendingUp, 
  Target,
  Brain
} from 'lucide-react';
import { calculateXPProgress, getLevelTitle } from '../utils/xpSystem';
import { categories } from '../data/quizData';

const Home = () => {
  const { progress, stats, badges } = useUser();
  const xpProgress = calculateXPProgress(progress.xp);
  const levelTitle = getLevelTitle(progress.level);

  const modeCards = [
    {
      title: 'Learn Mode',
      description: 'Study OS concepts with explanations',
      icon: BookOpen,
      href: '/learn',
      color: 'from-blue-500 to-blue-600',
      bgColor: 'from-blue-50 to-blue-100',
      borderColor: 'border-blue-200'
    },
    {
      title: 'Quiz Mode',
      description: 'Test your knowledge with timed quizzes',
      icon: Gamepad2,
      href: '/quiz',
      color: 'from-green-500 to-green-600',
      bgColor: 'from-green-50 to-green-100',
      borderColor: 'border-green-200'
    },
    {
      title: 'Enhanced Quiz',
      description: 'Adaptive quizzes with hints and explanations',
      icon: Gamepad2,
      href: '/enhanced-quiz',
      color: 'from-teal-500 to-teal-600',
      bgColor: 'from-teal-50 to-teal-100',
      borderColor: 'border-teal-200'
    },
    {
      title: 'Challenge Mode',
      description: 'Compete with friends locally',
      icon: Sword,
      href: '/challenge',
      color: 'from-purple-500 to-purple-600',
      bgColor: 'from-purple-50 to-purple-100',
      borderColor: 'border-purple-200'
    },
    {
      title: 'OS Algorithms',
      description: 'Interactive algorithm visualizations and simulations',
      icon: Brain,
      href: '/algorithms',
      color: 'from-pink-500 to-pink-600',
      bgColor: 'from-pink-50 to-pink-100',
      borderColor: 'border-pink-200'
    },
    {
      title: 'Leaderboard',
      description: 'View your progress and achievements',
      icon: Trophy,
      href: '/leaderboard',
      color: 'from-yellow-500 to-yellow-600',
      bgColor: 'from-yellow-50 to-yellow-100',
      borderColor: 'border-yellow-200'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
            Welcome to <span className="bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
              OS Quiz App
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Master Operating Systems concepts through interactive quizzes, 
            earn XP, unlock badges, and become an OS expert!
          </p>
        </motion.div>

        {/* User Stats Overview */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          <motion.div variants={itemVariants} className="card text-center">
            <div className="text-3xl mb-2">🎯</div>
            <div className="text-2xl font-bold text-primary-600">{progress.level}</div>
            <div className="text-sm text-gray-600">{levelTitle}</div>
            <div className="mt-2">
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-primary-500 to-secondary-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${xpProgress.progressPercentage}%` }}
                ></div>
              </div>
              <div className="text-xs text-gray-500 mt-1">
                {xpProgress.xpInCurrentLevel} / {xpProgress.xpNeededForNextLevel} XP
              </div>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="card text-center">
            <div className="text-3xl mb-2">💎</div>
            <div className="text-2xl font-bold text-secondary-600">{progress.xp}</div>
            <div className="text-sm text-gray-600">Total XP</div>
          </motion.div>

          <motion.div variants={itemVariants} className="card text-center">
            <div className="text-3xl mb-2">🔥</div>
            <div className="text-2xl font-bold text-orange-600">{progress.bestStreak}</div>
            <div className="text-sm text-gray-600">Best Streak</div>
          </motion.div>

          <motion.div variants={itemVariants} className="card text-center">
            <div className="text-3xl mb-2">🏆</div>
            <div className="text-2xl font-bold text-yellow-600">{badges.length}</div>
            <div className="text-sm text-gray-600">Badges Earned</div>
          </motion.div>
        </motion.div>

        {/* Quiz Modes */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">
            Choose Your Learning Mode
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {modeCards.map((mode, index) => {
              const Icon = mode.icon;
              return (
                <motion.div
                  key={mode.title}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  className="group"
                >
                  <Link to={mode.href}>
                    <div className={`card h-full bg-gradient-to-br ${mode.bgColor} border-2 ${mode.borderColor} hover:shadow-xl transition-all duration-300 group-hover:border-opacity-100`}>
                      <div className="text-center">
                        <div className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-r ${mode.color} rounded-full flex items-center justify-center text-white text-2xl`}>
                          <Icon className="w-8 h-8" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{mode.title}</h3>
                        <p className="text-gray-600 text-sm">{mode.description}</p>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Recent Progress */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">
            Your Progress
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Category Progress */}
            <div className="card">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <Target className="w-5 h-5 mr-2 text-primary-600" />
                Category Mastery
              </h3>
              <div className="space-y-3">
                {categories.map((category) => {
                  const categoryProgress = progress.categories[category.id] || { total: 0, correct: 0 };
                  const accuracy = categoryProgress.total > 0 ? (categoryProgress.correct / categoryProgress.total) * 100 : 0;
                  return (
                    <div key={category.id} className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <span className="text-xl">{category.icon}</span>
                        <span className="text-sm font-medium text-gray-700">{category.name}</span>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium text-gray-900">
                          {categoryProgress.correct}/{categoryProgress.total}
                        </div>
                        <div className="text-xs text-gray-500">{accuracy.toFixed(0)}%</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Quick Stats */}
            <div className="card">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <TrendingUp className="w-5 h-5 mr-2 text-success-600" />
                Quick Stats
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Questions Answered</span>
                  <span className="font-semibold text-gray-900">{stats.questionsAnswered}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Accuracy</span>
                  <span className="font-semibold text-gray-900">{stats.accuracy.toFixed(1)}%</span>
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
                  <span className="text-gray-600">Current Streak</span>
                  <span className="font-semibold text-orange-600">{progress.currentStreak}</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-primary-50 to-secondary-50 rounded-2xl p-8 border-2 border-primary-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Ready to Level Up? 🚀
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Start with Learn Mode to understand concepts, then test your knowledge in Quiz Mode. 
              Challenge your friends and climb the leaderboard!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/learn" className="btn-primary">
                <BookOpen className="w-5 h-5 mr-2" />
                Start Learning
              </Link>
              <Link to="/quiz" className="btn-secondary">
                <Gamepad2 className="w-5 h-5 mr-2" />
                Take a Quiz
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Home;




