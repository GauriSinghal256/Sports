import React, { useState } from 'react';
import { 
  Trophy, 
  Users, 
  TrendingUp, 
  Award,
  Target,
  Activity,
  Star,
  Calendar,
  MapPin
} from 'lucide-react';

interface SportsPageProps {
  selectedState: string;
  selectedSport: string;
}

export const SportsPage: React.FC<SportsPageProps> = ({ selectedState, selectedSport }) => {
  const [activeView, setActiveView] = useState('overview');

  const sportsData = [
    {
      name: 'Cricket',
      participants: 456789,
      avgScore: 79.3,
      growth: '+4.2%',
      topStates: ['Maharashtra', 'Karnataka', 'Tamil Nadu'],
      facilities: 1250,
      coaches: 890,
      icon: '🏏',
      color: 'bg-blue-500'
    },
    {
      name: 'Football',
      participants: 398456,
      avgScore: 76.8,
      growth: '+6.7%',
      topStates: ['Kerala', 'West Bengal', 'Goa'],
      facilities: 980,
      coaches: 720,
      icon: '⚽',
      color: 'bg-green-500'
    },
    {
      name: 'Badminton',
      participants: 234567,
      avgScore: 86.5,
      growth: '+5.2%',
      topStates: ['Karnataka', 'Andhra Pradesh', 'Tamil Nadu'],
      facilities: 650,
      coaches: 480,
      icon: '🏸',
      color: 'bg-purple-500'
    },
    {
      name: 'Athletics',
      participants: 345678,
      avgScore: 78.9,
      growth: '+2.9%',
      topStates: ['Kerala', 'Haryana', 'Punjab'],
      facilities: 890,
      coaches: 650,
      icon: '🏃',
      color: 'bg-orange-500'
    },
    {
      name: 'Wrestling',
      participants: 156789,
      avgScore: 84.2,
      growth: '+7.1%',
      topStates: ['Haryana', 'Punjab', 'Delhi'],
      facilities: 420,
      coaches: 320,
      icon: '🤼',
      color: 'bg-red-500'
    },
    {
      name: 'Boxing',
      participants: 123456,
      avgScore: 81.5,
      growth: '+6.4%',
      topStates: ['Haryana', 'Punjab', 'Assam'],
      facilities: 380,
      coaches: 290,
      icon: '🥊',
      color: 'bg-yellow-500'
    }
  ];

  const upcomingEvents = [
    {
      name: 'National Junior Championships',
      sport: 'Athletics',
      date: '2024-02-15',
      location: 'New Delhi',
      participants: 2500
    },
    {
      name: 'Inter-State Wrestling Tournament',
      sport: 'Wrestling',
      date: '2024-02-20',
      location: 'Chandigarh',
      participants: 800
    },
    {
      name: 'All India Badminton Championship',
      sport: 'Badminton',
      date: '2024-02-25',
      location: 'Hyderabad',
      participants: 1200
    },
    {
      name: 'National Boxing Championship',
      sport: 'Boxing',
      date: '2024-03-05',
      location: 'Mumbai',
      participants: 600
    }
  ];

  const viewOptions = [
    { id: 'overview', label: 'Overview' },
    { id: 'participation', label: 'Participation' },
    { id: 'performance', label: 'Performance' },
    { id: 'facilities', label: 'Facilities' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Sports Management</h2>
          <p className="text-gray-500">Comprehensive sports analytics and management</p>
        </div>
        <div className="flex items-center space-x-2">
          {viewOptions.map(view => (
            <button
              key={view.id}
              onClick={() => setActiveView(view.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeView === view.id
                  ? 'bg-blue-100 text-blue-700'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {view.label}
            </button>
          ))}
        </div>
      </div>

      {/* Sports Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sportsData.map((sport, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className={`w-12 h-12 ${sport.color} rounded-lg flex items-center justify-center text-white text-2xl`}>
                  {sport.icon}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{sport.name}</h3>
                  <p className="text-sm text-gray-500">{sport.participants.toLocaleString()} participants</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-gray-900">{sport.avgScore}</div>
                <div className="text-sm text-green-600 font-medium">{sport.growth}</div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Facilities:</span>
                <span className="font-medium text-gray-900">{sport.facilities}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Coaches:</span>
                <span className="font-medium text-gray-900">{sport.coaches}</span>
              </div>
              <div className="pt-2">
                <div className="text-sm text-gray-600 mb-1">Top States:</div>
                <div className="flex flex-wrap gap-1">
                  {sport.topStates.map((state, idx) => (
                    <span key={idx} className="inline-flex px-2 py-1 text-xs font-medium bg-gray-100 text-gray-700 rounded">
                      {state}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-200">
              <button className="w-full text-blue-600 hover:text-blue-700 text-sm font-medium">
                View Details →
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Detailed Analytics */}
      {activeView === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Participation Trends */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Participation Growth</h3>
            <div className="space-y-4">
              {sportsData.slice(0, 4).map((sport, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-gray-900">{sport.name}</span>
                    <span className="text-sm text-green-600 font-medium">{sport.growth}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-500 ${sport.color}`}
                      style={{ width: `${Math.abs(parseFloat(sport.growth)) * 10}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Events */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Upcoming Events</h3>
            <div className="space-y-4">
              {upcomingEvents.map((event, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900">{event.name}</h4>
                      <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                        <div className="flex items-center space-x-1">
                          <Trophy className="h-4 w-4" />
                          <span>{event.sport}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Calendar className="h-4 w-4" />
                          <span>{new Date(event.date).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <MapPin className="h-4 w-4" />
                          <span>{event.location}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-gray-900">{event.participants}</div>
                      <div className="text-xs text-gray-500">participants</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Performance Comparison */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Performance Comparison</h3>
        <div className="h-64 flex items-end space-x-4">
          {sportsData.map((sport, index) => (
            <div key={index} className="flex-1 flex flex-col items-center">
              <div 
                className={`w-full ${sport.color} rounded-t transition-all duration-500 hover:opacity-80`}
                style={{ height: `${(sport.avgScore / 100) * 200}px` }}
              />
              <div className="mt-2 text-xs text-gray-600 text-center">
                <div className="font-medium">{sport.avgScore}</div>
                <div className="truncate w-16">{sport.name}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sports Statistics Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-blue-50 rounded-lg">
              <Trophy className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">{sportsData.length}</div>
              <div className="text-sm text-gray-500">Active Sports</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-green-50 rounded-lg">
              <Users className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {sportsData.reduce((sum, sport) => sum + sport.participants, 0).toLocaleString()}
              </div>
              <div className="text-sm text-gray-500">Total Participants</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-orange-50 rounded-lg">
              <Target className="h-6 w-6 text-orange-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {sportsData.reduce((sum, sport) => sum + sport.facilities, 0)}
              </div>
              <div className="text-sm text-gray-500">Training Facilities</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-purple-50 rounded-lg">
              <Award className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {sportsData.reduce((sum, sport) => sum + sport.coaches, 0)}
              </div>
              <div className="text-sm text-gray-500">Certified Coaches</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};