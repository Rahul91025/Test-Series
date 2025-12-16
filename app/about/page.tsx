import Link from 'next/link';

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      {/* Premium Header */}
      <header className="relative bg-gradient-to-br from-purple-600 via-purple-700 to-purple-900 border-b-4 border-black overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMC41IiBvcGFjaXR5PSIwLjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30"></div>
        <div className="max-w-[1600px] mx-auto py-16 px-10 relative">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            <div className="lg:col-span-2">
              <div className="inline-block bg-white/20 backdrop-blur-sm text-white px-4 py-2 text-xs font-bold tracking-widest border border-white/30 mb-4">
                ABOUT US
              </div>
              <h1 className="text-6xl font-black text-white tracking-tighter mb-4 leading-tight">
                EMPOWERING<br />STUDENTS
              </h1>
              <p className="text-xl text-purple-100 font-medium mb-6">
                Learn about our mission to revolutionize exam preparation through innovative technology and comprehensive learning tools.
              </p>
              <div className="flex items-center gap-4">
                <button className="bg-white text-purple-900 px-8 py-4 text-sm font-bold tracking-wider border-2 border-black hover:bg-purple-50 transition-all">
                  START LEARNING
                </button>
                <button className="bg-transparent text-white px-8 py-4 text-sm font-bold tracking-wider border-2 border-white hover:bg-white/10 transition-all">
                  OUR STORY
                </button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 backdrop-blur-md border-2 border-white/30 p-6">
                <div className="text-white/70 text-xs font-bold tracking-widest mb-2">STUDENTS SERVED</div>
                <div className="text-5xl font-black text-white mb-1">10K+</div>
                <div className="text-white/70 text-sm font-bold">AND GROWING</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md border-2 border-white/30 p-6">
                <div className="text-white/70 text-xs font-bold tracking-widest mb-2">SUCCESS RATE</div>
                <div className="text-5xl font-black text-white mb-1">95%</div>
                <div className="text-white/70 text-sm font-bold">PASS RATE</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-[1600px] mx-auto py-12 px-10">
        {/* Mission Section */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-black text-black tracking-tight mb-4">
            OUR MISSION
          </h2>
          <p className="text-xl text-purple-700 font-medium max-w-3xl mx-auto">
            We are dedicated to providing high-quality test series to help students and professionals prepare for their exams.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-12">
          <div className="bg-gradient-to-br from-purple-50 to-purple-100/50 border-4 border-black p-8 group hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all">
            <div className="bg-purple-600 p-5 border-3 border-black inline-block mb-6">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-3xl font-black text-purple-700 tracking-widest mb-4">INNOVATION FIRST</h3>
            <p className="text-purple-700 text-lg leading-relaxed font-medium">
              Our platform combines cutting-edge technology with proven educational methodologies to create the most effective learning experience possible.
            </p>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-purple-100/50 border-4 border-black p-8 group hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all">
            <div className="bg-purple-600 p-5 border-3 border-black inline-block mb-6">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-3xl font-black text-purple-700 tracking-widest mb-4">QUALITY ASSURANCE</h3>
            <p className="text-purple-700 text-lg leading-relaxed font-medium">
              Every question is carefully crafted by subject matter experts and rigorously tested to ensure accuracy and relevance.
            </p>
          </div>
        </div>

        {/* Features Section */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-black text-black tracking-tight mb-4">
            WHAT SETS US APART
          </h2>
          <p className="text-xl text-purple-700 font-medium max-w-3xl mx-auto">
            Discover the features that make our platform the preferred choice for exam preparation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div className="bg-gradient-to-br from-purple-50 to-purple-100/50 border-4 border-black p-8 group hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all">
            <div className="bg-purple-600 p-5 border-3 border-black inline-block mb-6">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <h3 className="text-2xl font-black text-purple-700 tracking-widest mb-4">WIDE RANGE OF TESTS</h3>
            <p className="text-purple-700 text-lg leading-relaxed font-medium">
              Comprehensive coverage across multiple subjects and difficulty levels.
            </p>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-purple-100/50 border-4 border-black p-8 group hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all">
            <div className="bg-purple-600 p-5 border-3 border-black inline-block mb-6">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <h3 className="text-2xl font-black text-purple-700 tracking-widest mb-4">REAL-TIME ANALYTICS</h3>
            <p className="text-purple-700 text-lg leading-relaxed font-medium">
              Track your progress with detailed performance analytics and insights.
            </p>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-purple-100/50 border-4 border-black p-8 group hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all">
            <div className="bg-purple-600 p-5 border-3 border-black inline-block mb-6">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4" />
              </svg>
            </div>
            <h3 className="text-2xl font-black text-purple-700 tracking-widest mb-4">CUSTOMIZABLE SETTINGS</h3>
            <p className="text-purple-700 text-lg leading-relaxed font-medium">
              Tailor your learning experience with flexible test configurations.
            </p>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-purple-100/50 border-4 border-black p-8 group hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all">
            <div className="bg-purple-600 p-5 border-3 border-black inline-block mb-6">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <h3 className="text-2xl font-black text-purple-700 tracking-widest mb-4">EXPERT-CURATED CONTENT</h3>
            <p className="text-purple-700 text-lg leading-relaxed font-medium">
              Questions crafted by subject matter experts for optimal learning.
            </p>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-br from-purple-600 via-purple-700 to-purple-900 border-4 border-black p-12">
          <div className="text-center">
            <h2 className="text-5xl font-black text-white mb-6 tracking-tight">
              READY TO START YOUR<br />LEARNING JOURNEY?
            </h2>
            <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto font-medium">
              Join thousands of students who trust our platform for their exam preparation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/sign-up"
                className="px-8 py-4 bg-white text-purple-900 font-bold tracking-wider border-2 border-black hover:bg-purple-50 transition-all"
              >
                GET STARTED TODAY
              </Link>
              <Link
                href="/tests"
                className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold tracking-wider hover:bg-white hover:text-purple-900 transition-all"
              >
                EXPLORE TESTS
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
