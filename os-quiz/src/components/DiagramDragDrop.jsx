import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { CheckCircle, XCircle, Clock, Star, RotateCcw, Target, Award } from 'lucide-react';
import { useUser } from '../contexts/UserContext';
import { calculateXPReward } from '../utils/xpSystem';
import { updateDiagramProgress } from '../utils/enhancedLocalStorage';

const DiagramDragDrop = ({ 
  question, 
  onAnswer, 
  onNext, 
  questionNumber, 
  totalQuestions,
  showExplanation = true,
  isTimed = false,
  timeLimit = 60, // Longer time for diagram questions
  showHint = true
}) => {
  const { addXP } = useUser();
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [timeLeft, setTimeLeft] = useState(timeLimit);
  const [startTime, setStartTime] = useState(Date.now());
  const [showHintText, setShowHintText] = useState(false);
  const [hintUsed, setHintUsed] = useState(false);
  const [items, setItems] = useState([]);
  const [targetPositions, setTargetPositions] = useState([]);
  const [userOrder, setUserOrder] = useState([]);
  const [score, setScore] = useState(0);

  // Initialize diagram data
  useEffect(() => {
    console.log('=== DiagramDragDrop: Initializing diagram data ===');
    console.log('Question received:', question);
    console.log('Question type:', question.type);
    console.log('Question options:', question.options);
    console.log('Question answer:', question.answer);
    console.log('Question emojis:', question.emojis);
    console.log('Question diagramPositions:', question.diagramPositions);
    
    if (question.type === 'diagram' && question.diagramPositions) {
      try {
        // Create draggable items from options
        const initialItems = question.options.map((option, index) => ({
          id: `item-${index}`,
          content: option,
          emoji: question.emojis && question.emojis[index] ? question.emojis[index] : '📋'
        }));
        
        console.log('Created initial items:', initialItems);
        setItems(initialItems);
        
        // Create target positions if they exist
        if (question.diagramPositions && Array.isArray(question.diagramPositions)) {
          const positions = question.diagramPositions.map((pos, index) => ({
            id: `target-${index}`,
            x: pos.x || 100 + (index * 150),
            y: pos.y || 100,
            label: pos.label || `Position ${index + 1}`,
            expectedItem: question.options[index]
          }));
          
          console.log('Created target positions:', positions);
          setTargetPositions(positions);
        }
      } catch (error) {
        console.error('Error initializing diagram data:', error);
        // Fallback to simple list if diagram data is invalid
        const fallbackItems = question.options.map((option, index) => ({
          id: `item-${index}`,
          content: option,
          emoji: '📋'
        }));
        setItems(fallbackItems);
        setTargetPositions([]);
      }
    } else {
      console.warn('Question is not a diagram type or missing diagramPositions');
      console.warn('Question type:', question.type);
      console.warn('Has diagramPositions:', !!question.diagramPositions);
    }
  }, [question]);

  // Reset state when question changes
  useEffect(() => {
    setIsAnswered(false);
    setIsCorrect(false);
    setTimeLeft(timeLimit);
    setStartTime(Date.now());
    setShowHintText(false);
    setHintUsed(false);
    setUserOrder([]);
    setScore(0);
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
      handleSubmit([]);
    }
  };

  const handleDragEnd = (result) => {
    console.log('=== handleDragEnd called ===');
    console.log('Drag result:', result);
    
    if (!result.destination) {
      console.log('No destination, drag cancelled');
      return;
    }

    const newItems = Array.from(items);
    const [reorderedItem] = newItems.splice(result.source.index, 1);
    newItems.splice(result.destination.index, 0, reorderedItem);
    
    console.log('Reordered items:', newItems);
    console.log('New user order:', newItems.map(item => item.content));
    
    setItems(newItems);
    setUserOrder(newItems.map(item => item.content));
  };

  const handleSubmit = (submittedOrder = null) => {
    if (isAnswered) return;

    const endTime = Date.now();
    const timeSpent = (endTime - startTime) / 1000;
    
    const finalOrder = submittedOrder || userOrder;
    const correctOrder = question.answer;
    
    // Calculate score based on correct positions
    let correctPositions = 0;
    let partialScore = 0;
    
    if (Array.isArray(correctOrder)) {
      correctPositions = finalOrder.filter((item, index) => item === correctOrder[index]).length;
      partialScore = (correctPositions / correctOrder.length) * 100;
    } else {
      // Single answer question
      correctPositions = finalOrder.includes(correctOrder) ? 1 : 0;
      partialScore = correctPositions * 100;
    }
    
    const isFullyCorrect = correctPositions === correctOrder.length;
    const isPartiallyCorrect = partialScore >= 60; // 60% threshold for partial credit
    
    setIsAnswered(true);
    setIsCorrect(isFullyCorrect);
    setScore(partialScore);
    
    // Calculate XP with diagram bonus
    const baseXP = question.xp || 20;
    const diagramBonus = question.type === 'diagram' ? 1.3 : 1.0;
    const accuracyBonus = partialScore / 100;
    const hintPenalty = hintUsed ? 0.9 : 1.0;
    const xpEarned = calculateXPReward(baseXP, question.difficulty, 0, timeSpent) * diagramBonus * accuracyBonus * hintPenalty;
    
    // Add XP to user progress
    addXP(xpEarned, {
      isCorrect: isFullyCorrect,
      category: question.category,
      difficulty: question.difficulty,
      timeSpent,
      questionType: question.type,
      hintUsed,
      accuracy: partialScore
    });

    // Update diagram progress
    if (question.type === 'diagram') {
      updateDiagramProgress(question.id, partialScore, timeSpent);
    }

    // Call parent callback
    onAnswer({
      questionId: question.id,
      selectedAnswer: finalOrder,
      isCorrect: isFullyCorrect,
      timeSpent,
      xpEarned,
      hintUsed,
      accuracy: partialScore,
      correctPositions
    });
  };

  const toggleHint = () => {
    if (!hintUsed && question.hint) {
      setShowHintText(!showHintText);
      setHintUsed(true);
    }
  };

  const resetDiagram = () => {
    if (question.type === 'diagram' && question.diagramPositions) {
      const initialItems = question.options.map((option, index) => ({
        id: `item-${index}`,
        content: option,
        emoji: question.emojis[index] || '📋'
      }));
      
      setItems(initialItems);
      setUserOrder([]);
    }
  };

  const renderDiagramHeader = () => {
    return (
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-green-100 to-blue-100 p-4 rounded-lg mb-4 border-l-4 border-green-500"
      >
        <div className="flex items-center gap-2 mb-2">
          <Target className="w-5 h-5 text-green-600" />
          <span className="font-semibold text-green-800">Diagram Mode</span>
        </div>
        <p className="text-sm text-green-700 italic">Drag and drop items to arrange them correctly</p>
      </motion.div>
    );
  };

  const renderDragDropArea = () => {
    if (question.type !== 'diagram') {
      return (
        <div className="text-center text-gray-500">
          <p>Unsupported question type: {question.type}</p>
        </div>
      );
    }

    return (
      <div className="space-y-6">
        {/* Question */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="text-lg font-medium text-gray-800 mb-4">
            {question.question}
          </div>
          
          {/* Emoji visualization */}
          <div className="flex justify-center gap-3 mb-4">
            {question.emojis.map((emoji, index) => (
              <motion.div
                key={index}
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: index * 0.1, type: "spring" }}
                className="text-3xl"
              >
                {emoji}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Drag and Drop Area */}
        <div className="bg-gray-50 p-6 rounded-lg border-2 border-dashed border-gray-300">
          <DragDropContext onDragEnd={handleDragEnd}>
            <Droppable droppableId="diagram-area" direction="horizontal">
              {(provided) => (
                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  className="flex flex-wrap gap-4 justify-center min-h-32"
                >
                  {items.map((item, index) => (
                    <Draggable key={item.id} draggableId={item.id} index={index}>
                      {(provided, snapshot) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          className={`bg-white p-4 rounded-lg shadow-md border-2 cursor-move transition-all ${
                            snapshot.isDragging
                              ? 'border-blue-500 shadow-lg scale-105'
                              : 'border-gray-200 hover:border-blue-300'
                          }`}
                        >
                          <div className="text-center">
                            <div className="text-2xl mb-2">{item.emoji}</div>
                            <div className="text-sm font-medium text-gray-800 max-w-24">
                              {item.content}
                            </div>
                          </div>
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </DragDropContext>
          
          <div className="text-center mt-4 text-sm text-gray-600">
            Drag items to reorder them, then submit your answer
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-center gap-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleSubmit()}
            disabled={isAnswered || items.length === 0}
            className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white px-8 py-3 rounded-lg font-medium transition-colors"
          >
            Submit Answer
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={resetDiagram}
            disabled={isAnswered}
            className="bg-gray-500 hover:bg-gray-600 disabled:bg-gray-400 text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            <RotateCcw className="w-4 h-4 inline mr-2" />
            Reset
          </motion.button>
        </div>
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
          <Award className="w-5 h-5 text-blue-600" />
          <span className="font-medium text-blue-800">Explanation</span>
        </div>
        <p className="text-sm text-blue-700">{question.explanation}</p>
        
        {/* Show correct order */}
        <div className="mt-3 p-3 bg-green-50 rounded border border-green-200">
          <div className="text-sm font-medium text-green-800 mb-2">Correct Order:</div>
          <div className="flex flex-wrap gap-2">
            {question.answer.map((item, index) => (
              <div key={index} className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                {index + 1}. {item}
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    );
  };

  const renderTimer = () => {
    if (!isTimed) return null;

    const timeColor = timeLeft <= 15 ? 'text-red-600' : timeLeft <= 30 ? 'text-yellow-600' : 'text-blue-600';
    const timeBg = timeLeft <= 15 ? 'bg-red-100' : timeLeft <= 30 ? 'bg-yellow-100' : 'bg-blue-100';

    return (
      <div className={`flex items-center gap-2 ${timeBg} px-3 py-2 rounded-full`}>
        <Clock className={`w-4 h-4 ${timeColor}`} />
        <span className={`font-mono font-bold ${timeColor}`}>
          {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
        </span>
      </div>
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

  const renderResult = () => {
    if (!isAnswered) return null;

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className={`text-center p-6 rounded-lg ${
          isCorrect ? 'bg-green-100 border border-green-200' : 'bg-orange-100 border border-orange-200'
        }`}
      >
        <div className="text-4xl mb-2">
          {isCorrect ? '🎉' : '💡'}
        </div>
        <div className={`text-xl font-bold mb-2 ${
          isCorrect ? 'text-green-800' : 'text-orange-800'
        }`}>
          {isCorrect ? 'Perfect!' : 'Good Try!'}
        </div>
        <div className={`text-lg ${
          isCorrect ? 'text-green-700' : 'text-orange-700'
        }`}>
          Score: {score.toFixed(1)}%
        </div>
        {!isCorrect && (
          <div className="text-sm text-orange-600 mt-2">
            You got {Math.round(score / 100 * question.answer.length)} out of {question.answer.length} positions correct
          </div>
        )}
      </motion.div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="max-w-5xl mx-auto p-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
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
        
        {renderTimer()}
      </div>

      {/* Diagram Header */}
      {renderDiagramHeader()}

      {/* Result Display */}
      {renderResult()}

      {/* Question Content */}
      {renderDragDropArea()}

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
            className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-medium transition-colors"
          >
            Next Question
          </motion.button>
        </motion.div>
      )}

      {/* Progress Bar */}
      <div className="mt-8">
        <div className="w-full bg-gray-200 rounded-full h-2">
          <motion.div
            className="bg-green-600 h-2 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${(questionNumber / totalQuestions) * 100}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>
    </motion.div>
  );
};

export default DiagramDragDrop;
