import React, { useState } from 'react';
import { BarChart, LineChart, PieChart, Map } from './charts';

interface ChartsSectionProps {
  selectedState: string;
  selectedSport: string;
}

export const ChartsSection: React.FC<ChartsSectionProps> = ({ selectedState, selectedSport }) => {
  const [activeChart, setActiveChart] = useState('participation');

  const chartTabs = [
    { id: 'participation', label: 'Participation Trends' },
    { id: 'performance', label: 'Performance Analytics' },
    { id: 'demographics', label: 'Demographics' },
    { id: 'regional', label: 'Regional Distribution' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Analytics Dashboard</h2>
        <div className="flex space-x-2 bg-gray-100 rounded-lg p-1">
          {chartTabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveChart(tab.id)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeChart === tab.id 
                  ? 'bg-white text-blue-600 shadow-sm' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {activeChart === 'participation' && (
          <>
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Monthly Registrations</h3>
              <LineChart />
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Sport Popularity</h3>
              <BarChart />
            </div>
          </>
        )}

        {activeChart === 'performance' && (
          <>
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Average Scores by Sport</h3>
              <BarChart />
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance Trends</h3>
              <LineChart />
            </div>
          </>
        )}

        {activeChart === 'demographics' && (
          <>
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Gender Distribution</h3>
              <PieChart />
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Age Group Analysis</h3>
              <BarChart />
            </div>
          </>
        )}

        {activeChart === 'regional' && (
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Regional Performance Heatmap</h3>
            <Map />
          </div>
        )}
      </div>
    </div>
  );
};