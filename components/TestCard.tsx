import React from 'react';
import Link from 'next/link';

interface TestCardProps {
  id: number;
  title: string;
  description: string;
  duration: number;
  questions: number;
  difficulty: string;
  category: string;
}

const TestCard: React.FC<TestCardProps> = ({
  id,
  title,
  description,
  duration,
  questions,
  difficulty,
  category,
}) => {
  const getDifficultyColor = (diff: string) => {
    switch (diff) {
      case 'Easy': return 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900 dark:text-green-200 dark:border-green-700';
      case 'Medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900 dark:text-yellow-200 dark:border-yellow-700';
      case 'Hard': return 'bg-red-100 text-red-800 border-red-200 dark:bg-red-900 dark:text-red-200 dark:border-red-700';
      default: return 'bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-800 dark:text-gray-200 dark:border-gray-600';
    }
  };

  const getCategoryGradient = (cat: string) => {
    switch (cat) {
      case 'Mathematics': return 'from-blue-500 to-purple-600';
      case 'Physics': return 'from-red-500 to-pink-600';
      case 'Chemistry': return 'from-green-500 to-teal-600';
      case 'Biology': return 'from-emerald-500 to-cyan-600';
      case 'Computer Science': return 'from-indigo-500 to-blue-600';
      case 'Literature': return 'from-orange-500 to-red-600';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  return (
    <Link href={`/tests/${id}`} className="group block focus-visible">
      <div className="bg-white dark:bg-card rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-200 dark:border-border overflow-hidden animate-fade-in hover:scale-[1.02] transform">
        {/* Category indicator bar */}
        <div className={`h-1 bg-gradient-to-r ${getCategoryGradient(category)}`}></div>

        <div className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${getCategoryGradient(category)} flex items-center justify-center shadow-sm`}>
                <span className="text-white text-sm font-bold">
                  {category.charAt(0)}
                </span>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-card-foreground group-hover:text-primary transition-colors duration-200 line-clamp-2">
                  {title}
                </h3>
                <p className="text-sm text-muted-foreground">{category}</p>
              </div>
            </div>
            <div className="flex-shrink-0">
              <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${getDifficultyColor(difficulty)}`}>
                {difficulty}
              </span>
            </div>
          </div>

          <p className="text-sm text-muted-foreground mb-4 line-clamp-3 leading-relaxed">
            {description}
          </p>

          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-4">
              <div className="flex items-center text-muted-foreground">
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {duration} min
              </div>
              <div className="flex items-center text-muted-foreground">
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                {questions} Qs
              </div>
            </div>
          </div>

          {/* Hover indicator */}
          <div className="mt-4 flex items-center text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <span className="text-sm font-medium">Start Test</span>
            <svg className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default TestCard;
