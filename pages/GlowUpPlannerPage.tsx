import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TrendingUpIcon, PlusIcon, CalendarIcon, CheckCircleIcon, BarChart3Icon, ArrowRightIcon, EditIcon, TrashIcon } from 'lucide-react';
import { useUser } from '../context/UserContext';
export const GlowUpPlannerPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    user,
    isLoggedIn,
    activateDemo
  } = useUser();
  const [activeTab, setActiveTab] = useState('all');
  // Redirect to demo login if not logged in
  useEffect(() => {
    if (!isLoggedIn) {
      activateDemo();
    }
  }, [isLoggedIn, activateDemo]);
  if (!user) {
    return <div className="flex items-center justify-center h-screen">
        <div className="animate-spin w-10 h-10 border-4 border-celestial-gold border-opacity-50 rounded-full border-t-celestial-violet"></div>
      </div>;
  }
  // Filter goals based on active tab
  const filteredGoals = user.goals.filter(goal => {
    if (activeTab === 'all') return true;
    return goal.category === activeTab;
  });
  // Calculate overall progress
  const overallProgress = user.goals.length > 0 ? Math.round(user.goals.reduce((sum, goal) => sum + goal.progress, 0) / user.goals.length) : 0;
  const categoryIcons: Record<string, React.ReactNode> = {
    education: <BookIcon className="w-5 h-5" />,
    creativity: <PaintBrushIcon className="w-5 h-5" />,
    wellbeing: <HeartIcon className="w-5 h-5" />,
    social: <UsersIcon className="w-5 h-5" />
  };
  const categoryColors: Record<string, string> = {
    education: 'from-blue-500 to-indigo-600',
    creativity: 'from-rose-500 to-pink-600',
    wellbeing: 'from-green-500 to-emerald-600',
    social: 'from-amber-500 to-orange-600'
  };
  return <div className="celestial-container">
      {/* Header section */}
      <div className="mb-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold rainbow-text mb-2">
              Glow Up Planner
            </h1>
            <p className="text-celestial-stardust max-w-2xl">
              Set and track your personal growth goals across different
              dimensions of your life.
            </p>
          </div>
          <button className="mt-4 md:mt-0 px-5 py-2 rounded-full bg-celestial-purple text-white font-medium flex items-center gap-2 rainbow-shimmer hover-lift">
            <PlusIcon className="w-4 h-4" />
            New Goal
          </button>
        </div>
        {/* Progress overview */}
        <div className="glass-card p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-6 items-center">
            <div className="w-32 h-32 relative">
              <svg className="w-full h-full" viewBox="0 0 36 36">
                <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#444" strokeWidth="2" strokeDasharray="100, 100" className="stroke-celestial-midnight opacity-30" />
                <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="url(#gradient)" strokeWidth="2.5" strokeDasharray={`${overallProgress}, 100`} className="animate-pulse-slow" />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#7C3AED" />
                    <stop offset="100%" stopColor="#F59E0B" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <span className="text-3xl font-bold text-celestial-gold">
                    {overallProgress}%
                  </span>
                  <span className="block text-xs text-celestial-stardust">
                    Overall
                  </span>
                </div>
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-semibold text-celestial-moonlight mb-3">
                Your Growth Journey
              </h3>
              <p className="text-celestial-stardust mb-4">
                You're making great progress on your personal development goals,{' '}
                {user.name}!
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-3 rounded-lg bg-celestial-deep bg-opacity-20">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-celestial-stardust">
                      Goals
                    </span>
                    <span className="text-sm font-semibold text-celestial-moonlight">
                      {user.goals.length}
                    </span>
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-celestial-deep bg-opacity-20">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-celestial-stardust">
                      Completed
                    </span>
                    <span className="text-sm font-semibold text-celestial-moonlight">
                      {user.goals.filter(g => g.progress === 100).length}
                    </span>
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-celestial-deep bg-opacity-20">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-celestial-stardust">
                      In Progress
                    </span>
                    <span className="text-sm font-semibold text-celestial-moonlight">
                      {user.goals.filter(g => g.progress > 0 && g.progress < 100).length}
                    </span>
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-celestial-deep bg-opacity-20">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-celestial-stardust">
                      Not Started
                    </span>
                    <span className="text-sm font-semibold text-celestial-moonlight">
                      {user.goals.filter(g => g.progress === 0).length}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Goals section */}
      <div className="mb-12">
        {/* Category tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          <button onClick={() => setActiveTab('all')} className={`px-4 py-2 rounded-full text-sm font-medium ${activeTab === 'all' ? 'bg-celestial-purple text-white' : 'bg-celestial-deep bg-opacity-20 text-celestial-moonlight hover:bg-opacity-30'} transition-all`}>
            All Goals
          </button>
          {['education', 'creativity', 'wellbeing', 'social'].map(category => <button key={category} onClick={() => setActiveTab(category)} className={`px-4 py-2 rounded-full text-sm font-medium flex items-center ${activeTab === category ? 'bg-celestial-purple text-white' : 'bg-celestial-deep bg-opacity-20 text-celestial-moonlight hover:bg-opacity-30'} transition-all`}>
                {categoryIcons[category]}
                <span className="ml-1 capitalize">{category}</span>
              </button>)}
        </div>
        {/* Goals list */}
        <div className="space-y-4">
          {filteredGoals.map(goal => <div key={goal.id} className="glass-card p-6 hover:bg-celestial-midnight hover:bg-opacity-40 transition-all">
              <div className="flex flex-col md:flex-row md:items-center">
                <div className="flex-1 mb-4 md:mb-0">
                  <div className="flex items-center mb-2">
                    <div className={`p-2 rounded-lg bg-gradient-to-r ${categoryColors[goal.category]} mr-3`}>
                      {categoryIcons[goal.category]}
                    </div>
                    <h3 className="text-xl font-bold text-celestial-moonlight">
                      {goal.title}
                    </h3>
                  </div>
                  <p className="text-celestial-stardust mb-2">
                    {goal.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-2 py-1 rounded-full bg-celestial-deep bg-opacity-20 text-xs text-celestial-moonlight flex items-center">
                      <CalendarIcon className="w-3 h-3 mr-1" />
                      Due: {new Date(goal.dueDate).toLocaleDateString()}
                    </span>
                    <span className="px-2 py-1 rounded-full bg-celestial-deep bg-opacity-20 text-xs text-celestial-moonlight capitalize">
                      {goal.category}
                    </span>
                  </div>
                </div>
                <div className="flex flex-col md:items-end">
                  <div className="flex items-center mb-2">
                    <span className="text-celestial-gold mr-2">
                      {goal.progress}%
                    </span>
                    <div className="w-32 h-2 bg-celestial-midnight bg-opacity-40 rounded-full overflow-hidden">
                      <div className="h-full rounded-full transition-all duration-1000" style={{
                    width: `${goal.progress}%`,
                    background: `linear-gradient(to right, ${goal.category === 'education' ? '#3B82F6, #4F46E5' : goal.category === 'creativity' ? '#EC4899, #DB2777' : goal.category === 'wellbeing' ? '#10B981, #059669' : '#F59E0B, #EA580C'})`
                  }}></div>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button className="p-2 rounded-full bg-celestial-deep bg-opacity-20 hover:bg-opacity-40 text-celestial-moonlight transition-all">
                      <EditIcon className="w-4 h-4" />
                    </button>
                    <button className="p-2 rounded-full bg-celestial-deep bg-opacity-20 hover:bg-opacity-40 text-celestial-moonlight transition-all">
                      <TrashIcon className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>)}
          {filteredGoals.length === 0 && <div className="text-center py-12">
              <div className="mb-4">
                <TrendingUpIcon className="w-12 h-12 text-celestial-deep mx-auto" />
              </div>
              <h3 className="text-xl font-semibold text-celestial-moonlight mb-2">
                No goals in this category
              </h3>
              <p className="text-celestial-stardust mb-6">
                Create your first goal to start tracking your progress
              </p>
              <button className="px-5 py-2 rounded-full bg-celestial-purple text-white font-medium flex items-center gap-2 mx-auto">
                <PlusIcon className="w-4 h-4" />
                Add New Goal
              </button>
            </div>}
        </div>
      </div>
      {/* Recommendations section */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold mb-6 text-celestial-moonlight">
          Recommended Goals
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="glass-card p-6 hover-lift">
            <div className="p-3 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 inline-block mb-4">
              <BookIcon className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-2 text-celestial-moonlight">
              Learn a New Language
            </h3>
            <p className="text-celestial-stardust text-sm mb-4">
              Based on your creativity score, you'd excel at learning a new
              language. Start with 15 minutes daily.
            </p>
            <button className="text-sm text-celestial-gold flex items-center hover:underline">
              Add to Goals <PlusIcon className="w-4 h-4 ml-1" />
            </button>
          </div>
          <div className="glass-card p-6 hover-lift">
            <div className="p-3 rounded-lg bg-gradient-to-r from-green-500 to-emerald-600 inline-block mb-4">
              <HeartIcon className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-2 text-celestial-moonlight">
              Morning Meditation
            </h3>
            <p className="text-celestial-stardust text-sm mb-4">
              Develop emotional resilience with a 5-minute morning meditation
              practice.
            </p>
            <button className="text-sm text-celestial-gold flex items-center hover:underline">
              Add to Goals <PlusIcon className="w-4 h-4 ml-1" />
            </button>
          </div>
          <div className="glass-card p-6 hover-lift">
            <div className="p-3 rounded-lg bg-gradient-to-r from-amber-500 to-orange-600 inline-block mb-4">
              <UsersIcon className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-2 text-celestial-moonlight">
              Join a Club
            </h3>
            <p className="text-celestial-stardust text-sm mb-4">
              Enhance your social skills by joining a club or group related to
              your interests.
            </p>
            <button className="text-sm text-celestial-gold flex items-center hover:underline">
              Add to Goals <PlusIcon className="w-4 h-4 ml-1" />
            </button>
          </div>
        </div>
      </div>
      {/* Integration with other modules */}
      <h2 className="text-2xl font-bold mb-6 text-celestial-moonlight">
        Connect With Other Modules
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 hover-bg-celestial-midnight hover:bg-opacity-40 transition-all group" onClick={() => navigate('/self-discovery')}>
          <div className="p-3 rounded-lg bg-celestial-deep bg-opacity-40 inline-block mb-4 group-hover:rainbow-glow transition-all">
            <StarIcon className="w-6 h-6 text-celestial-violet" />
          </div>
          <h3 className="text-xl font-bold mb-2 text-celestial-moonlight">
            Self Discovery
          </h3>
          <p className="text-celestial-stardust text-sm mb-4">
            Use your personality insights to set more aligned goals.
          </p>
          <button className="text-sm text-celestial-gold flex items-center hover:underline">
            Connect <ArrowRightIcon className="w-4 h-4 ml-1" />
          </button>
        </div>
        <div className="glass-card p-6 hover-bg-celestial-midnight hover:bg-opacity-40 transition-all group" onClick={() => navigate('/mind-mood')}>
          <div className="p-3 rounded-lg bg-celestial-deep bg-opacity-40 inline-block mb-4 group-hover:rainbow-glow transition-all">
            <BookOpenIcon className="w-6 h-6 text-celestial-violet" />
          </div>
          <h3 className="text-xl font-bold mb-2 text-celestial-moonlight">
            Mind & Mood
          </h3>
          <p className="text-celestial-stardust text-sm mb-4">
            Track how your mood correlates with your goal progress.
          </p>
          <button className="text-sm text-celestial-gold flex items-center hover:underline">
            Connect <ArrowRightIcon className="w-4 h-4 ml-1" />
          </button>
        </div>
        <div className="glass-card p-6 hover-bg-celestial-midnight hover:bg-opacity-40 transition-all group" onClick={() => navigate('/lab')}>
          <div className="p-3 rounded-lg bg-celestial-deep bg-opacity-40 inline-block mb-4 group-hover:rainbow-glow transition-all">
            <MessageSquareIcon className="w-6 h-6 text-celestial-violet" />
          </div>
          <h3 className="text-xl font-bold mb-2 text-celestial-moonlight">
            LUNAVÉA Lab
          </h3>
          <p className="text-celestial-stardust text-sm mb-4">
            Get expert advice on how to achieve your goals faster.
          </p>
          <button className="text-sm text-celestial-gold flex items-center hover:underline">
            Connect <ArrowRightIcon className="w-4 h-4 ml-1" />
          </button>
        </div>
      </div>
    </div>;
};
// Helper icon components
const BookIcon: React.FC<{
  className?: string;
}> = ({
  className
}) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
  </svg>;
const PaintBrushIcon: React.FC<{
  className?: string;
}> = ({
  className
}) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M18.37 2.63 14 7l-1.59-1.59a2 2 0 0 0-2.82 0L8 7l9 9 1.59-1.59a2 2 0 0 0 0-2.82L17 10l4.37-4.37a2.12 2.12 0 1 0-3-3Z"></path>
    <path d="M9 8c-2 3-4 3.5-7 4l8 10c2-1 6-5 6-7"></path>
    <path d="M14.5 17.5 4.5 15"></path>
  </svg>;
const HeartIcon: React.FC<{
  className?: string;
}> = ({
  className
}) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>
  </svg>;
const UsersIcon: React.FC<{
  className?: string;
}> = ({
  className
}) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
    <circle cx="9" cy="7" r="4"></circle>
    <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
  </svg>;
const StarIcon: React.FC<{
  className?: string;
}> = ({
  className
}) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
  </svg>;
const BookOpenIcon: React.FC<{
  className?: string;
}> = ({
  className
}) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
  </svg>;
const MessageSquareIcon: React.FC<{
  className?: string;
}> = ({
  className
}) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
  </svg>;