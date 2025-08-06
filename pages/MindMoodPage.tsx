import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Smile, Calendar, PlusCircle, BookOpen, ArrowRight, Moon, Sun, CloudRain, Wind, BookOpenCheck } from 'lucide-react';
import { useUser } from '../context/UserContext';
export const MindMoodPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    user,
    isLoggedIn,
    activateDemo
  } = useUser();
  const [activeTab, setActiveTab] = useState('mood');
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
  // Get current date for mood tracking
  const today = new Date();
  const dateString = today.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  // Mood data for visualization
  const moodCounts = user.moodEntries.reduce((acc: Record<string, number>, entry) => {
    acc[entry.mood] = (acc[entry.mood] || 0) + 1;
    return acc;
  }, {});
  const moodColors: Record<string, string> = {
    happy: '#FFD700',
    calm: '#90EE90',
    sad: '#6495ED',
    anxious: '#FFA07A',
    angry: '#FF6347'
  };
  const moodIcons: Record<string, React.ReactNode> = {
    happy: <Smile className="w-5 h-5" />,
    calm: <Moon className="w-5 h-5" />,
    sad: <CloudRain className="w-5 h-5" />,
    anxious: <Wind className="w-5 h-5" />,
    angry: <Sun className="w-5 h-5" />
  };
  // Sample meditation data
  const meditations = [{
    id: 1,
    title: 'Morning Calm',
    duration: '5 min',
    category: 'Focus',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=300&q=80'
  }, {
    id: 2,
    title: 'Stress Relief',
    duration: '10 min',
    category: 'Anxiety',
    image: 'https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=300&q=80'
  }, {
    id: 3,
    title: 'Sleep Well',
    duration: '15 min',
    category: 'Sleep',
    image: 'https://images.unsplash.com/photo-1515894274780-af5d6ecb5cc3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=300&q=80'
  }];
  // Sample journal prompts
  const journalPrompts = ['What made you smile today?', "What's one challenge you faced and how did you handle it?", "List three things you're grateful for today.", 'How did you practice self-care today?', "What's something new you learned today?"];
  return <div className="celestial-container">
      {/* Header section */}
      <div className="mb-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold rainbow-text mb-2">
              Mind & Mood
            </h1>
            <p className="text-celestial-stardust max-w-2xl">
              Track your emotions, journal your thoughts, and access meditations
              tailored to your needs.
            </p>
          </div>
        </div>
        {/* Date and new entry */}
        <div className="glass-card p-6 mb-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center mb-4 md:mb-0">
              <Calendar className="w-6 h-6 text-celestial-gold mr-3" />
              <div>
                <span className="text-celestial-stardust text-sm">Today</span>
                <h3 className="text-xl font-semibold text-celestial-moonlight">
                  {dateString}
                </h3>
              </div>
            </div>
            <button className="px-5 py-2 rounded-full bg-celestial-purple text-white font-medium flex items-center gap-2 rainbow-shimmer hover-lift">
              <PlusCircle className="w-4 h-4" />
              New Entry
            </button>
          </div>
        </div>
        {/* Tab navigation */}
        <div className="flex border-b border-celestial-deep border-opacity-30 mb-8">
          <button onClick={() => setActiveTab('mood')} className={`px-6 py-3 font-medium ${activeTab === 'mood' ? 'text-celestial-gold border-b-2 border-celestial-gold' : 'text-celestial-moonlight hover:text-celestial-gold'}`}>
            Mood Tracker
          </button>
          <button onClick={() => setActiveTab('journal')} className={`px-6 py-3 font-medium ${activeTab === 'journal' ? 'text-celestial-gold border-b-2 border-celestial-gold' : 'text-celestial-moonlight hover:text-celestial-gold'}`}>
            Journal
          </button>
          <button onClick={() => setActiveTab('meditate')} className={`px-6 py-3 font-medium ${activeTab === 'meditate' ? 'text-celestial-gold border-b-2 border-celestial-gold' : 'text-celestial-moonlight hover:text-celestial-gold'}`}>
            Meditations
          </button>
        </div>
      </div>
      {/* Tab content */}
      {activeTab === 'mood' && <div className="mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            {/* Mood chart */}
            <div className="glass-card p-6">
              <h3 className="text-xl font-bold mb-6 text-celestial-moonlight">
                Your Mood Patterns
              </h3>
              <div className="space-y-4">
                {Object.entries(moodCounts).map(([mood, count]) => <div key={mood} className="flex items-center">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center mr-3" style={{
                backgroundColor: moodColors[mood] || '#D8BFD8'
              }}>
                      {moodIcons[mood]}
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between mb-1">
                        <span className="text-celestial-moonlight capitalize">
                          {mood}
                        </span>
                        <span className="text-celestial-gold">
                          {count} days
                        </span>
                      </div>
                      <div className="h-2 bg-celestial-midnight bg-opacity-40 rounded-full overflow-hidden">
                        <div className="h-full rounded-full transition-all duration-1000" style={{
                    width: `${count / user.moodEntries.length * 100}%`,
                    backgroundColor: moodColors[mood] || '#D8BFD8'
                  }}></div>
                      </div>
                    </div>
                  </div>)}
              </div>
              <div className="mt-6 pt-4 border-t border-celestial-deep border-opacity-30">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-celestial-stardust">
                    Dominant mood
                  </span>
                  <span className="text-sm font-semibold text-celestial-moonlight capitalize">
                    {Object.entries(moodCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'None'}
                  </span>
                </div>
              </div>
            </div>
            {/* Mood calendar */}
            <div className="glass-card p-6">
              <h3 className="text-xl font-bold mb-6 text-celestial-moonlight">
                Recent Moods
              </h3>
              <div className="grid grid-cols-7 gap-2 mb-2 text-center">
                {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, i) => <div key={i} className="text-xs text-celestial-stardust font-medium">
                    {day}
                  </div>)}
              </div>
              <div className="grid grid-cols-7 gap-2">
                {Array.from({
              length: 35
            }).map((_, i) => {
              const dayIndex = i - 3; // Offset to start on a Sunday
              const isToday = dayIndex === today.getDate() - 1;
              const hasMood = user.moodEntries.some(entry => {
                const entryDate = new Date(entry.date);
                return entryDate.getDate() === dayIndex + 1 && entryDate.getMonth() === today.getMonth() && entryDate.getFullYear() === today.getFullYear();
              });
              const mood = user.moodEntries.find(entry => {
                const entryDate = new Date(entry.date);
                return entryDate.getDate() === dayIndex + 1 && entryDate.getMonth() === today.getMonth() && entryDate.getFullYear() === today.getFullYear();
              })?.mood;
              return <div key={i} className={`aspect-square rounded-full flex items-center justify-center text-xs ${dayIndex < 0 || dayIndex >= 31 ? 'invisible' : isToday ? 'border-2 border-celestial-gold' : ''}`} style={{
                backgroundColor: hasMood ? moodColors[mood || ''] : 'transparent',
                opacity: hasMood ? 1 : 0.3
              }}>
                      {dayIndex + 1}
                    </div>;
            })}
              </div>
              <div className="mt-6 pt-4 border-t border-celestial-deep border-opacity-30">
                <button className="text-sm text-celestial-gold flex items-center hover:underline">
                  View Full History <ArrowRight className="w-3 h-3 ml-1" />
                </button>
              </div>
            </div>
          </div>
          {/* Today's mood entry */}
          <div className="glass-card p-6">
            <h3 className="text-xl font-bold mb-6 text-celestial-moonlight">
              How are you feeling today?
            </h3>
            <div className="grid grid-cols-5 gap-4 mb-6">
              {['happy', 'calm', 'sad', 'anxious', 'angry'].map(mood => <button key={mood} className="flex flex-col items-center p-4 rounded-lg bg-celestial-deep bg-opacity-20 hover:bg-opacity-40 transition-all">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center mb-2" style={{
              backgroundColor: moodColors[mood]
            }}>
                    {moodIcons[mood]}
                  </div>
                  <span className="text-celestial-moonlight capitalize">
                    {mood}
                  </span>
                </button>)}
            </div>
            <div className="mb-6">
              <label className="block text-celestial-moonlight mb-2">
                Add a note
              </label>
              <textarea className="w-full p-3 rounded-lg bg-celestial-deep bg-opacity-20 text-celestial-moonlight placeholder-celestial-stardust border border-celestial-deep border-opacity-30 focus:outline-none focus:border-celestial-gold" placeholder="How are you feeling today? What happened?" rows={4}></textarea>
            </div>
            <button className="px-5 py-2 rounded-full bg-celestial-purple text-white font-medium">
              Save Entry
            </button>
          </div>
        </div>}
      {activeTab === 'journal' && <div className="mb-12">
          {/* Journal entries */}
          <div className="glass-card p-6 mb-8">
            <h3 className="text-xl font-bold mb-6 text-celestial-moonlight">
              Your Journal
            </h3>
            <div className="space-y-6">
              {user.moodEntries.slice(0, 3).map((entry, i) => <div key={i} className="p-4 rounded-lg bg-celestial-deep bg-opacity-20 hover:bg-opacity-30 transition-all">
                  <div className="flex justify-between items-center mb-2">
                    <div className="flex items-center">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center mr-3" style={{
                  backgroundColor: moodColors[entry.mood] || '#D8BFD8'
                }}>
                        {moodIcons[entry.mood]}
                      </div>
                      <span className="text-celestial-moonlight font-medium capitalize">
                        {entry.mood}
                      </span>
                    </div>
                    <span className="text-celestial-stardust text-sm">
                      {new Date(entry.date).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-celestial-stardust">{entry.notes}</p>
                </div>)}
            </div>
            <div className="mt-6 pt-4 border-t border-celestial-deep border-opacity-30">
              <button className="text-sm text-celestial-gold flex items-center hover:underline">
                View All Entries <ArrowRight className="w-3 h-3 ml-1" />
              </button>
            </div>
          </div>
          {/* Journal prompts */}
          <div className="glass-card p-6">
            <h3 className="text-xl font-bold mb-6 text-celestial-moonlight">
              Journal Prompts
            </h3>
            <div className="space-y-4">
              {journalPrompts.map((prompt, i) => <div key={i} className="p-4 rounded-lg bg-celestial-deep bg-opacity-20 hover:bg-opacity-30 transition-all flex items-center">
                  <BookOpenCheck className="w-5 h-5 text-celestial-gold mr-3 flex-shrink-0" />
                  <p className="text-celestial-moonlight">{prompt}</p>
                </div>)}
            </div>
            <div className="mt-6">
              <button className="px-5 py-2 rounded-full bg-celestial-purple text-white font-medium flex items-center gap-2">
                <PlusCircle className="w-4 h-4" />
                New Journal Entry
              </button>
            </div>
          </div>
        </div>}
      {activeTab === 'meditate' && <div className="mb-12">
          {/* Featured meditation */}
          <div className="glass-card p-6 mb-8 overflow-hidden relative">
            <div className="flex flex-col md:flex-row">
              <div className="md:w-1/2 mb-6 md:mb-0 md:pr-8">
                <h3 className="text-xl font-bold mb-2 text-celestial-moonlight">
                  Daily Recommendation
                </h3>
                <p className="text-celestial-stardust mb-6">
                  Based on your mood patterns, we recommend this meditation to
                  help balance your emotions.
                </p>
                <h4 className="text-2xl font-bold mb-2 rainbow-text">
                  Calm Mind, Open Heart
                </h4>
                <div className="flex items-center mb-4">
                  <Moon className="w-5 h-5 text-celestial-gold mr-2" />
                  <span className="text-celestial-moonlight">10 minutes</span>
                </div>
                <p className="text-celestial-stardust mb-6">
                  This guided meditation helps you release anxiety and find your
                  center through mindful breathing techniques.
                </p>
                <button className="px-6 py-3 rounded-full bg-celestial-purple text-white font-medium flex items-center gap-2 rainbow-shimmer hover-lift">
                  Begin Meditation
                </button>
              </div>
              <div className="md:w-1/2 h-64 md:h-auto relative rounded-lg overflow-hidden">
                <img src="https://images.unsplash.com/photo-1519834785169-98be25ec3f84?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80" alt="Meditation" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-celestial-night to-transparent opacity-60"></div>
              </div>
            </div>
          </div>
          {/* Meditation library */}
          <h3 className="text-xl font-bold mb-6 text-celestial-moonlight">
            Meditation Library
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {meditations.map(meditation => <div key={meditation.id} className="glass-card overflow-hidden hover-lift">
                <div className="h-40 relative">
                  <img src={meditation.image} alt={meditation.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-celestial-night to-transparent opacity-60"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <span className="px-2 py-1 rounded-full bg-celestial-deep bg-opacity-60 text-xs text-celestial-moonlight">
                      {meditation.category}
                    </span>
                  </div>
                </div>
                <div className="p-4">
                  <h4 className="text-lg font-semibold mb-1 text-celestial-moonlight">
                    {meditation.title}
                  </h4>
                  <div className="flex items-center mb-3">
                    <Moon className="w-4 h-4 text-celestial-gold mr-2" />
                    <span className="text-celestial-stardust text-sm">
                      {meditation.duration}
                    </span>
                  </div>
                  <button className="text-celestial-gold text-sm hover:underline flex items-center">
                    Start <ArrowRight className="w-3 h-3 ml-1" />
                  </button>
                </div>
              </div>)}
          </div>
        </div>}
      {/* Recommendations section */}
      <h2 className="text-2xl font-bold mb-6 text-celestial-moonlight">
        Connect With Other Modules
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 hover-bg-celestial-midnight hover:bg-opacity-40 transition-all group" onClick={() => navigate('/self-discovery')}>
          <div className="p-3 rounded-lg bg-celestial-deep bg-opacity-40 inline-block mb-4 group-hover:rainbow-glow transition-all">
            <BookOpen className="w-6 h-6 text-celestial-violet" />
          </div>
          <h3 className="text-xl font-bold mb-2 text-celestial-moonlight">
            Self Discovery
          </h3>
          <p className="text-celestial-stardust text-sm mb-4">
            See how your personality traits influence your emotional patterns.
          </p>
          <button className="text-sm text-celestial-gold flex items-center hover:underline">
            Connect <ArrowRight className="w-4 h-4 ml-1" />
          </button>
        </div>
        <div className="glass-card p-6 hover-bg-celestial-midnight hover:bg-opacity-40 transition-all group" onClick={() => navigate('/glow-up-planner')}>
          <div className="p-3 rounded-lg bg-celestial-deep bg-opacity-40 inline-block mb-4 group-hover:rainbow-glow transition-all">
            <Calendar className="w-6 h-6 text-celestial-violet" />
          </div>
          <h3 className="text-xl font-bold mb-2 text-celestial-moonlight">
            Glow Up Planner
          </h3>
          <p className="text-celestial-stardust text-sm mb-4">
            Set mindfulness goals to improve your emotional wellbeing.
          </p>
          <button className="text-sm text-celestial-gold flex items-center hover:underline">
            Connect <ArrowRight className="w-4 h-4 ml-1" />
          </button>
        </div>
        <div className="glass-card p-6 hover-bg-celestial-midnight hover:bg-opacity-40 transition-all group" onClick={() => navigate('/lab')}>
          <div className="p-3 rounded-lg bg-celestial-deep bg-opacity-40 inline-block mb-4 group-hover:rainbow-glow transition-all">
            <Smile className="w-6 h-6 text-celestial-violet" />
          </div>
          <h3 className="text-xl font-bold mb-2 text-celestial-moonlight">
            LUNAVÉA Lab
          </h3>
          <p className="text-celestial-stardust text-sm mb-4">
            Get personalized advice on improving your mental wellbeing.
          </p>
          <button className="text-sm text-celestial-gold flex items-center hover:underline">
            Connect <ArrowRight className="w-4 h-4 ml-1" />
          </button>
        </div>
      </div>
    </div>;
};