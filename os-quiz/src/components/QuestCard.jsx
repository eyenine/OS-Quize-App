import React from 'react';
import { motion } from 'framer-motion';
import { Target, Trophy, Clock, Star, CheckCircle, Lock, Gift } from 'lucide-react';
import { useUser } from '../contexts/UserContext';

const QuestCard = ({ quest, onClaim, isCompleted = false }) => {
  const { progress } = useUser();
  const progressPercentage = (quest.current / quest.target) * 100;
  const isClaimable = isCompleted && !quest.claimed;

  const getQuestIcon = () => {
    switch (quest.type) {
      case 'daily':
        return <Clock className="w-5 h-5 text-blue-600" />;
      case 'weekly':
        return <Target className="w-5 h-5 text-purple-600" />;
      default:
        return <Star className="w-5 h-5 text-yellow-600" />;
    }
  };

  const getQuestColor = () => {
    switch (quest.type) {
      case 'daily':
        return 'blue';
      case 'weekly':
        return 'purple';
      default:
        return 'yellow';
    }
  };

  const getQuestBg = () => {
    const color = getQuestColor();
    return `bg-${color}-50 border-${color}-200`;
  };

  const getQuestText = () => {
    const color = getQuestColor();
    return `text-${color}-800`;
  };

  const getQuestAccent = () => {
    const color = getQuestColor();
    return `bg-${color}-100 text-${color}-800`;
  };

  const handleClaim = () => {
    if (isClaimable && onClaim) {
      onClaim(quest.id);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      className={`${getQuestBg()} border rounded-lg p-4 shadow-sm transition-all duration-200`}
    >
      {/* Quest Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          {getQuestIcon()}
          <div>
            <h3 className={`font-semibold ${getQuestText()}`}>
              {quest.title}
            </h3>
            <p className="text-sm text-gray-600">
              {quest.description}
            </p>
          </div>
        </div>
        
        <div className={`px-2 py-1 rounded-full text-xs font-medium ${getQuestAccent()}`}>
          {quest.type}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-3">
        <div className="flex items-center justify-between text-sm mb-1">
          <span className="text-gray-600">Progress</span>
          <span className="font-medium text-gray-800">
            {quest.current} / {quest.target}
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <motion.div
            className={`h-2 rounded-full ${
              progressPercentage >= 100 
                ? 'bg-green-500' 
                : progressPercentage >= 50 
                ? 'bg-yellow-500' 
                : 'bg-blue-500'
            }`}
            initial={{ width: 0 }}
            animate={{ width: `${Math.min(progressPercentage, 100)}%` }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />
        </div>
      </div>

      {/* Quest Details */}
      <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
        <div className="flex items-center gap-1">
          <Star className="w-4 h-4 text-yellow-500" />
          <span>Difficulty: {quest.difficulty || 'Any'}</span>
        </div>
        
        {quest.category && quest.category !== 'any' && (
          <div className={`px-2 py-1 rounded-full text-xs ${getQuestAccent()}`}>
            {quest.category.replace('_', ' ').toUpperCase()}
          </div>
        )}
      </div>

      {/* Rewards */}
      <div className="bg-white rounded-lg p-3 mb-3">
        <div className="flex items-center gap-2 mb-2">
          <Gift className="w-4 h-4 text-green-600" />
          <span className="text-sm font-medium text-gray-800">Rewards</span>
        </div>
        <div className="flex items-center gap-3">
          {quest.reward.xp && (
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-yellow-500" />
              <span className="text-sm text-gray-700">+{quest.reward.xp} XP</span>
            </div>
          )}
          {quest.reward.badge && (
            <div className="flex items-center gap-1">
              <Trophy className="w-4 h-4 text-yellow-600" />
              <span className="text-sm text-gray-700">Badge</span>
            </div>
          )}
        </div>
      </div>

      {/* Quest Status */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {isCompleted ? (
            <CheckCircle className="w-5 h-5 text-green-600" />
          ) : (
            <Lock className="w-5 h-5 text-gray-400" />
          )}
          <span className={`text-sm font-medium ${
            isCompleted ? 'text-green-600' : 'text-gray-500'
          }`}>
            {isCompleted ? 'Completed!' : 'In Progress'}
          </span>
        </div>

        {isClaimable && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleClaim}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            Claim Reward
          </motion.button>
        )}
      </div>

      {/* Expiry Info */}
      {quest.expiresAt && (
        <div className="mt-3 pt-3 border-t border-gray-200">
          <div className="flex items-center gap-1 text-xs text-gray-500">
            <Clock className="w-3 h-3" />
            <span>
              {quest.type === 'daily' ? 'Resets daily' : 'Resets weekly'}
            </span>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default QuestCard;


