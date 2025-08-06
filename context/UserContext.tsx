import React, { useState, createContext, useContext } from 'react';
// Define user types
interface UserGoal {
  id: string;
  title: string;
  category: string;
  progress: number;
  dueDate: string;
  description: string;
}
interface MoodEntry {
  date: string;
  mood: 'happy' | 'calm' | 'sad' | 'anxious' | 'angry';
  notes: string;
}
interface UserStyle {
  colors: string[];
  styleType: string;
  preferences: string[];
}
interface FinanceData {
  budget: number;
  spent: number;
  savings: number;
  categories: {
    name: string;
    amount: number;
    color: string;
  }[];
}
interface PersonalityTrait {
  name: string;
  score: number;
  color: string;
}
export interface User {
  name: string;
  dateOfBirth: string;
  age: number;
  avatar?: string;
  isDemo: boolean;
  personalityTraits: PersonalityTrait[];
  goals: UserGoal[];
  moodEntries: MoodEntry[];
  stylePreferences: UserStyle;
  financeData: FinanceData;
  completedAssessments: string[];
}
interface UserContextType {
  user: User | null;
  isLoggedIn: boolean;
  isDemo: boolean;
  login: () => void;
  logout: () => void;
  activateDemo: () => void;
  deactivateDemo: () => void;
}
// Create the context
export const UserContext = createContext<UserContextType>({
  user: null,
  isLoggedIn: false,
  isDemo: false,
  login: () => {},
  logout: () => {},
  activateDemo: () => {},
  deactivateDemo: () => {}
});
// Demo user data
const demoUser: User = {
  name: 'Guest',
  dateOfBirth: '2009-01-01',
  age: 15,
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=120&q=80',
  isDemo: true,
  personalityTraits: [{
    name: 'Creativity',
    score: 85,
    color: '#FF0000'
  }, {
    name: 'Empathy',
    score: 92,
    color: '#FF9900'
  }, {
    name: 'Analytical',
    score: 78,
    color: '#FFFF00'
  }, {
    name: 'Leadership',
    score: 65,
    color: '#00FF00'
  }, {
    name: 'Adaptability',
    score: 88,
    color: '#0099FF'
  }, {
    name: 'Resilience',
    score: 70,
    color: '#6633FF'
  }, {
    name: 'Communication',
    score: 82,
    color: '#FF0066'
  }],
  goals: [{
    id: '1',
    title: 'Improve study habits',
    category: 'education',
    progress: 65,
    dueDate: '2023-12-30',
    description: 'Develop better study routines to improve academic performance'
  }, {
    id: '2',
    title: 'Learn digital art',
    category: 'creativity',
    progress: 30,
    dueDate: '2023-11-15',
    description: 'Practice digital art techniques for 30 minutes daily'
  }, {
    id: '3',
    title: 'Daily mindfulness',
    category: 'wellbeing',
    progress: 45,
    dueDate: '2023-10-30',
    description: 'Practice mindfulness for 5 minutes each morning'
  }, {
    id: '4',
    title: 'Join a club at school',
    category: 'social',
    progress: 10,
    dueDate: '2023-09-15',
    description: 'Find and join a club related to my interests'
  }],
  moodEntries: [{
    date: '2023-08-01',
    mood: 'happy',
    notes: 'Had a great day with friends'
  }, {
    date: '2023-08-02',
    mood: 'calm',
    notes: 'Enjoyed reading my new book'
  }, {
    date: '2023-08-03',
    mood: 'anxious',
    notes: 'Worried about upcoming test'
  }, {
    date: '2023-08-04',
    mood: 'happy',
    notes: 'Aced my math quiz!'
  }, {
    date: '2023-08-05',
    mood: 'sad',
    notes: 'Missing my friend who moved away'
  }, {
    date: '2023-08-06',
    mood: 'calm',
    notes: 'Relaxing weekend at home'
  }, {
    date: '2023-08-07',
    mood: 'happy',
    notes: 'Started a new art project'
  }],
  stylePreferences: {
    colors: ['#9C27B0', '#3F51B5', '#2196F3', '#00BCD4'],
    styleType: 'Creative Casual',
    preferences: ['Comfortable', 'Expressive', 'Colorful', 'Unique']
  },
  financeData: {
    budget: 75,
    spent: 42,
    savings: 120,
    categories: [{
      name: 'Snacks',
      amount: 15,
      color: '#FF9900'
    }, {
      name: 'Books',
      amount: 12,
      color: '#0099FF'
    }, {
      name: 'Entertainment',
      amount: 8,
      color: '#FF0066'
    }, {
      name: 'Gifts',
      amount: 7,
      color: '#00FF00'
    }]
  },
  completedAssessments: ['personality', 'strengths']
};
// Provider component
export const UserProvider: React.FC<{
  children: ReactNode;
}> = ({
  children
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [isDemo, setIsDemo] = useState(false);
  const login = () => {
    // In a real app, this would authenticate with a backend
    // For now, just set a mock user
    setUser({
      name: 'Real User',
      dateOfBirth: '2000-01-01',
      age: 23,
      isDemo: false,
      personalityTraits: [],
      goals: [],
      moodEntries: [],
      stylePreferences: {
        colors: [],
        styleType: '',
        preferences: []
      },
      financeData: {
        budget: 0,
        spent: 0,
        savings: 0,
        categories: []
      },
      completedAssessments: []
    });
  };
  const logout = () => {
    setUser(null);
    setIsDemo(false);
  };
  const activateDemo = () => {
    setUser(demoUser);
    setIsDemo(true);
  };
  const deactivateDemo = () => {
    setUser(null);
    setIsDemo(false);
  };
  return <UserContext.Provider value={{
    user,
    isLoggedIn: !!user,
    isDemo,
    login,
    logout,
    activateDemo,
    deactivateDemo
  }}>
      {children}
    </UserContext.Provider>;
};
// Custom hook for using the context
export const useUser = () => useContext(UserContext);