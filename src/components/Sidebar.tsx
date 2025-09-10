import React from 'react';
import { 
  BarChart3, 
  Users, 
  Heart, 
  Trophy, 
  Settings, 
  FileText,
  Activity
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange }) => {
  const menuItems = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'athletes', label: 'Athletes', icon: Users },
    { id: 'inclusivity', label: 'Inclusivity', icon: Heart },
    { id: 'assessments', label: 'Assessments', icon: FileText },
    { id: 'performance', label: 'Performance', icon: Activity },
    { id: 'sports', label: 'Sports', icon: Trophy },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  // Handle navigation based on hash
  React.useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1);
      if (hash && menuItems.some(item => item.id === hash)) {
        onTabChange(hash);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // Check initial hash

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [onTabChange]);

  return (
    <div className="w-64 bg-blue-900 text-white flex flex-col">
      <div className="p-6">
        <div className="flex items-center space-x-2">
          <div className="h-8 w-8 bg-orange-500 rounded-lg flex items-center justify-center">
            <Trophy className="h-5 w-5 text-white" />
          </div>
          <span className="text-lg font-bold">KheloYuva</span>
        </div>
      </div>
      
      <nav className="flex-1 px-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.id}>
                <button
                  onClick={() => onTabChange(item.id)}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                    activeTab === item.id
                      ? 'bg-blue-800 text-white'
                      : 'text-blue-100 hover:bg-blue-800 hover:text-white'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
      
      <div className="p-4 border-t border-blue-800">
        <div className="text-xs text-blue-200">
          <p>Last Updated</p>
          <p className="font-medium">2 minutes ago</p>
        </div>
      </div>
    </div>
  );
};