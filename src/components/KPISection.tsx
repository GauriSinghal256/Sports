import React from 'react';
import { 
  Users, 
  Activity, 
  Clock, 
  TrendingUp, 
  User, 
  Heart 
} from 'lucide-react';
import { KPICard } from './KPICard';
import { mockData } from '../data/mockData';

interface KPISectionProps {
  selectedState: string;
  selectedSport: string;
}

export const KPISection: React.FC<KPISectionProps> = ({ selectedState, selectedSport }) => {
  const kpis = [
    {
      title: 'Total Athletes Registered',
      value: '2,847,293',
      change: '+12.3%',
      changeType: 'increase' as const,
      icon: Users,
      color: 'blue',
      subtitle: 'National database'
    },
    {
      title: 'Active Assessments',
      value: '15,847',
      change: '+8.7%',
      changeType: 'increase' as const,
      icon: Activity,
      color: 'orange',
      subtitle: 'In progress'
    },
    {
      title: 'Pending Reviews',
      value: '3,421',
      change: '-5.2%',
      changeType: 'decrease' as const,
      icon: Clock,
      color: 'yellow',
      subtitle: 'Awaiting approval'
    },
    {
      title: 'Top Sport',
      value: 'Cricket',
      change: '24.5%',
      changeType: 'neutral' as const,
      icon: TrendingUp,
      color: 'green',
      subtitle: 'By participation'
    },
    {
      title: 'Female Participation',
      value: '42.8%',
      change: '+3.1%',
      changeType: 'increase' as const,
      icon: User,
      color: 'pink',
      subtitle: 'Gender representation'
    },
    {
      title: 'Para-Athletes',
      value: '18,429',
      change: '+15.6%',
      changeType: 'increase' as const,
      icon: Heart,
      color: 'purple',
      subtitle: 'Inclusive sports'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Key Performance Indicators</h2>
        <div className="text-sm text-gray-500">
          Last updated: {new Date().toLocaleString()}
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
        {kpis.map((kpi, index) => (
          <KPICard key={index} {...kpi} />
        ))}
      </div>
    </div>
  );
};