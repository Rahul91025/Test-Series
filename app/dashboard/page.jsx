'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, Target, Clock, BookOpen, Award, Calendar } from 'lucide-react';

// Mock data for charts
const scoreProgressionData = [
  { date: 'Jan 1', score: 75 },
  { date: 'Jan 8', score: 80 },
  { date: 'Jan 15', score: 85 },
  { date: 'Jan 22', score: 82 },
  { date: 'Jan 29', score: 88 },
  { date: 'Feb 5', score: 90 },
];

const individualTestScores = [
  { test: 'Test 1', score: 78 },
  { test: 'Test 2', score: 85 },
  { test: 'Test 3', score: 92 },
  { test: 'Test 4', score: 88 },
  { test: 'Test 5', score: 90 },
];

const subjectPerformanceData = [
  { name: 'Mathematics', value: 85, color: '#9333ea' },
  { name: 'Physics', value: 78, color: '#a855f7' },
  { name: 'Chemistry', value: 92, color: '#c084fc' },
  { name: 'Biology', value: 88, color: '#d8b4fe' },
];

const recentTests = [
  { id: 1, name: 'Mathematics Test 1', score: 85, date: '2024-01-15', status: 'completed' },
  { id: 2, name: 'Physics Test 2', score: 78, date: '2024-01-20', status: 'completed' },
  { id: 3, name: 'Chemistry Test 3', score: 92, date: '2024-01-25', status: 'completed' },
  { id: 4, name: 'Biology Test 4', score: null, date: '2024-01-30', status: 'upcoming' },
];

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-white">
      {/* Premium Header */}
      <header className="relative bg-gradient-to-br from-purple-600 via-purple-700 to-purple-900 border-b-4 border-black overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMC41IiBvcGFjaXR5PSIwLjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30"></div>
        <div className="max-w-[1600px] mx-auto py-16 px-10 relative">
          <div className="text-center">
            <div className="inline-block bg-white/20 backdrop-blur-sm text-white px-4 py-2 text-xs font-bold tracking-widest border border-white/30 mb-4">
              DASHBOARD
            </div>
            <h1 className="text-6xl font-black text-white tracking-tighter mb-4 leading-tight">
              PERFORMANCE<br />ANALYTICS
            </h1>
            <p className="text-xl text-purple-100 font-medium mb-6">
              Track your progress and insights to excel in your exams.
            </p>
          </div>
        </div>
      </header>

      <main className="max-w-[1600px] mx-auto py-12 px-10">
        {/* Stats Grid */}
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
              +5%
            </div>
            <div className="bg-purple-600 p-5 border-3 border-black inline-block mb-6">
              <TrendingUp className="w-10 h-10 text-white" strokeWidth={2.5} />
            </div>
            <div className="text-sm font-black text-purple-700 tracking-widest mb-2">AVERAGE SCORE</div>
            <div className="text-6xl font-black text-black mb-4">85<span className="text-4xl">%</span></div>
            <div className="space-y-3">
              <div className="flex justify-between text-xs font-bold text-purple-700">
                <span>PERFORMANCE</span>
                <span className="text-black">EXCELLENT</span>
              </div>
              <div className="h-4 bg-white border-2 border-black">
                <div className="h-full bg-gradient-to-r from-purple-500 to-purple-700 border-r-2 border-black" style={{ width: '85%' }}></div>
              </div>
            </div>
          </div>

          {/* Time Spent */}
          <div className="relative bg-gradient-to-br from-purple-50 to-purple-100/50 border-4 border-black p-8 group hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all">
            <div className="absolute top-4 right-4 bg-purple-600 text-white px-3 py-1 text-xs font-bold border-2 border-black">
              +12h
            </div>
            <div className="bg-purple-600 p-5 border-3 border-black inline-block mb-6">
              <Clock className="w-10 h-10 text-white" strokeWidth={2.5} />
            </div>
            <div className="text-sm font-black text-purple-700 tracking-widest mb-2">TIME SPENT</div>
            <div className="text-6xl font-black text-black mb-4">120<span className="text-4xl">h</span></div>
            <div className="space-y-3">
              <div className="flex justify-between text-xs font-bold text-purple-700">
                <span>TARGET ACHIEVED</span>
                <span className="text-black">65%</span>
              </div>
              <div className="h-4 bg-white border-2 border-black">
                <div className="h-full bg-gradient-to-r from-purple-500 to-purple-700 border-r-2 border-black" style={{ width: '65%' }}></div>
              </div>
            </div>
          </div>

          {/* Upcoming Tests */}
          <div className="relative bg-gradient-to-br from-purple-50 to-purple-100/50 border-4 border-black p-8 group hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all">
            <div className="absolute top-4 right-4 bg-purple-600 text-white px-3 py-1 text-xs font-bold border-2 border-black">
              +2
            </div>
            <div className="bg-purple-600 p-5 border-3 border-black inline-block mb-6">
              <Calendar className="w-10 h-10 text-white" strokeWidth={2.5} />
            </div>
            <div className="text-sm font-black text-purple-700 tracking-widest mb-2">UPCOMING TESTS</div>
            <div className="text-6xl font-black text-black mb-4">3</div>
            <div className="space-y-3">
              <div className="flex justify-between text-xs font-bold text-purple-700">
                <span>SCHEDULED</span>
                <span className="text-black">30%</span>
              </div>
              <div className="h-4 bg-white border-2 border-black">
                <div className="h-full bg-gradient-to-r from-purple-500 to-purple-700 border-r-2 border-black" style={{ width: '30%' }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Score Progression Chart */}
          <div className="bg-white border-4 border-black p-8 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-black text-black tracking-tight">SCORE PROGRESSION</h3>
              <button className="bg-purple-600 text-white px-6 py-2 text-xs font-bold tracking-wider border-2 border-black hover:bg-purple-700 transition-colors">
                VIEW DETAILS
              </button>
            </div>
            <ResponsiveContainer width="100%" height={320}>
              <LineChart data={scoreProgressionData}>
                <CartesianGrid strokeDasharray="0" stroke="#e9d5ff" strokeWidth={1} />
                <XAxis dataKey="date" stroke="#7e22ce" style={{ fontSize: '12px', fontWeight: 'bold' }} />
                <YAxis stroke="#7e22ce" style={{ fontSize: '12px', fontWeight: 'bold' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    border: '2px solid #7e22ce',
                    borderRadius: '0',
                    padding: '12px'
                  }}
                  labelStyle={{ color: '#7e22ce', fontWeight: 'bold' }}
                />
                <Line
                  type="monotone"
                  dataKey="score"
                  stroke="#7e22ce"
                  strokeWidth={4}
                  dot={{ fill: '#9333ea', strokeWidth: 3, r: 6, stroke: '#ffffff' }}
                  activeDot={{ r: 8, stroke: '#7e22ce', strokeWidth: 3, fill: '#ffffff' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Individual Test Scores */}
          <div className="bg-white border-4 border-black p-8 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-black text-black tracking-tight">TEST PERFORMANCE</h3>
              <button className="bg-purple-600 text-white px-6 py-2 text-xs font-bold tracking-wider border-2 border-black hover:bg-purple-700 transition-colors">
                VIEW ALL
              </button>
            </div>
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={individualTestScores}>
                <CartesianGrid strokeDasharray="0" stroke="#e9d5ff" strokeWidth={1} />
                <XAxis dataKey="test" stroke="#7e22ce" style={{ fontSize: '12px', fontWeight: 'bold' }} />
                <YAxis stroke="#7e22ce" style={{ fontSize: '12px', fontWeight: 'bold' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    border: '2px solid #7e22ce',
                    borderRadius: '0',
                    padding: '12px'
                  }}
                  labelStyle={{ color: '#7e22ce', fontWeight: 'bold' }}
                />
                <Bar dataKey="score" fill="#9333ea" radius={[0, 0, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Subject Performance */}
          <div className="bg-white border-4 border-black p-8 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all">
            <h3 className="text-2xl font-black text-black tracking-tight mb-8">SUBJECT BREAKDOWN</h3>
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={subjectPerformanceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={110}
                  paddingAngle={0}
                  dataKey="value"
                  stroke="#ffffff"
                  strokeWidth={3}
                >
                  {subjectPerformanceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    border: '2px solid #7e22ce',
                    borderRadius: '0',
                    padding: '12px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-3 mt-6">
              {subjectPerformanceData.map((entry, index) => (
                <div key={index} className="flex items-center gap-3 border border-purple-200 p-3">
                  <div className="w-4 h-4 border-2 border-purple-900" style={{ backgroundColor: entry.color }}></div>
                  <div>
                    <div className="text-xs font-bold text-purple-600">{entry.name}</div>
                    <div className="text-lg font-bold text-purple-900">{entry.value}%</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Tests */}
          <div className="lg:col-span-2 bg-white border-4 border-black p-8 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-black text-black tracking-tight">RECENT ACTIVITY</h3>
              <button className="bg-purple-600 text-white px-6 py-2 text-xs font-bold tracking-wider border-2 border-black hover:bg-purple-700 transition-colors">
                VIEW HISTORY
              </button>
            </div>
            <div className="space-y-4">
              {recentTests.map((test) => (
                <div 
                  key={test.id} 
                  className="flex items-center justify-between p-6 border-2 border-purple-200 hover:border-purple-600 transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 border-2 flex items-center justify-center ${
                      test.status === 'completed' 
                        ? 'bg-purple-600 border-purple-900' 
                        : 'bg-white border-purple-300'
                    }`}>
                      {test.status === 'completed' ? (
                        <Award className="w-6 h-6 text-white" />
                      ) : (
                        <Target className="w-6 h-6 text-purple-600" />
                      )}
                    </div>
                    <div>
                      <h4 className="font-bold text-purple-900 text-lg">{test.name}</h4>
                      <p className="text-sm font-medium text-purple-600">{test.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    {test.score ? (
                      <div>
                        <div className={`text-4xl font-bold ${
                          test.score >= 80 ? 'text-purple-700' : test.score >= 60 ? 'text-purple-500' : 'text-purple-400'
                        }`}>
                          {test.score}
                        </div>
                        <div className="text-xs font-bold text-purple-600 tracking-wider">SCORE</div>
                      </div>
                    ) : (
                      <div className="bg-purple-100 text-purple-900 px-6 py-3 text-sm font-bold tracking-wider border border-purple-300">
                        PENDING
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Action */}
        <div className="mt-12 bg-gradient-to-r from-purple-600 to-purple-800 border-4 border-black p-10 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-3xl font-black text-white mb-2">READY TO EXCEL?</h3>
              <p className="text-purple-100 text-lg">Start your next test and track your progress</p>
            </div>
            <button className="bg-white text-purple-900 px-10 py-5 text-sm font-bold tracking-wider border-4 border-black hover:bg-purple-50 transition-colors">
              START NEW TEST
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}