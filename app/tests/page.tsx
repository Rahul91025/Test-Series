import TestCard from '../../components/TestCard';

export default function Tests() {
  const tests = [
    {
      id: 1,
      title: 'Mathematics Fundamentals',
      description: 'Test your knowledge in basic mathematics including algebra, geometry, and calculus.',
      duration: 60,
      questions: 50,
      difficulty: 'Medium',
      category: 'Mathematics'
    },
    {
      id: 2,
      title: 'Physics Concepts',
      description: 'Comprehensive test covering mechanics, thermodynamics, and electromagnetism.',
      duration: 75,
      questions: 60,
      difficulty: 'Hard',
      category: 'Physics'
    },
    {
      id: 3,
      title: 'Chemistry Basics',
      description: 'Essential chemistry concepts including organic and inorganic chemistry.',
      duration: 45,
      questions: 40,
      difficulty: 'Easy',
      category: 'Chemistry'
    },
    {
      id: 4,
      title: 'Biology Essentials',
      description: 'Key topics in biology including cell structure, genetics, and ecology.',
      duration: 55,
      questions: 45,
      difficulty: 'Medium',
      category: 'Biology'
    },
    {
      id: 5,
      title: 'Computer Science Fundamentals',
      description: 'Programming concepts, algorithms, and data structures.',
      duration: 80,
      questions: 70,
      difficulty: 'Hard',
      category: 'Computer Science'
    },
    {
      id: 6,
      title: 'English Literature',
      description: 'Classic literature analysis and comprehension questions.',
      duration: 50,
      questions: 35,
      difficulty: 'Medium',
      category: 'Literature'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Premium Header */}
      <header className="relative bg-gradient-to-br from-purple-600 via-purple-700 to-purple-900 border-b-4 border-black overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMC41IiBvcGFjaXR5PSIwLjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30"></div>
        <div className="max-w-[1600px] mx-auto py-16 px-10 relative">
          <div className="text-center">
            <div className="inline-block bg-white/20 backdrop-blur-sm text-white px-4 py-2 text-xs font-bold tracking-widest border border-white/30 mb-4">
              AVAILABLE TESTS
            </div>
            <h1 className="text-6xl font-black text-white tracking-tighter mb-4 leading-tight">
              CHOOSE YOUR<br />TEST SERIES
            </h1>
            <p className="text-xl text-purple-100 font-medium mb-6">
              Select from our comprehensive test series to prepare for your exams.
            </p>
          </div>
        </div>
      </header>

      <main className="max-w-[1600px] mx-auto py-12 px-10">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {tests.map((test) => (
            <TestCard
              key={test.id}
              id={test.id}
              title={test.title}
              description={test.description}
              duration={test.duration}
              questions={test.questions}
              difficulty={test.difficulty}
              category={test.category}
            />
          ))}
        </div>
      </main>
    </div>
  );
}
