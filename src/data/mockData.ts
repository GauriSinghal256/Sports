export const states = [
  'Maharashtra', 'Karnataka', 'Tamil Nadu', 'Kerala', 'Gujarat', 
  'Rajasthan', 'Punjab', 'Haryana', 'Delhi', 'Uttar Pradesh',
  'West Bengal', 'Odisha', 'Andhra Pradesh', 'Telangana', 'Madhya Pradesh'
];

export const sports = [
  'Cricket', 'Football', 'Basketball', 'Hockey', 'Athletics', 
  'Tennis', 'Badminton', 'Swimming', 'Boxing', 'Wrestling',
  'Volleyball', 'Table Tennis', 'Shooting', 'Archery', 'Weightlifting'
];

export const mockAthletes = [
  {
    id: 'ATH-001',
    name: 'Raj Kumar Singh',
    age: 22,
    gender: 'Male',
    sport: 'Cricket',
    state: 'Maharashtra',
    performanceScore: 87,
    status: 'Active',
    isParaAthlete: false
  },
  {
    id: 'ATH-002',
    name: 'Priya Sharma',
    age: 19,
    gender: 'Female',
    sport: 'Badminton',
    state: 'Karnataka',
    performanceScore: 92,
    status: 'Active',
    isParaAthlete: false
  },
  {
    id: 'ATH-003',
    name: 'Mohammed Ali',
    age: 24,
    gender: 'Male',
    sport: 'Boxing',
    state: 'Kerala',
    performanceScore: 85,
    status: 'Under Review',
    isParaAthlete: false
  },
  {
    id: 'ATH-004',
    name: 'Anjali Patel',
    age: 21,
    gender: 'Female',
    sport: 'Athletics',
    state: 'Gujarat',
    performanceScore: 78,
    status: 'Active',
    isParaAthlete: true
  },
  {
    id: 'ATH-005',
    name: 'Suresh Kumar',
    age: 26,
    gender: 'Male',
    sport: 'Hockey',
    state: 'Punjab',
    performanceScore: 81,
    status: 'Active',
    isParaAthlete: false
  },
  {
    id: 'ATH-006',
    name: 'Deepika Singh',
    age: 20,
    gender: 'Female',
    sport: 'Shooting',
    state: 'Haryana',
    performanceScore: 89,
    status: 'Active',
    isParaAthlete: false
  },
  {
    id: 'ATH-007',
    name: 'Vikram Reddy',
    age: 23,
    gender: 'Male',
    sport: 'Swimming',
    state: 'Telangana',
    performanceScore: 76,
    status: 'Inactive',
    isParaAthlete: false
  },
  {
    id: 'ATH-008',
    name: 'Kavita Devi',
    age: 25,
    gender: 'Female',
    sport: 'Wrestling',
    state: 'Delhi',
    performanceScore: 94,
    status: 'Active',
    isParaAthlete: false
  },
  {
    id: 'ATH-009',
    name: 'Amit Verma',
    age: 22,
    gender: 'Male',
    sport: 'Tennis',
    state: 'Uttar Pradesh',
    performanceScore: 73,
    status: 'Under Review',
    isParaAthlete: false
  },
  {
    id: 'ATH-010',
    name: 'Rashida Khan',
    age: 21,
    gender: 'Female',
    sport: 'Table Tennis',
    state: 'West Bengal',
    performanceScore: 86,
    status: 'Active',
    isParaAthlete: true
  }
];

export const mockData = {
  totalAthletes: 2847293,
  activeAssessments: 15847,
  pendingReviews: 3421,
  femaleParticipation: 42.8,
  paraAthletes: 18429,
  states,
  sports,
  athletes: mockAthletes
};