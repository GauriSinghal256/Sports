import React, { useState } from 'react';
import { 
  TrendingUp, 
  Award, 
  Target, 
  Activity,
  BarChart3,
  Users,
  Trophy,
  Star
} from 'lucide-react';

interface PerformancePageProps {
  selectedState: string;
  selectedSport: string;
}

export const PerformancePage: React.FC<PerformancePageProps> = ({ selectedState, selectedSport }) => {
  const [activeMetric, setActiveMetric] = useState('overall');

  const performanceMetrics = [
    { id: 'overall', label: 'Overall Performance', icon: TrendingUp },
    { id: 'improvement', label: 'Improvement Rate', icon: Award },
    { id: 'consistency', label: 'Consistency', icon: Target },
    { id: 'potential', label: 'Potential Rating', icon: Star }
  ];

  const topPerformers = [
    { name: 'Priya Sharma', sport: 'Badminton', state: 'Karnataka', score: 92, improvement: '+8%' },
    { name: 'Kavita Devi', sport: 'Wrestling', state: 'Delhi', score: 94, improvement: '+12%' },
    { name: 'Deepika Singh', sport: 'Shooting', state: 'Haryana', score: 89, improvement: '+6%' },
    { name: 'Mohammed Ali', sport: 'Boxing', state: 'Kerala', score: 85, improvement: '+4%' },
    { name: 'Raj Kumar Singh', sport: 'Cricket', state: 'Maharashtra', score: 87, improvement: '+10%' }
  ];

  const sportPerformance = [
    { sport: 'Badminton', avgScore: 86.5, athletes: 1250, trend: '+5.2%' },
    { sport: 'Wrestling', avgScore: 84.2, athletes: 980, trend: '+7.1%' },
    { sport: 'Shooting', avgScore: 82.8, athletes: 750, trend: '+3.8%' },
    { sport: 'Boxing', avgScore: 81.5, athletes: 890, trend: '+6.4%' },
    { sport: 'Cricket', avgScore: 79.3, athletes: 2100, trend: '+4.2%' },
    { sport: 'Athletics', avgScore: 78.9, athletes: 1800, trend: '+2.9%' }
  ];

  const statePerformance = [
    { state: 'Karnataka', avgScore: 85.2, athletes: 2850, rank: 1 },
    { state: 'Delhi', avgScore: 84.8, athletes: 1920, rank: 2 },
    { state: 'Haryana', avgScore: 83.5, athletes: 2340, rank: 3 },
    { state: 'Maharashtra', avgScore: 82.1, athletes: 3200, rank: 4 },
    { state: 'Kerala', avgScore: 81.7, athletes: 1680, rank: 5 },
    { state: 'Gujarat', avgScore: 80.9, athletes: 2100, rank: 6 }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Performance Analytics</h2>
          <p className="text-gray-500">Comprehensive performance tracking and analysis</p>
        </div>
        <div className="flex items-center space-x-2">
          {performanceMetrics.map(metric => {
            const Icon = metric.icon;
            return (
              <button
                key={metric.id}
                onClick={() => setActiveMetric(metric.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeMetric === metric.id
                    ? 'bg-blue-100 text-blue-700'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{metric.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Performance Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-blue-50 rounded-lg">
              <BarChart3 className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">82.4</div>
              <div className="text-sm text-gray-500">National Average</div>
              <div className="text-xs text-green-600 font-medium">+2.3% from last quarter</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-green-50 rounded-lg">
              <TrendingUp className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">94.2</div>
              <div className="text-sm text-gray-500">Highest Score</div>
              <div className="text-xs text-gray-500">Kavita Devi - Wrestling</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-orange-50 rounded-lg">
              <Users className="h-6 w-6 text-orange-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">1,247</div>
              <div className="text-sm text-gray-500">Top Performers</div>
              <div className="text-xs text-gray-500">Score ≥ 85</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-purple-50 rounded-lg">
              <Award className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">6.8%</div>
              <div className="text-sm text-gray-500">Avg Improvement</div>
              <div className="text-xs text-green-600 font-medium">Year over year</div>
            </div>
          </div>
        </div>
      </div>

      {/* Top Performers */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Top Performers</h3>
          <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">View All</button>
        </div>
        <div className="space-y-4">
          {topPerformers.map((performer, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${
                    index === 0 ? 'bg-yellow-500' : index === 1 ? 'bg-gray-400' : index === 2 ? 'bg-orange-500' : 'bg-blue-500'
                  }`}>
                    {index + 1}
                  </div>
                  {index < 3 && <Trophy className="h-4 w-4 text-yellow-500" />}
                </div>
                <div className="h-10 w-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
                  {performer.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <div className="font-medium text-gray-900">{performer.name}</div>
                  <div className="text-sm text-gray-500">{performer.sport} • {performer.state}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-xl font-bold text-gray-900">{performer.score}</div>
                <div className="text-sm text-green-600 font-medium">{performer.improvement}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Performance by Sport and State */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sport Performance */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Performance by Sport</h3>
          <div className="space-y-4">
            {sportPerformance.map((sport, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-3">
                    <span className="font-medium text-gray-900">{sport.sport}</span>
                    <span className="text-sm text-gray-500">({sport.athletes} athletes)</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-gray-900">{sport.avgScore}</span>
                    <span className="text-sm text-green-600 font-medium">{sport.trend}</span>
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${(sport.avgScore / 100) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* State Performance */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Performance by State</h3>
          <div className="space-y-4">
            {statePerformance.map((state, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold ${
                    state.rank <= 3 ? 'bg-green-500' : state.rank <= 6 ? 'bg-yellow-500' : 'bg-gray-500'
                  }`}>
                    {state.rank}
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">{state.state}</div>
                    <div className="text-sm text-gray-500">{state.athletes} athletes</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-gray-900">{state.avgScore}</div>
                  <div className="text-xs text-gray-500">Average Score</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Performance Trends Chart */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Performance Trends Over Time</h3>
        <div className="h-64 flex items-end space-x-4">
          {[78, 79, 81, 82, 83, 82, 84, 85, 83, 84, 85, 82].map((score, index) => (
            <div key={index} className="flex-1 flex flex-col items-center">
              <div 
                className="w-full bg-gradient-to-t from-blue-500 to-blue-400 rounded-t transition-all duration-500 hover:from-blue-600 hover:to-blue-500"
                style={{ height: `${(score / 100) * 200}px` }}
              />
              <div className="mt-2 text-xs text-gray-600 text-center">
                <div className="font-medium">{score}</div>
                <div>
                  {new Date(2024, index, 1).toLocaleDateString('en-US', { month: 'short' })}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};