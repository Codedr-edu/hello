import React, { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User as UserIcon, Calendar, BarChart3, TrendingUp, Star, BookOpen, Smile, ArrowRight, Zap, CheckCircle2 } from 'lucide-react';
import { useUser } from '../context/UserContext';
export const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    user,
    isLoggedIn,
    activateDemo
  } = useUser();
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
  // Calculate age from birthdate
  const birthDate = new Date(user.dateOfBirth);
  const today = new Date();
  const age = today.getFullYear() - birthDate.getFullYear();
  // Format date for display
  const formattedBirthDate = birthDate.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });
  return <div className="celestial-container">
      {/* Demo mode banner */}
      {user.isDemo && <div className="mb-8 p-4 rounded-lg bg-celestial-deep bg-opacity-20 border border-celestial-gold border-opacity-30">
          <div className="flex items-center">
            <Zap className="w-5 h-5 text-celestial-gold mr-2" />
            <p className="text-celestial-moonlight">
              <span className="font-semibold">Demo Mode Active:</span> You're
              exploring LUNAVÉA as Guest (Age: {age})
            </p>
          </div>
        </div>}
      {/* User profile header */}
      <div className="mb-12 flex flex-col md:flex-row items-center md:items-start gap-8">
        <div className="w-32 h-32 rounded-full overflow-hidden bg-celestial-deep bg-opacity-30 flex-shrink-0 border-2 border-celestial-gold border-opacity-30 rainbow-glow">
          {user.avatar ? <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center">
              <UserIcon className="w-16 h-16 text-celestial-moonlight opacity-70" />
            </div>}
        </div>
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-3xl md:text-4xl font-bold mb-2 rainbow-text">
            {user.name}'s Universe
          </h1>
          <div className="flex flex-wrap gap-4 mb-4 justify-center md:justify-start">
            <span className="px-3 py-1 rounded-full bg-celestial-deep bg-opacity-30 text-sm text-celestial-moonlight flex items-center">
              <Calendar className="w-4 h-4 mr-1" />
              Born: {formattedBirthDate}
            </span>
            <span className="px-3 py-1 rounded-full bg-celestial-deep bg-opacity-30 text-sm text-celestial-moonlight flex items-center">
              <Star className="w-4 h-4 mr-1" />
              Age: {age}
            </span>
            <span className="px-3 py-1 rounded-full bg-celestial-deep bg-opacity-30 text-sm text-celestial-moonlight flex items-center">
              <CheckCircle2 className="w-4 h-4 mr-1" />
              Assessments: {user.completedAssessments.length}
            </span>
          </div>
          <p className="text-celestial-stardust mb-6 max-w-2xl">
            Welcome back to your personal growth journey! Your celestial
            dashboard shows your progress across all dimensions of
            self-development.
          </p>
          <div className="flex flex-wrap gap-3 justify-center md:justify-start">
            <Link to="/self-discovery" className="px-4 py-2 rounded-full bg-celestial-purple text-white font-medium flex items-center gap-2 hover:bg-opacity-90 transition-all">
              Personality Profile
            </Link>
            <Link to="/glow-up-planner" className="px-4 py-2 rounded-full border border-celestial-moonlight bg-transparent backdrop-blur-sm text-celestial-moonlight font-medium flex items-center gap-2 hover:bg-celestial-moonlight hover:bg-opacity-10 transition-all">
              Growth Plan
            </Link>
          </div>
        </div>
      </div>
      {/* Dashboard grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {/* Personality traits summary */}
        <div className="glass-card p-6">
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-xl font-bold text-celestial-moonlight">
              Personality Traits
            </h3>
            <Link to="/self-discovery" className="text-celestial-gold hover:underline text-sm flex items-center">
              View Full Profile <ArrowRight className="w-3 h-3 ml-1" />
            </Link>
          </div>
          <div className="space-y-3">
            {user.personalityTraits.slice(0, 4).map(trait => <div key={trait.name} className="flex items-center">
                <div className="w-3 h-3 rounded-full mr-2" style={{
              backgroundColor: trait.color
            }}></div>
                <span className="text-celestial-moonlight flex-1">
                  {trait.name}
                </span>
                <span className="text-celestial-gold">{trait.score}%</span>
              </div>)}
          </div>
          <div className="mt-4 pt-4 border-t border-celestial-deep border-opacity-30">
            <div className="flex justify-between items-center">
              <span className="text-sm text-celestial-stardust">
                Top strength
              </span>
              <span className="text-sm font-semibold text-celestial-moonlight">
                Empathy
              </span>
            </div>
          </div>
        </div>
        {/* Goals progress */}
        <div className="glass-card p-6">
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-xl font-bold text-celestial-moonlight">
              Goal Progress
            </h3>
            <Link to="/glow-up-planner" className="text-celestial-gold hover:underline text-sm flex items-center">
              View All Goals <ArrowRight className="w-3 h-3 ml-1" />
            </Link>
          </div>
          <div className="space-y-4">
            {user.goals.slice(0, 2).map(goal => <div key={goal.id}>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-celestial-moonlight">{goal.title}</span>
                  <span className="text-celestial-gold">{goal.progress}%</span>
                </div>
                <div className="h-2 bg-celestial-midnight bg-opacity-40 rounded-full overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-1000" style={{
                width: `${goal.progress}%`,
                background: 'linear-gradient(to right, #7C3AED, #F59E0B)'
              }}></div>
                </div>
              </div>)}
          </div>
          <div className="mt-4 pt-4 border-t border-celestial-deep border-opacity-30">
            <div className="flex justify-between items-center">
              <span className="text-sm text-celestial-stardust">
                Active goals
              </span>
              <span className="text-sm font-semibold text-celestial-moonlight">
                {user.goals.length}
              </span>
            </div>
          </div>
        </div>
        {/* Mood tracking */}
        <div className="glass-card p-6">
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-xl font-bold text-celestial-moonlight">
              Recent Moods
            </h3>
            <Link to="/mind-mood" className="text-celestial-gold hover:underline text-sm flex items-center">
              View All <ArrowRight className="w-3 h-3 ml-1" />
            </Link>
          </div>
          <div className="flex justify-between mb-4">
            {user.moodEntries.slice(-5).map((entry, index) => {
            let bgColor = '';
            switch (entry.mood) {
              case 'happy':
                bgColor = '#FFD700';
                break;
              case 'calm':
                bgColor = '#90EE90';
                break;
              case 'sad':
                bgColor = '#6495ED';
                break;
              case 'anxious':
                bgColor = '#FFA07A';
                break;
              case 'angry':
                bgColor = '#FF6347';
                break;
              default:
                bgColor = '#D8BFD8';
            }
            return <div key={index} className="flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full mb-1 flex items-center justify-center" style={{
                backgroundColor: bgColor
              }}>
                    <Smile className="w-5 h-5 text-celestial-night" />
                  </div>
                  <span className="text-xs text-celestial-stardust capitalize">
                    {entry.mood}
                  </span>
                </div>;
          })}
          </div>
          <div className="mt-4 pt-4 border-t border-celestial-deep border-opacity-30">
            <div className="flex justify-between items-center">
              <span className="text-sm text-celestial-stardust">
                Dominant mood
              </span>
              <span className="text-sm font-semibold text-celestial-moonlight">
                Happy
              </span>
            </div>
          </div>
        </div>
      </div>
      {/* Module quick access */}
      <h2 className="text-2xl font-bold mb-6 text-celestial-moonlight">
        Continue Your Journey
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Link to="/self-discovery" className="p-4 rounded-lg bg-celestial-deep bg-opacity-20 border border-celestial-deep border-opacity-30 hover:bg-opacity-30 transition-all flex items-center">
          <div className="p-2 rounded-lg bg-celestial-deep bg-opacity-30 mr-3">
            <Star className="w-5 h-5 text-celestial-gold" />
          </div>
          <div>
            <h4 className="font-semibold text-celestial-moonlight">
              Self Discovery
            </h4>
            <p className="text-xs text-celestial-stardust">
              Explore your traits
            </p>
          </div>
        </Link>
        <Link to="/glow-up-planner" className="p-4 rounded-lg bg-celestial-deep bg-opacity-20 border border-celestial-deep border-opacity-30 hover:bg-opacity-30 transition-all flex items-center">
          <div className="p-2 rounded-lg bg-celestial-deep bg-opacity-30 mr-3">
            <TrendingUp className="w-5 h-5 text-celestial-gold" />
          </div>
          <div>
            <h4 className="font-semibold text-celestial-moonlight">
              Glow Up Planner
            </h4>
            <p className="text-xs text-celestial-stardust">Set & track goals</p>
          </div>
        </Link>
        <Link to="/mind-mood" className="p-4 rounded-lg bg-celestial-deep bg-opacity-20 border border-celestial-deep border-opacity-30 hover:bg-opacity-30 transition-all flex items-center">
          <div className="p-2 rounded-lg bg-celestial-deep bg-opacity-30 mr-3">
            <BookOpen className="w-5 h-5 text-celestial-gold" />
          </div>
          <div>
            <h4 className="font-semibold text-celestial-moonlight">
              Mind & Mood
            </h4>
            <p className="text-xs text-celestial-stardust">
              Track your emotions
            </p>
          </div>
        </Link>
        <Link to="/style-self-care" className="p-4 rounded-lg bg-celestial-deep bg-opacity-20 border border-celestial-deep border-opacity-30 hover:bg-opacity-30 transition-all flex items-center">
          <div className="p-2 rounded-lg bg-celestial-deep bg-opacity-30 mr-3">
            <BarChart3 className="w-5 h-5 text-celestial-gold" />
          </div>
          <div>
            <h4 className="font-semibold text-celestial-moonlight">
              Style & Self-care
            </h4>
            <p className="text-xs text-celestial-stardust">
              Discover your style
            </p>
          </div>
        </Link>
      </div>
    </div>;
};