import React from 'react';
import { Heart, Users, Trophy, TrendingUp } from 'lucide-react';
import { KPICard } from './KPICard';

interface InclusivityMetricsProps {
  selectedState: string;
  selectedSport: string;
}

export const InclusivityMetrics: React.FC<InclusivityMetricsProps> = ({ selectedState, selectedSport }) => {
  const inclusivityKPIs = [
    {
      title: 'Female Athletes',
      value: '1,218,773',
      change: '+15.2%',
      changeType: 'increase' as const,
      icon: Users,
      color: 'pink',
      subtitle: '42.8% of total'
    },
    {
      title: 'Para-Athletes',
      value: '18,429',
      change: '+18.7%',
      changeType: 'increase' as const,
      icon: Heart,
      color: 'purple',
      subtitle: 'Adaptive sports'
    },
    {
      title: 'Rural Participation',
      value: '68.4%',
      change: '+8.3%',
      changeType: 'increase' as const,
      icon: Trophy,
      color: 'green',
      subtitle: 'Grassroots development'
    },
    {
      title: 'Tribal Athletes',
      value: '124,856',
      change: '+22.1%',
      changeType: 'increase' as const,
      icon: TrendingUp,
      color: 'orange',
      subtitle: 'Indigenous talent'
    }
  ];

  const genderBreakdown = [
    { sport: 'Athletics', female: 48, male: 52, total: 125000 },
    { sport: 'Swimming', female: 45, male: 55, total: 89000 },
    { sport: 'Badminton', female: 52, male: 48, total: 156000 },
    { sport: 'Tennis', female: 49, male: 51, total: 78000 },
    { sport: 'Hockey', female: 38, male: 62, total: 234000 },
    { sport: 'Football', female: 35, male: 65, total: 456000 }
  ];

  const paraCategories = [
    { category: 'Visual Impairment', athletes: 3420, growth: '+12%' },
    { category: 'Hearing Impairment', athletes: 2890, growth: '+18%' },
    { category: 'Physical Impairment', athletes: 8760, growth: '+15%' },
    { category: 'Intellectual Disability', athletes: 3359, growth: '+25%' }
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Inclusivity & Diversity Metrics</h2>
        <div className="text-sm text-gray-500">
          Promoting equal opportunities in sports
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {inclusivityKPIs.map((kpi, index) => (
          <KPICard key={index} {...kpi} />
        ))}
      </div>

      {/* Gender Breakdown */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Gender Participation by Sport</h3>
        <div className="space-y-4">
          {genderBreakdown.map((sport, index) => (
            <div key={index} className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-medium text-gray-900">{sport.sport}</span>
                <span className="text-sm text-gray-500">{sport.total.toLocaleString()} athletes</span>
              </div>
              <div className="flex h-4 bg-gray-200 rounded-full overflow-hidden">
                <div 
                  className="bg-pink-500 flex items-center justify-center"
                  style={{ width: `${sport.female}%` }}
                >
                  {sport.female > 25 && (
                    <span className="text-xs font-medium text-white">{sport.female}%</span>
                  )}
                </div>
                <div 
                  className="bg-blue-500 flex items-center justify-center"
                  style={{ width: `${sport.male}%` }}
                >
                  {sport.male > 25 && (
                    <span className="text-xs font-medium text-white">{sport.male}%</span>
                  )}
                </div>
              </div>
              <div className="flex justify-between text-xs text-gray-500">
                <span>Female: {sport.female}%</span>
                <span>Male: {sport.male}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Para-Sports Breakdown */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Para-Sports Categories</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {paraCategories.map((category, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-medium text-gray-900">{category.category}</h4>
                <span className="text-sm text-green-600 font-medium">{category.growth}</span>
              </div>
              <div className="text-2xl font-bold text-gray-900 mb-1">
                {category.athletes.toLocaleString()}
              </div>
              <div className="text-sm text-gray-500">Active athletes</div>
              <div className="mt-3 bg-purple-100 rounded-full h-2">
                <div 
                  className="bg-purple-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(category.athletes / Math.max(...paraCategories.map(c => c.athletes))) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};