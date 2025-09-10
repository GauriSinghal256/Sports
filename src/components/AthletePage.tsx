import React, { useState } from 'react';
import { 
  ArrowLeft, 
  User, 
  Calendar, 
  MapPin, 
  Trophy, 
  Activity, 
  Heart,
  Star,
  TrendingUp,
  Award,
  Target,
  Clock,
  Phone,
  Mail,
  Edit,
  Download,
  Share2
} from 'lucide-react';

export const AthletePage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');

  // Mock athlete data
  const athlete = {
    id: 'ATH-001',
    name: 'Priya Sharma',
    age: 19,
    gender: 'Female',
    sport: 'Badminton',
    state: 'Karnataka',
    city: 'Bangalore',
    phone: '+91 98765 43210',
    email: 'priya.sharma@email.com',
    performanceScore: 92,
    status: 'Active',
    isParaAthlete: false,
    joinDate: '2023-01-15',
    lastAssessment: '2024-01-10',
    coach: 'Rajesh Kumar',
    trainingCenter: 'SAI Bangalore',
    achievements: [
      'State Champion 2023',
      'National Junior Championship - Silver',
      'Inter-State Tournament - Gold'
    ],
    physicalStats: {
      height: '165 cm',
      weight: '58 kg',
      bmi: '21.3',
      bloodGroup: 'O+'
    },
    assessmentHistory: [
      { date: '2024-01-10', score: 92, test: 'Comprehensive Assessment' },
      { date: '2023-11-15', score: 89, test: 'Quarterly Review' },
      { date: '2023-08-20', score: 85, test: 'Mid-Year Assessment' },
      { date: '2023-05-10', score: 82, test: 'Quarterly Review' },
      { date: '2023-02-15', score: 78, test: 'Initial Assessment' }
    ],
    skillMetrics: {
      technique: 88,
      fitness: 91,
      mental: 85,
      tactical: 89,
      speed: 87,
      endurance: 93
    }
  };

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'performance', label: 'Performance' },
    { id: 'assessments', label: 'Assessments' },
    { id: 'medical', label: 'Medical' }
  ];

  const getScoreColor = (score: number) => {
    if (score >= 85) return 'text-green-600';
    if (score >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBg = (score: number) => {
    if (score >= 85) return 'bg-green-100';
    if (score >= 70) return 'bg-yellow-100';
    return 'bg-red-100';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <ArrowLeft className="h-5 w-5 text-gray-600" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Athlete Profile</h1>
            <p className="text-gray-500">Detailed athlete information and analytics</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            <Share2 className="h-4 w-4" />
            <span>Share</span>
          </button>
          <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            <Download className="h-4 w-4" />
            <span>Export</span>
          </button>
          <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            <Edit className="h-4 w-4" />
            <span>Edit Profile</span>
          </button>
        </div>
      </div>

      {/* Athlete Header Card */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-start space-x-6">
          <div className="h-24 w-24 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
            {athlete.name.split(' ').map(n => n[0]).join('')}
          </div>
          
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-2">
              <h2 className="text-2xl font-bold text-gray-900">{athlete.name}</h2>
              <span className={`inline-flex px-3 py-1 text-sm font-medium rounded-full ${
                athlete.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
              }`}>
                {athlete.status}
              </span>
              {athlete.performanceScore >= 85 && (
                <Star className="h-5 w-5 text-yellow-500" />
              )}
              {athlete.isParaAthlete && (
                <Heart className="h-5 w-5 text-purple-500" />
              )}
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div className="flex items-center space-x-2">
                <User className="h-4 w-4 text-gray-400" />
                <span className="text-gray-600">Age: {athlete.age}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Trophy className="h-4 w-4 text-gray-400" />
                <span className="text-gray-600">{athlete.sport}</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-gray-400" />
                <span className="text-gray-600">{athlete.city}, {athlete.state}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="h-4 w-4 text-gray-400" />
                <span className="text-gray-600">Joined: {new Date(athlete.joinDate).toLocaleDateString()}</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-2 mt-3">
              <Phone className="h-4 w-4 text-gray-400" />
              <span className="text-gray-600">{athlete.phone}</span>
              <Mail className="h-4 w-4 text-gray-400 ml-4" />
              <span className="text-gray-600">{athlete.email}</span>
            </div>
          </div>
          
          <div className="text-right">
            <div className="text-3xl font-bold text-gray-900 mb-1">{athlete.performanceScore}</div>
            <div className="text-sm text-gray-500 mb-2">Performance Score</div>
            <div className={`inline-flex px-3 py-1 text-sm font-medium rounded-full ${getScoreBg(athlete.performanceScore)} ${getScoreColor(athlete.performanceScore)}`}>
              {athlete.performanceScore >= 85 ? 'Excellent' : athlete.performanceScore >= 70 ? 'Good' : 'Needs Improvement'}
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Quick Stats */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="flex items-center space-x-3">
                    <Activity className="h-8 w-8 text-blue-600" />
                    <div>
                      <div className="text-2xl font-bold text-blue-900">{athlete.assessmentHistory.length}</div>
                      <div className="text-sm text-blue-600">Total Assessments</div>
                    </div>
                  </div>
                </div>
                
                <div className="bg-green-50 rounded-lg p-4">
                  <div className="flex items-center space-x-3">
                    <Award className="h-8 w-8 text-green-600" />
                    <div>
                      <div className="text-2xl font-bold text-green-900">{athlete.achievements.length}</div>
                      <div className="text-sm text-green-600">Achievements</div>
                    </div>
                  </div>
                </div>
                
                <div className="bg-orange-50 rounded-lg p-4">
                  <div className="flex items-center space-x-3">
                    <TrendingUp className="h-8 w-8 text-orange-600" />
                    <div>
                      <div className="text-2xl font-bold text-orange-900">+14</div>
                      <div className="text-sm text-orange-600">Score Improvement</div>
                    </div>
                  </div>
                </div>
                
                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="flex items-center space-x-3">
                    <Clock className="h-8 w-8 text-purple-600" />
                    <div>
                      <div className="text-2xl font-bold text-purple-900">2.5</div>
                      <div className="text-sm text-purple-600">Years Active</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Achievements */}
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Achievements</h3>
                <div className="space-y-3">
                  {athlete.achievements.map((achievement, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <Trophy className="h-5 w-5 text-yellow-500" />
                      <span className="text-gray-700">{achievement}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Training Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Training Details</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Coach:</span>
                      <span className="font-medium text-gray-900">{athlete.coach}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Training Center:</span>
                      <span className="font-medium text-gray-900">{athlete.trainingCenter}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Last Assessment:</span>
                      <span className="font-medium text-gray-900">{new Date(athlete.lastAssessment).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Physical Stats</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Height:</span>
                      <span className="font-medium text-gray-900">{athlete.physicalStats.height}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Weight:</span>
                      <span className="font-medium text-gray-900">{athlete.physicalStats.weight}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">BMI:</span>
                      <span className="font-medium text-gray-900">{athlete.physicalStats.bmi}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Blood Group:</span>
                      <span className="font-medium text-gray-900">{athlete.physicalStats.bloodGroup}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'performance' && (
            <div className="space-y-6">
              {/* Skill Metrics */}
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Skill Assessment Breakdown</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {Object.entries(athlete.skillMetrics).map(([skill, score]) => (
                    <div key={skill} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-gray-700 capitalize">{skill}</span>
                        <span className="text-sm font-bold text-gray-900">{score}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div 
                          className={`h-3 rounded-full transition-all duration-500 ${
                            score >= 85 ? 'bg-green-500' : score >= 70 ? 'bg-yellow-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${score}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Performance Trend */}
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Performance Trend</h3>
                <div className="h-64 flex items-end space-x-4">
                  {athlete.assessmentHistory.reverse().map((assessment, index) => (
                    <div key={index} className="flex-1 flex flex-col items-center">
                      <div 
                        className="w-full bg-blue-500 rounded-t transition-all duration-500 hover:bg-blue-600"
                        style={{ height: `${(assessment.score / 100) * 200}px` }}
                      />
                      <div className="mt-2 text-xs text-gray-600 text-center">
                        <div className="font-medium">{assessment.score}</div>
                        <div>{new Date(assessment.date).toLocaleDateString('en-US', { month: 'short', year: '2-digit' })}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'assessments' && (
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Assessment History</h3>
                <div className="space-y-4">
                  {athlete.assessmentHistory.map((assessment, index) => (
                    <div key={index} className="bg-white rounded-lg p-4 border border-gray-200">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium text-gray-900">{assessment.test}</div>
                          <div className="text-sm text-gray-500">{new Date(assessment.date).toLocaleDateString()}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-gray-900">{assessment.score}</div>
                          <div className={`text-sm font-medium ${getScoreColor(assessment.score)}`}>
                            {assessment.score >= 85 ? 'Excellent' : assessment.score >= 70 ? 'Good' : 'Needs Improvement'}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'medical' && (
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Medical Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Blood Group:</span>
                      <span className="font-medium text-gray-900">{athlete.physicalStats.bloodGroup}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">BMI:</span>
                      <span className="font-medium text-gray-900">{athlete.physicalStats.bmi}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Last Medical Check:</span>
                      <span className="font-medium text-gray-900">2024-01-05</span>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Fitness Level:</span>
                      <span className="font-medium text-green-600">Excellent</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Injuries:</span>
                      <span className="font-medium text-gray-900">None</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Medical Clearance:</span>
                      <span className="font-medium text-green-600">Valid</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};