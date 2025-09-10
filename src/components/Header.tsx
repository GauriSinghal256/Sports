import React from 'react';
import { Search, Bell, User, Filter } from 'lucide-react';
import { states, sports } from '../data/mockData';

interface HeaderProps {
  selectedState: string;
  selectedSport: string;
  onStateChange: (state: string) => void;
  onSportChange: (sport: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  selectedState, 
  selectedSport, 
  onStateChange, 
  onSportChange 
}) => {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <img 
              src="https://images.pexels.com/photos/270557/pexels-photo-270557.jpeg" 
              alt="SAI Logo" 
              className="h-8 w-8 rounded"
            />
            <div>
              <h1 className="text-xl font-bold text-blue-900">SAI Officials Dashboard</h1>
              <p className="text-sm text-gray-500">Sports Authority of India</p>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-gray-400" />
            <select 
              value={selectedState} 
              onChange={(e) => onStateChange(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All States</option>
              {states.map(state => (
                <option key={state} value={state}>{state}</option>
              ))}
            </select>
            
            <select 
              value={selectedSport} 
              onChange={(e) => onSportChange(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Sports</option>
              {sports.map(sport => (
                <option key={sport} value={sport}>{sport}</option>
              ))}
            </select>
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search athletes, assessments..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div className="flex items-center space-x-2">
            <button className="relative p-2 hover:bg-gray-100 rounded-full">
              <Bell className="h-5 w-5 text-gray-600" />
              <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 rounded-full text-xs text-white flex items-center justify-center">
                3
              </span>
            </button>
            
            <div className="flex items-center space-x-2 ml-4">
              <div className="h-8 w-8 bg-blue-600 rounded-full flex items-center justify-center">
                <User className="h-4 w-4 text-white" />
              </div>
              <div className="text-sm">
                <p className="font-medium text-gray-900">Dr. Rajesh Kumar</p>
                <p className="text-gray-500">SAI Official</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};