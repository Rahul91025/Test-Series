'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';

// Mock questions data - should match the test attempt page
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

export default function TestResults() {
  const params = useParams();
  const router = useRouter();
  const testId = params.testId;

  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In a real app, fetch results from API
    const loadResults = () => {
      const storedResults = localStorage.getItem(`test-results-${testId}`);
      if (storedResults) {
        setResults(JSON.parse(storedResults));
      } else {
        // If no results found, redirect to tests page
        router.push('/tests');
      }
      setLoading(false);
    };

    loadResults();
  }, [testId, router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-lg text-gray-600">Loading results...</p>
        </div>
      </div>
    );
  }

  if (!results) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Results Not Found</h1>
          <p className="text-gray-600 mb-6">Unable to load test results. Please try again.</p>
          <Link
            href="/tests"
            className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors duration-200 focus-visible"
          >
            Back to Tests
          </Link>
        </div>
      </div>
    );
  }

  const { score, total, answers, timeSpent } = results;
  const percentage = Math.round((score / total) * 100);
  const timeSpentFormatted = `${Math.floor(timeSpent / 60)}:${(timeSpent % 60).toString().padStart(2, '0')}`;

  const getPerformanceColor = (percentage) => {
    if (percentage >= 80) return 'text-green-600';
    if (percentage >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getPerformanceMessage = (percentage) => {
    if (percentage >= 80) return 'Excellent work! 🎉';
    if (percentage >= 60) return 'Good job! Keep practicing. 👍';
    return 'Keep studying and try again. 📚';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Test Results</h1>
              <p className="mt-2 text-gray-600">Here's how you performed on your test</p>
            </div>
            <Link
              href="/tests"
              className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors duration-200 focus-visible"
            >
              Take Another Test
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Score Overview */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 mb-8">
          <div className="text-center mb-8">
            <div className={`text-6xl font-bold ${getPerformanceColor(percentage)} mb-4`}>
              {percentage}%
            </div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">
              {getPerformanceMessage(percentage)}
            </h2>
            <p className="text-gray-600">
              You scored {score} out of {total} questions correctly
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-gray-900">{score}</div>
              <div className="text-sm text-gray-600">Correct Answers</div>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-gray-900">{total - score}</div>
              <div className="text-sm text-gray-600">Incorrect Answers</div>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-gray-900">{timeSpentFormatted}</div>
              <div className="text-sm text-gray-600">Time Spent</div>
            </div>
          </div>
        </div>

        {/* Detailed Review */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-xl font-semibold text-gray-900">Question Review</h3>
            <p className="text-gray-600 mt-1">Review your answers and learn from the explanations</p>
          </div>

          <div className="divide-y divide-gray-200">
            {mockQuestions.map((question, index) => {
              const userAnswer = answers[question.id];
              const isCorrect = userAnswer === question.correctAnswer;

              return (
                <div key={question.id} className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h4 className="text-lg font-medium text-gray-900 mb-3">
                        Question {index + 1}: {question.question}
                      </h4>

                      <div className="space-y-2 mb-4">
                        {question.options.map((option, optionIndex) => {
                          let optionClass = 'flex items-center p-3 rounded-lg border ';

                          if (optionIndex === question.correctAnswer) {
                            optionClass += 'border-green-200 bg-green-50 text-green-800';
                          } else if (optionIndex === userAnswer && !isCorrect) {
                            optionClass += 'border-red-200 bg-red-50 text-red-800';
                          } else {
                            optionClass += 'border-gray-200 text-gray-700';
                          }

                          return (
                            <div key={optionIndex} className={optionClass}>
                              <span className="inline-block w-6 h-6 bg-white rounded-full text-sm font-semibold mr-3 text-center leading-6 border">
                                {String.fromCharCode(65 + optionIndex)}
                              </span>
                              {option}
                              {optionIndex === question.correctAnswer && (
                                <svg className="w-5 h-5 ml-auto text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                              )}
                              {optionIndex === userAnswer && !isCorrect && (
                                <svg className="w-5 h-5 ml-auto text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                              )}
                            </div>
                          );
                        })}
                      </div>

                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <h5 className="font-medium text-blue-900 mb-2">Explanation:</h5>
                        <p className="text-blue-800">{question.explanation}</p>
                      </div>
                    </div>

                    <div className="ml-4 flex-shrink-0">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        isCorrect ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                      }`}>
                        {isCorrect ? (
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        ) : (
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href={`/tests/${testId}`}
            className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors duration-200 focus-visible text-center"
          >
            Retake Test
          </Link>
          <Link
            href="/tests"
            className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors duration-200 focus-visible text-center"
          >
            Try Another Test
          </Link>
          <Link
            href="/dashboard"
            className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors duration-200 focus-visible text-center"
          >
            View Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
