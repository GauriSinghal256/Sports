import React from 'react';

export const BarChart: React.FC = () => {
  const data = [
    { sport: 'Cricket', value: 85 },
    { sport: 'Football', value: 72 },
    { sport: 'Basketball', value: 68 },
    { sport: 'Hockey', value: 61 },
    { sport: 'Athletics', value: 59 },
    { sport: 'Tennis', value: 45 }
  ];

  const maxValue = Math.max(...data.map(d => d.value));

  return (
    <div className="space-y-4">
      {data.map((item, index) => (
        <div key={index} className="flex items-center space-x-3">
          <div className="w-20 text-sm font-medium text-gray-700">
            {item.sport}
          </div>
          <div className="flex-1 bg-gray-200 rounded-full h-4 relative overflow-hidden">
            <div 
              className="bg-gradient-to-r from-blue-500 to-blue-600 h-full rounded-full transition-all duration-1000 ease-out"
              style={{ width: `${(item.value / maxValue) * 100}%` }}
            />
          </div>
          <div className="w-12 text-sm font-semibold text-gray-900 text-right">
            {item.value}%
          </div>
        </div>
      ))}
    </div>
  );
};

export const LineChart: React.FC = () => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
  const data = [2400, 3200, 2800, 4100, 3900, 4500];

  const maxValue = Math.max(...data);
  const minValue = Math.min(...data);
  
  return (
    <div className="h-64 flex flex-col">
      <div className="flex-1 relative">
        <svg className="w-full h-full" viewBox="0 0 600 200">
          <defs>
            <linearGradient id="lineGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.3"/>
              <stop offset="100%" stopColor="#3B82F6" stopOpacity="0"/>
            </linearGradient>
          </defs>
          
          {/* Grid lines */}
          {[0, 50, 100, 150, 200].map(y => (
            <line key={y} x1="50" y1={y} x2="550" y2={y} stroke="#E5E7EB" strokeWidth="1"/>
          ))}
          
          {/* Data area */}
          <path
            d={`M 50 ${200 - ((data[0] - minValue) / (maxValue - minValue)) * 160} ${data.map((value, index) => 
              `L ${50 + (index * 100)} ${200 - ((value - minValue) / (maxValue - minValue)) * 160}`
            ).join(' ')} L 550 200 L 50 200 Z`}
            fill="url(#lineGradient)"
          />
          
          {/* Data line */}
          <path
            d={`M 50 ${200 - ((data[0] - minValue) / (maxValue - minValue)) * 160} ${data.map((value, index) => 
              `L ${50 + (index * 100)} ${200 - ((value - minValue) / (maxValue - minValue)) * 160}`
            ).join(' ')}`}
            stroke="#3B82F6"
            strokeWidth="3"
            fill="none"
          />
          
          {/* Data points */}
          {data.map((value, index) => (
            <circle
              key={index}
              cx={50 + (index * 100)}
              cy={200 - ((value - minValue) / (maxValue - minValue)) * 160}
              r="4"
              fill="#3B82F6"
              stroke="white"
              strokeWidth="2"
            />
          ))}
        </svg>
      </div>
      
      <div className="flex justify-between mt-4 px-2">
        {months.map((month, index) => (
          <div key={month} className="text-sm text-gray-600 text-center">
            <div className="font-medium">{month}</div>
            <div className="text-xs text-gray-400">{data[index].toLocaleString()}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const PieChart: React.FC = () => {
  const data = [
    { label: 'Male', value: 57.2, color: '#3B82F6' },
    { label: 'Female', value: 42.8, color: '#EC4899' }
  ];

  let cumulativePercentage = 0;

  return (
    <div className="flex items-center justify-center space-x-8">
      <div className="relative">
        <svg width="200" height="200" viewBox="0 0 200 200">
          {data.map((item, index) => {
            const startAngle = (cumulativePercentage / 100) * 360;
            const endAngle = ((cumulativePercentage + item.value) / 100) * 360;
            cumulativePercentage += item.value;
            
            const startAngleRad = (startAngle - 90) * (Math.PI / 180);
            const endAngleRad = (endAngle - 90) * (Math.PI / 180);
            
            const largeArc = endAngle - startAngle > 180 ? 1 : 0;
            
            const x1 = 100 + 80 * Math.cos(startAngleRad);
            const y1 = 100 + 80 * Math.sin(startAngleRad);
            const x2 = 100 + 80 * Math.cos(endAngleRad);
            const y2 = 100 + 80 * Math.sin(endAngleRad);
            
            return (
              <path
                key={index}
                d={`M 100 100 L ${x1} ${y1} A 80 80 0 ${largeArc} 1 ${x2} ${y2} Z`}
                fill={item.color}
                className="hover:opacity-80 transition-opacity cursor-pointer"
              />
            );
          })}
        </svg>
      </div>
      
      <div className="space-y-3">
        {data.map((item, index) => (
          <div key={index} className="flex items-center space-x-3">
            <div 
              className="w-4 h-4 rounded"
              style={{ backgroundColor: item.color }}
            />
            <div>
              <div className="font-medium text-gray-900">{item.label}</div>
              <div className="text-sm text-gray-500">{item.value}%</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const Map: React.FC = () => {
  const states = [
    { name: 'Maharashtra', performance: 85, x: 300, y: 200 },
    { name: 'Karnataka', performance: 78, x: 280, y: 280 },
    { name: 'Tamil Nadu', performance: 82, x: 290, y: 320 },
    { name: 'Kerala', performance: 76, x: 270, y: 350 },
    { name: 'Gujarat', performance: 73, x: 240, y: 180 },
    { name: 'Rajasthan', performance: 68, x: 220, y: 150 },
    { name: 'Punjab', performance: 81, x: 200, y: 100 },
    { name: 'Haryana', performance: 79, x: 220, y: 120 },
    { name: 'Delhi', performance: 88, x: 230, y: 130 },
    { name: 'Uttar Pradesh', performance: 65, x: 260, y: 140 }
  ];

  const getColor = (performance: number) => {
    if (performance >= 80) return '#059669';
    if (performance >= 70) return '#D97706';
    return '#DC2626';
  };

  return (
    <div className="relative">
      <div className="bg-gray-100 rounded-lg p-6 h-96 relative overflow-hidden">
        <svg width="100%" height="100%" viewBox="0 0 500 400">
          {/* India outline (simplified) */}
          <path
            d="M 150 100 L 350 100 L 370 150 L 350 200 L 360 250 L 340 300 L 300 350 L 250 380 L 200 360 L 180 320 L 160 280 L 140 240 L 130 200 L 140 150 Z"
            fill="#F3F4F6"
            stroke="#D1D5DB"
            strokeWidth="2"
          />
          
          {states.map((state, index) => (
            <g key={index}>
              <circle
                cx={state.x}
                cy={state.y}
                r={state.performance / 5}
                fill={getColor(state.performance)}
                className="hover:opacity-80 transition-opacity cursor-pointer"
                opacity="0.8"
              />
              <text
                x={state.x}
                y={state.y - state.performance / 5 - 10}
                textAnchor="middle"
                className="text-xs font-medium fill-gray-700"
              >
                {state.name}
              </text>
              <text
                x={state.x}
                y={state.y + 4}
                textAnchor="middle"
                className="text-xs font-bold fill-white"
              >
                {state.performance}
              </text>
            </g>
          ))}
        </svg>
      </div>
      
      <div className="mt-4 flex items-center justify-center space-x-6">
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 rounded bg-red-600" />
          <span className="text-sm text-gray-600">Below 70</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 rounded bg-orange-600" />
          <span className="text-sm text-gray-600">70-79</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 rounded bg-green-600" />
          <span className="text-sm text-gray-600">80+</span>
        </div>
      </div>
    </div>
  );
};