'use client';

import { useState, useEffect, useCallback } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';

// Mock questions data - in a real app, this would come from an API
const mockQuestions = [
  {
    id: 1,
    question: "What is the capital of France?",
    options: ["London", "Berlin", "Paris", "Madrid"],
    correctAnswer: 2,
    explanation: "Paris is the capital and most populous city of France."
  },
  {
    id: 2,
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"],
    correctAnswer: 1,
    explanation: "Mars is known as the Red Planet due to iron oxide on its surface."
  },
  {
    id: 3,
    question: "What is 2 + 2 × 3?",
    options: ["8", "12", "10", "6"],
    correctAnswer: 0,
    explanation: "According to order of operations (PEMDAS), multiplication comes before addition: 2 + (2 × 3) = 2 + 6 = 8."
  },
  {
    id: 4,
    question: "Who wrote 'Romeo and Juliet'?",
    options: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"],
    correctAnswer: 1,
    explanation: "William Shakespeare wrote Romeo and Juliet around 1595."
  },
  {
    id: 5,
    question: "What is the chemical symbol for water?",
    options: ["H2O", "CO2", "O2", "NaCl"],
    correctAnswer: 0,
    explanation: "H2O is the chemical formula for water, consisting of 2 hydrogen atoms and 1 oxygen atom."
  }
];

export default function TestAttempt() {
  const params = useParams();
  const router = useRouter();
  const testId = params.testId;

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(60 * 60); // 60 minutes in seconds
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showWarning, setShowWarning] = useState(false);

  const currentQuestion = mockQuestions[currentQuestionIndex];
  const totalQuestions = mockQuestions.length;
  const answeredQuestions = Object.keys(answers).length;
  const progress = (answeredQuestions / totalQuestions) * 100;

  // Timer effect
  useEffect(() => {
    if (timeLeft > 0 && !isSubmitted) {
      const timer = setTimeout(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !isSubmitted) {
      handleSubmit();
    }
  }, [timeLeft, isSubmitted]);

  // Warning effect for last 5 minutes
  useEffect(() => {
    if (timeLeft <= 300 && timeLeft > 0 && !showWarning) {
      setShowWarning(true);
    }
  }, [timeLeft, showWarning]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswerSelect = useCallback((questionId, answerIndex) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answerIndex
    }));
  }, []);

  const handleQuestionNavigation = (direction) => {
    if (direction === 'next' && currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else if (direction === 'prev' && currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleQuestionJump = (index) => {
    setCurrentQuestionIndex(index);
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
    // Calculate score
    let correct = 0;
    mockQuestions.forEach(q => {
      if (answers[q.id] === q.correctAnswer) {
        correct++;
      }
    });

    // In a real app, you'd save results to database
    const results = {
      testId,
      score: correct,
      total: totalQuestions,
      answers,
      timeSpent: 60 * 60 - timeLeft
    };

    // Store results temporarily (in real app, use API)
    localStorage.setItem(`test-results-${testId}`, JSON.stringify(results));

    // Navigate to results
    router.push(`/tests/${testId}/results`);
  };

  const handleKeyPress = useCallback((event) => {
    if (event.key >= '1' && event.key <= '4') {
      const optionIndex = parseInt(event.key) - 1;
      if (optionIndex < currentQuestion.options.length) {
        handleAnswerSelect(currentQuestion.id, optionIndex);
      }
    } else if (event.key === 'ArrowLeft') {
      handleQuestionNavigation('prev');
    } else if (event.key === 'ArrowRight') {
      handleQuestionNavigation('next');
    }
  }, [currentQuestion, handleAnswerSelect]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [handleKeyPress]);

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 flex items-center justify-center">
        <div className="text-center animate-fade-in">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-200 border-t-blue-600 mx-auto mb-6"></div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Submitting your test...</h2>
          <p className="text-lg text-slate-600 dark:text-slate-300">Please wait while we process your results</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800">
      {/* Header with Timer and Progress */}
      <div className="glass-light dark:glass-dark backdrop-blur-md border-b border-white/20 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center space-x-4">
              <Link
                href="/tests"
                className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/10 transition-all duration-200 focus-visible"
                aria-label="Exit test and return to tests list"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
              </Link>
              <div className="animate-fade-in">
                <h1 className="text-xl font-bold text-slate-900 dark:text-white">Test in Progress</h1>
                <p className="text-sm text-slate-600 dark:text-slate-300">Question {currentQuestionIndex + 1} of {totalQuestions}</p>
              </div>
            </div>

            <div className="flex items-center space-x-6">
              {/* Progress Bar */}
              <div className="hidden sm:block animate-fade-in">
                <div className="flex items-center space-x-3">
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Progress:</span>
                  <div className="w-32 bg-white/20 dark:bg-slate-700/50 rounded-full h-3 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full transition-all duration-500 ease-out"
                      style={{ width: `${progress}%` }}
                      role="progressbar"
                      aria-valuenow={progress}
                      aria-valuemin="0"
                      aria-valuemax="100"
                    ></div>
                  </div>
                  <span className="text-sm font-semibold text-slate-900 dark:text-white">{answeredQuestions}/{totalQuestions}</span>
                </div>
              </div>

              {/* Timer */}
              <div className={`flex items-center space-x-3 p-3 rounded-xl ${timeLeft <= 300 ? 'bg-red-500/20 animate-pulse-custom border border-red-300/30' : 'bg-white/10'}`}>
                <svg className="w-6 h-6 text-slate-600 dark:text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12,6 12,12 16,14"></polyline>
                </svg>
                <span
                  className={`font-mono text-xl font-bold ${timeLeft <= 300 ? 'text-red-600 dark:text-red-400' : 'text-slate-900 dark:text-white'}`}
                  aria-live="polite"
                  aria-label={`Time remaining: ${formatTime(timeLeft)}`}
                >
                  {formatTime(timeLeft)}
                </span>
              </div>

              {/* Submit Button */}
              <button
                onClick={handleSubmit}
                className="px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold rounded-xl hover:from-green-600 hover:to-green-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl focus-visible"
                aria-label="Submit test"
              >
                Submit Test
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="glass-light dark:glass-dark rounded-2xl shadow-xl overflow-hidden animate-fade-in">
          {/* Question Content */}
          <div className="p-10">
            <div className="mb-10">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mr-4">
                  <span className="text-white font-bold text-lg">{currentQuestionIndex + 1}</span>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white leading-relaxed">
                    {currentQuestion.question}
                  </h2>
                </div>
              </div>

              <div className="space-y-4">
                {currentQuestion.options.map((option, index) => (
                  <label
                    key={index}
                    className={`group flex items-center p-6 rounded-2xl border-2 cursor-pointer transition-all duration-300 hover:scale-[1.02] focus-within:ring-4 focus-within:ring-blue-500/20 ${
                      answers[currentQuestion.id] === index
                        ? 'border-blue-500 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 shadow-lg'
                        : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 hover:shadow-md'
                    }`}
                  >
                    <input
                      type="radio"
                      name={`question-${currentQuestion.id}`}
                      value={index}
                      checked={answers[currentQuestion.id] === index}
                      onChange={() => handleAnswerSelect(currentQuestion.id, index)}
                      className="w-5 h-5 text-blue-600 border-slate-300 focus:ring-blue-500"
                      aria-label={`Option ${index + 1}: ${option}`}
                    />
                    <span className="ml-4 text-slate-700 dark:text-slate-300 font-medium flex-1">
                      <span className={`inline-flex items-center justify-center w-8 h-8 rounded-xl text-sm font-bold mr-4 transition-all duration-200 ${
                        answers[currentQuestion.id] === index
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400 group-hover:bg-slate-200 dark:group-hover:bg-slate-600'
                      }`}>
                        {String.fromCharCode(65 + index)}
                      </span>
                      {option}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between pt-8 border-t border-slate-200 dark:border-slate-700">
              <button
                onClick={() => handleQuestionNavigation('prev')}
                disabled={currentQuestionIndex === 0}
                className="px-6 py-3 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white disabled:text-slate-400 disabled:cursor-not-allowed focus-visible rounded-xl hover:bg-white/10 dark:hover:bg-slate-800/50 transition-all duration-200 font-medium"
                aria-label="Previous question"
              >
                ← Previous
              </button>

              <div className="flex space-x-2">
                {mockQuestions.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => handleQuestionJump(index)}
                    className={`w-10 h-10 rounded-xl text-sm font-semibold transition-all duration-200 focus-visible hover:scale-110 ${
                      index === currentQuestionIndex
                        ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                        : answers[mockQuestions[index].id] !== undefined
                        ? 'bg-green-500 text-white border-2 border-green-400 shadow-md'
                        : 'bg-white/50 dark:bg-slate-700 text-slate-600 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-600 border border-slate-200 dark:border-slate-600'
                    }`}
                    aria-label={`Go to question ${index + 1}${answers[mockQuestions[index].id] !== undefined ? ' (answered)' : ''}`}
                  >
                    {index + 1}
                  </button>
                ))}
              </div>

              <button
                onClick={() => handleQuestionNavigation('next')}
                disabled={currentQuestionIndex === totalQuestions - 1}
                className="px-6 py-3 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white disabled:text-slate-400 disabled:cursor-not-allowed focus-visible rounded-xl hover:bg-white/10 dark:hover:bg-slate-800/50 transition-all duration-200 font-medium"
                aria-label="Next question"
              >
                Next →
              </button>
            </div>
          </div>
        </div>

        {/* Keyboard Shortcuts Info */}
        <div className="mt-8 glass-light dark:glass-dark rounded-2xl p-6 animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <div className="flex items-center mb-4">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-400 to-blue-600 rounded-xl flex items-center justify-center mr-3">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Keyboard Shortcuts</h3>
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex items-center space-x-2">
              <kbd className="px-2 py-1 bg-slate-100 dark:bg-slate-700 rounded text-xs font-mono">1-4</kbd>
              <span className="text-slate-600 dark:text-slate-400">Select option</span>
            </div>
            <div className="flex items-center space-x-2">
              <kbd className="px-2 py-1 bg-slate-100 dark:bg-slate-700 rounded text-xs font-mono">← →</kbd>
              <span className="text-slate-600 dark:text-slate-400">Navigate questions</span>
            </div>
          </div>
        </div>
      </div>

      {/* Warning Modal for low time */}
      {showWarning && timeLeft > 0 && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" role="dialog" aria-modal="true">
          <div className="bg-white rounded-lg p-6 max-w-md mx-4">
            <div className="flex items-center mb-4">
              <svg className="w-6 h-6 text-red-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
              <h3 className="text-lg font-semibold text-gray-900">Time Running Out!</h3>
            </div>
            <p className="text-gray-600 mb-6">You have less than 5 minutes remaining. Please review your answers.</p>
            <button
              onClick={() => setShowWarning(false)}
              className="w-full px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 focus-visible"
            >
              Continue Test
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
