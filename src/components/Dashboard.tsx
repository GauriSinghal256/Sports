import React, { useState } from 'react';
import { KPISection } from './KPISection';
import { ChartsSection } from './ChartsSection';
import { DataTable } from './DataTable';
import { InclusivityMetrics } from './InclusivityMetrics';
import { AthletePage } from './AthletePage';
import { AssessmentsPage } from './AssessmentsPage';
import { PerformancePage } from './PerformancePage';
import { SportsPage } from './SportsPage';
import { SettingsPage } from './SettingsPage';
import { Header } from './Header';
import { Sidebar } from './Sidebar';

export const Dashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedState, setSelectedState] = useState('all');
  const [selectedSport, setSelectedSport] = useState('all');

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      
      <div className="flex-1 flex flex-col">
        <Header 
          selectedState={selectedState}
          selectedSport={selectedSport}
          onStateChange={setSelectedState}
          onSportChange={setSelectedSport}
        />
        
        <main className="flex-1 p-6 overflow-auto">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <KPISection selectedState={selectedState} selectedSport={selectedSport} />
              <ChartsSection selectedState={selectedState} selectedSport={selectedSport} />
            </div>
          )}
          
          {activeTab === 'inclusivity' && (
            <InclusivityMetrics selectedState={selectedState} selectedSport={selectedSport} />
          )}
          
          {activeTab === 'athletes' && (
            <DataTable selectedState={selectedState} selectedSport={selectedSport} />
          )}
          
          {activeTab === 'athlete-detail' && (
            <AthletePage />
          )}
          
          {activeTab === 'assessments' && (
            <AssessmentsPage selectedState={selectedState} selectedSport={selectedSport} />
          )}
          
          {activeTab === 'performance' && (
            <PerformancePage selectedState={selectedState} selectedSport={selectedSport} />
          )}
          
          {activeTab === 'sports' && (
            <SportsPage selectedState={selectedState} selectedSport={selectedSport} />
          )}
          
          {activeTab === 'settings' && (
            <SettingsPage />
          )}
        </main>
      </div>
    </div>
  );
};