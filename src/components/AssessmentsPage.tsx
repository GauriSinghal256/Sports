import React, { useState } from 'react';
import { 
  FileText, 
  Clock, 
  CheckCircle, 
  AlertCircle, 
  Search, 
  Filter,
  Calendar,
  User,
  Trophy,
  TrendingUp
} from 'lucide-react';

interface AssessmentsPageProps {
  selectedState: string;
  selectedSport: string;
}

export const AssessmentsPage: React.FC<AssessmentsPageProps> = ({ selectedState, selectedSport }) => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const assessments = [
    {
      id: 'ASS-001',
      athleteName: 'Priya Sharma',
      sport: 'Badminton',
      state: 'Karnataka',
      type: 'Quarterly Review',
      status: 'Completed',
      score: 92,
      date: '2024-01-10',
      assessor: 'Dr. Rajesh Kumar'
    },
    {
      id: 'ASS-002',
      athleteName: 'Raj Kumar Singh',
      sport: 'Cricket',
      state: 'Maharashtra',
      type: 'Initial Assessment',
      status: 'In Progress',
      score: null,
      date: '2024-01-15',
      assessor: 'Prof. Anjali Patel'
    },
    {
      id: 'ASS-003',
      athleteName: 'Mohammed Ali',
      sport: 'Boxing',
      state: 'Kerala',
      type: 'Mid-Year Assessment',
      status: 'Pending Review',
      score: 85,
      date: '2024-01-08',
      assessor: 'Dr. Suresh Kumar'
    },
    {
      id: 'ASS-004',
      athleteName: 'Anjali Patel',
      sport: 'Athletics',
      state: 'Gujarat',
      type: 'Comprehensive Assessment',
      status: 'Completed',
      score: 78,
      date: '2024-01-05',
      assessor: 'Dr. Kavita Singh'
    },
    {
      id: 'ASS-005',
      athleteName: 'Deepika Singh',
      sport: 'Shooting',
      state: 'Haryana',
      type: 'Quarterly Review',
      status: 'Scheduled',
      score: null,
      date: '2024-01-20',
      assessor: 'Prof. Vikram Reddy'
    }
  ];

  const filteredAssessments = assessments.filter(assessment => {
    const matchesFilter = activeFilter === 'all' || assessment.status.toLowerCase().replace(' ', '-') === activeFilter;
    const matchesState = selectedState === 'all' || assessment.state === selectedState;
    const matchesSport = selectedSport === 'all' || assessment.sport === selectedSport;
    const matchesSearch = assessment.athleteName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         assessment.sport.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesFilter && matchesState && matchesSport && matchesSearch;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed': return 'bg-green-100 text-green-800';
      case 'In Progress': return 'bg-blue-100 text-blue-800';
      case 'Pending Review': return 'bg-yellow-100 text-yellow-800';
      case 'Scheduled': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Completed': return <CheckCircle className="h-4 w-4" />;
      case 'In Progress': return <Clock className="h-4 w-4" />;
      case 'Pending Review': return <AlertCircle className="h-4 w-4" />;
      case 'Scheduled': return <Calendar className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  const statusCounts = {
    all: assessments.length,
    completed: assessments.filter(a => a.status === 'Completed').length,
    'in-progress': assessments.filter(a => a.status === 'In Progress').length,
    'pending-review': assessments.filter(a => a.status === 'Pending Review').length,
    scheduled: assessments.filter(a => a.status === 'Scheduled').length
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Assessment Management</h2>
          <p className="text-gray-500">Track and manage athlete assessments</p>
        </div>
        <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          <FileText className="h-4 w-4" />
          <span>New Assessment</span>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-blue-50 rounded-lg">
              <FileText className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">{assessments.length}</div>
              <div className="text-sm text-gray-500">Total Assessments</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-green-50 rounded-lg">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">{statusCounts.completed}</div>
              <div className="text-sm text-gray-500">Completed</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-yellow-50 rounded-lg">
              <Clock className="h-6 w-6 text-yellow-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">{statusCounts['pending-review']}</div>
              <div className="text-sm text-gray-500">Pending Review</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-purple-50 rounded-lg">
              <TrendingUp className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">87.5</div>
              <div className="text-sm text-gray-500">Avg Score</div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search assessments..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          <div className="flex items-center space-x-2">
            {[
              { id: 'all', label: 'All', count: statusCounts.all },
              { id: 'completed', label: 'Completed', count: statusCounts.completed },
              { id: 'in-progress', label: 'In Progress', count: statusCounts['in-progress'] },
              { id: 'pending-review', label: 'Pending', count: statusCounts['pending-review'] },
              { id: 'scheduled', label: 'Scheduled', count: statusCounts.scheduled }
            ].map(filter => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeFilter === filter.id
                    ? 'bg-blue-100 text-blue-700'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {filter.label} ({filter.count})
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Assessments Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Assessment
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Athlete
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Sport
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Score
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Assessor
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredAssessments.map((assessment, index) => (
                <tr key={index} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{assessment.id}</div>
                      <div className="text-sm text-gray-500">{assessment.type}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-8 w-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-xs font-semibold">
                        {assessment.athleteName.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div className="ml-3">
                        <div className="text-sm font-medium text-gray-900">{assessment.athleteName}</div>
                        <div className="text-sm text-gray-500">{assessment.state}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                      {assessment.sport}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center space-x-1 px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(assessment.status)}`}>
                      {getStatusIcon(assessment.status)}
                      <span>{assessment.status}</span>
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {assessment.score ? (
                      <div className="text-sm font-medium text-gray-900">{assessment.score}</div>
                    ) : (
                      <div className="text-sm text-gray-400">-</div>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {new Date(assessment.date).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {assessment.assessor}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};