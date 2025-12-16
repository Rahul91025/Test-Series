'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, Area, AreaChart } from 'recharts';
import { TrendingUp, Target, Clock, BookOpen, Award, Calendar, ChevronRight, Zap, Brain, Trophy, ArrowUp } from 'lucide-react';

// Mock data for charts
const scoreProgressionData = [
  { date: 'Jan 1', score: 75, target: 80 },
  { date: 'Jan 8', score: 80, target: 80 },
  { date: 'Jan 15', score: 85, target: 80 },
  { date: 'Jan 22', score: 82, target: 80 },
  { date: 'Jan 29', score: 88, target: 80 },
  { date: 'Feb 5', score: 90, target: 80 },
];

const individualTestScores = [
  { test: 'Test 1', score: 78, avg: 75 },
  { test: 'Test 2', score: 85, avg: 75 },
  { test: 'Test 3', score: 92, avg: 75 },
  { test: 'Test 4', score: 88, avg: 75 },
  { test: 'Test 5', score: 90, avg: 75 },
];

const subjectPerformanceData = [
  { name: 'Mathematics', value: 85, color: '#7c3aed' },
  { name: 'Physics', value: 78, color: '#9333ea' },
  { name: 'Chemistry', value: 92, color: '#a855f7' },
  { name: 'Biology', value: 88, color: '#c084fc' },
];

const weeklyActivity = [
  { day: 'Mon', hours: 3.5 },
  { day: 'Tue', hours: 4.2 },
  { day: 'Wed', hours: 2.8 },
  { day: 'Thu', hours: 5.1 },
  { day: 'Fri', hours: 3.9 },
  { day: 'Sat', hours: 6.2 },
  { day: 'Sun', hours: 4.5 },
];

const recentTests = [
  { id: 1, name: 'Mathematics Test 1', score: 85, date: '2024-01-15', status: 'completed', rank: 12 },
  { id: 2, name: 'Physics Test 2', score: 78, date: '2024-01-20', status: 'completed', rank: 24 },
  { id: 3, name: 'Chemistry Test 3', score: 92, date: '2024-01-25', status: 'completed', rank: 5 },
  { id: 4, name: 'Biology Test 4', score: null, date: '2024-01-30', status: 'upcoming', rank: null },
];

const achievements = [
  { id: 1, title: 'Perfect Score', description: 'Scored 100% on a test', icon: Trophy, unlocked: true },
  { id: 2, title: 'Week Warrior', description: '7 day study streak', icon: Zap, unlocked: true },
  { id: 3, title: 'Top 10', description: 'Rank in top 10', icon: Award, unlocked: true },
  { id: 4, title: 'Knowledge Master', description: 'Complete 50 tests', icon: Brain, unlocked: false },
];

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-white">
      {/* Premium Header */}
      <header className="relative bg-gradient-to-br from-purple-600 via-purple-700 to-purple-900 border-b-4 border-black overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMC41IiBvcGFjaXR5PSIwLjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30"></div>
        <div className="max-w-[1600px] mx-auto py-16 px-10 relative">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            <div className="lg:col-span-2">
              <div className="inline-block bg-white/20 backdrop-blur-sm text-white px-4 py-2 text-xs font-bold tracking-widest border border-white/30 mb-4">
                STUDENT DASHBOARD
              </div>
              <h1 className="text-6xl font-black text-white tracking-tighter mb-4 leading-tight">
                PERFORMANCE<br />ANALYTICS
              </h1>
              <p className="text-xl text-purple-100 font-medium mb-6">
                Track your progress, analyze your performance, and achieve excellence
              </p>
              <div className="flex items-center gap-4">
                <button className="bg-white text-purple-900 px-8 py-4 text-sm font-bold tracking-wider border-2 border-black hover:bg-purple-50 transition-all group">
                  START NEW TEST
                  <ChevronRight className="inline-block ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="bg-transparent text-white px-8 py-4 text-sm font-bold tracking-wider border-2 border-white hover:bg-white/10 transition-all">
                  VIEW REPORTS
                </button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 backdrop-blur-md border-2 border-white/30 p-6">
                <div className="text-white/70 text-xs font-bold tracking-widest mb-2">CURRENT STREAK</div>
                <div className="text-5xl font-black text-white mb-1">7</div>
                <div className="text-white/70 text-sm font-bold">DAYS ACTIVE</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md border-2 border-white/30 p-6">
                <div className="text-white/70 text-xs font-bold tracking-widest mb-2">GLOBAL RANK</div>
                <div className="text-5xl font-black text-white mb-1">#12</div>
                <div className="text-white/70 text-sm font-bold flex items-center">
                  <ArrowUp className="w-4 h-4 mr-1" />
                  UP 3 SPOTS
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-[1600px] mx-auto py-12 px-10">
        {/* Key Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {/* Tests Completed */}
          <div className="relative bg-gradient-to-br from-purple-50 to-purple-100/50 border-4 border-black p-8 group hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all">
            <div className="absolute top-4 right-4 bg-purple-600 text-white px-3 py-1 text-xs font-bold border-2 border-black">
              +15%
            </div>
            <div className="bg-purple-600 p-5 border-3 border-black inline-block mb-6">
              <BookOpen className="w-10 h-10 text-white" strokeWidth={2.5} />
            </div>
            <div className="text-sm font-black text-purple-700 tracking-widest mb-2">TESTS COMPLETED</div>
            <div className="text-6xl font-black text-black mb-4">5</div>
            <div className="space-y-3">
              <div className="flex justify-between text-xs font-bold text-purple-700">
                <span>COMPLETION RATE</span>
                <span className="text-black">83%</span>
              </div>
              <div className="h-4 bg-white border-2 border-black">
                <div className="h-full bg-gradient-to-r from-purple-500 to-purple-700 border-r-2 border-black" style={{ width: '83%' }}></div>
              </div>
            </div>
          </div>

          {/* Average Score */}
          <div className="relative bg-gradient-to-br from-purple-50 to-purple-100/50 border-4 border-black p-8 group hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all">
            <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 text-xs font-bold border-2 border-black">
              EXCELLENT
            </div>
            <div className="bg-purple-600 p-5 border-3 border-black inline-block mb-6">
              <TrendingUp className="w-10 h-10 text-white" strokeWidth={2.5} />
            </div>
            <div className="text-sm font-black text-purple-700 tracking-widest mb-2">AVERAGE SCORE</div>
            <div className="text-6xl font-black text-black mb-4">
              85<span className="text-4xl">%</span>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between text-xs font-bold text-purple-700">
                <span>VS LAST MONTH</span>
                <span className="text-green-600">+5%</span>
              </div>
              <div className="h-4 bg-white border-2 border-black">
                <div className="h-full bg-gradient-to-r from-purple-500 to-purple-700 border-r-2 border-black" style={{ width: '85%' }}></div>
              </div>
            </div>
          </div>

          {/* Time Spent */}
          <div className="relative bg-gradient-to-br from-purple-50 to-purple-100/50 border-4 border-black p-8 group hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all">
            <div className="absolute top-4 right-4 bg-purple-600 text-white px-3 py-1 text-xs font-bold border-2 border-black">
              ON TRACK
            </div>
            <div className="bg-purple-600 p-5 border-3 border-black inline-block mb-6">
              <Clock className="w-10 h-10 text-white" strokeWidth={2.5} />
            </div>
            <div className="text-sm font-black text-purple-700 tracking-widest mb-2">TIME INVESTED</div>
            <div className="text-6xl font-black text-black mb-4">
              120<span className="text-3xl">h</span>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between text-xs font-bold text-purple-700">
                <span>WEEKLY AVERAGE</span>
                <span className="text-black">24.5h</span>
              </div>
              <div className="h-4 bg-white border-2 border-black">
                <div className="h-full bg-gradient-to-r from-purple-500 to-purple-700 border-r-2 border-black" style={{ width: '65%' }}></div>
              </div>
            </div>
          </div>

          {/* Upcoming Tests */}
          <div className="relative bg-gradient-to-br from-purple-50 to-purple-100/50 border-4 border-black p-8 group hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all">
            <div className="absolute top-4 right-4 bg-orange-500 text-white px-3 py-1 text-xs font-bold border-2 border-black">
              URGENT
            </div>
            <div className="bg-purple-600 p-5 border-3 border-black inline-block mb-6">
              <Calendar className="w-10 h-10 text-white" strokeWidth={2.5} />
            </div>
            <div className="text-sm font-black text-purple-700 tracking-widest mb-2">UPCOMING TESTS</div>
            <div className="text-6xl font-black text-black mb-4">3</div>
            <div className="space-y-3">
              <div className="flex justify-between text-xs font-bold text-purple-700">
                <span>NEXT TEST IN</span>
                <span className="text-orange-600">2 DAYS</span>
              </div>
              <div className="h-4 bg-white border-2 border-black">
                <div className="h-full bg-gradient-to-r from-orange-500 to-red-600 border-r-2 border-black" style={{ width: '30%' }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Score Progression - Spans 2 columns */}
          <div className="lg:col-span-2 bg-white border-4 border-black p-8 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all">
            <div className="flex items-center justify-between mb-8 pb-6 border-b-2 border-black">
              <div>
                <h3 className="text-3xl font-black text-black tracking-tight mb-2">SCORE PROGRESSION</h3>
                <p className="text-sm font-bold text-purple-700">Your performance trajectory over time</p>
              </div>
              <button className="bg-purple-100 text-purple-900 px-6 py-3 text-xs font-bold tracking-widest border-2 border-black hover:bg-purple-200 transition-all hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                EXPORT DATA
              </button>
            </div>
            <ResponsiveContainer width="100%" height={340}>
              <AreaChart data={scoreProgressionData}>
                <defs>
                  <linearGradient id="scoreGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#9333ea" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#9333ea" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="0" stroke="#e5e7eb" strokeWidth={2} />
                <XAxis 
                  dataKey="date" 
                  stroke="#000" 
                  strokeWidth={2}
                  style={{ fontSize: '12px', fontWeight: 'bold' }} 
                />
                <YAxis 
                  stroke="#000" 
                  strokeWidth={2}
                  style={{ fontSize: '12px', fontWeight: 'bold' }} 
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    border: '3px solid #000',
                    borderRadius: '0',
                    padding: '12px',
                    fontWeight: 'bold'
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="score"
                  stroke="#7c3aed"
                  strokeWidth={4}
                  fill="url(#scoreGradient)"
                />
                <Line
                  type="monotone"
                  dataKey="target"
                  stroke="#ef4444"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Weekly Activity */}
          <div className="bg-white border-4 border-black p-8 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all">
            <div className="mb-8 pb-6 border-b-2 border-black">
              <h3 className="text-2xl font-black text-black tracking-tight mb-2">WEEKLY ACTIVITY</h3>
              <p className="text-sm font-bold text-purple-700">Study hours per day</p>
            </div>
            <ResponsiveContainer width="100%" height={340}>
              <BarChart data={weeklyActivity}>
                <CartesianGrid strokeDasharray="0" stroke="#e5e7eb" strokeWidth={2} />
                <XAxis 
                  dataKey="day" 
                  stroke="#000" 
                  strokeWidth={2}
                  style={{ fontSize: '11px', fontWeight: 'bold' }} 
                />
                <YAxis 
                  stroke="#000" 
                  strokeWidth={2}
                  style={{ fontSize: '11px', fontWeight: 'bold' }} 
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    border: '3px solid #000',
                    borderRadius: '0',
                    padding: '12px',
                    fontWeight: 'bold'
                  }}
                />
                <Bar 
                  dataKey="hours" 
                  fill="#9333ea" 
                  radius={[0, 0, 0, 0]}
                  stroke="#000"
                  strokeWidth={2}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Charts Row 2 & Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Subject Performance */}
          <div className="bg-white border-4 border-black p-8 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all">
            <div className="mb-8 pb-6 border-b-2 border-black">
              <h3 className="text-2xl font-black text-black tracking-tight mb-2">SUBJECT SCORES</h3>
              <p className="text-sm font-bold text-purple-700">Performance breakdown</p>
            </div>
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie
                  data={subjectPerformanceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={0}
                  dataKey="value"
                  stroke="#000"
                  strokeWidth={3}
                >
                  {subjectPerformanceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    border: '3px solid #000',
                    borderRadius: '0',
                    padding: '12px',
                    fontWeight: 'bold'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-3 mt-6">
              {subjectPerformanceData.map((entry, index) => (
                <div key={index} className="border-2 border-black p-4 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-4 h-4 border-2 border-black" style={{ backgroundColor: entry.color }}></div>
                    <div className="text-xs font-black text-purple-700">{entry.name}</div>
                  </div>
                  <div className="text-3xl font-black text-black">{entry.value}%</div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Tests */}
          <div className="lg:col-span-2 bg-white border-4 border-black p-8 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all">
            <div className="flex items-center justify-between mb-8 pb-6 border-b-2 border-black">
              <div>
                <h3 className="text-2xl font-black text-black tracking-tight mb-2">RECENT TESTS</h3>
                <p className="text-sm font-bold text-purple-700">Your latest test results and rankings</p>
              </div>
              <button className="bg-purple-600 text-white px-6 py-3 text-xs font-bold tracking-widest border-2 border-black hover:bg-purple-700 transition-all hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                VIEW ALL TESTS
              </button>
            </div>
            <div className="space-y-4">
              {recentTests.map((test) => (
                <div 
                  key={test.id} 
                  className="flex items-center justify-between p-6 border-3 border-black hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all bg-gradient-to-r from-purple-50 to-white"
                >
                  <div className="flex items-center gap-5">
                    <div className={`w-16 h-16 border-3 border-black flex items-center justify-center ${
                      test.status === 'completed' 
                        ? 'bg-purple-600' 
                        : 'bg-white'
                    }`}>
                      {test.status === 'completed' ? (
                        <Award className="w-8 h-8 text-white" strokeWidth={2.5} />
                      ) : (
                        <Target className="w-8 h-8 text-purple-600" strokeWidth={2.5} />
                      )}
                    </div>
                    <div>
                      <h4 className="font-black text-black text-xl mb-1">{test.name}</h4>
                      <p className="text-sm font-bold text-purple-700">{test.date}</p>
                      {test.rank && (
                        <div className="inline-block bg-purple-600 text-white px-3 py-1 text-xs font-bold border-2 border-black mt-2">
                          RANK #{test.rank}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    {test.score ? (
                      <div>
                        <div className={`text-5xl font-black mb-1 ${
                          test.score >= 90 ? 'text-green-600' :
                          test.score >= 80 ? 'text-purple-700' : 
                          test.score >= 60 ? 'text-orange-600' : 'text-red-600'
                        }`}>
                          {test.score}
                        </div>
                        <div className="text-xs font-black text-purple-700 tracking-widest">SCORE</div>
                      </div>
                    ) : (
                      <div className="bg-orange-100 text-orange-900 px-6 py-4 text-sm font-black tracking-widest border-2 border-black">
                        SCHEDULED
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Achievements Section */}
        <div className="bg-gradient-to-br from-purple-600 via-purple-700 to-purple-900 border-4 border-black p-10 mb-8 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-3xl font-black text-white tracking-tight mb-2">YOUR ACHIEVEMENTS</h3>
              <p className="text-lg font-bold text-purple-100">Unlock badges and earn rewards</p>
            </div>
            <div className="bg-white text-purple-900 px-6 py-3 text-sm font-black border-2 border-black">
              3 / 4 UNLOCKED
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {achievements.map((achievement) => {
              const Icon = achievement.icon;
              return (
                <div 
                  key={achievement.id} 
                  className={`p-6 border-3 border-black ${
                    achievement.unlocked 
                      ? 'bg-white hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]' 
                      : 'bg-white/20 opacity-50'
                  } transition-all`}
                >
                  <div className={`w-16 h-16 border-3 border-black flex items-center justify-center mb-4 ${
                    achievement.unlocked ? 'bg-purple-600' : 'bg-gray-400'
                  }`}>
                    <Icon className="w-8 h-8 text-white" strokeWidth={2.5} />
                  </div>
                  <h4 className={`font-black text-lg mb-2 ${achievement.unlocked ? 'text-black' : 'text-white'}`}>
                    {achievement.title}
                  </h4>
                  <p className={`text-sm font-bold ${achievement.unlocked ? 'text-purple-700' : 'text-white/70'}`}>
                    {achievement.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-black border-4 border-black p-12 hover:shadow-[8px_8px_0px_0px_rgba(147,51,234,1)] transition-all">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="text-5xl font-black text-white mb-4 tracking-tight">CONTINUE YOUR JOURNEY</h3>
              <p className="text-xl font-bold text-purple-300 mb-2">Every test brings you closer to excellence</p>
              <p className="text-purple-400 font-medium">Start your next challenge and climb the leaderboard</p>
            </div>
            <div className="flex flex-col gap-4">
              <button className="bg-purple-600 text-white px-12 py-5 text-base font-black tracking-widest border-3 border-white hover:bg-purple-500 transition-all hover:shadow-[6px_6px_0px_0px_rgba(255,255,255,1)] whitespace-nowrap">
                BEGIN TEST NOW
              </button>
              <button className="bg-white text-black px-12 py-5 text-base font-black tracking-widest border-3 border-white hover:bg-purple-50 transition-all hover:shadow-[6px_6px_0px_0px_rgba(147,51,234,1)] whitespace-nowrap">
                VIEW SCHEDULE
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}