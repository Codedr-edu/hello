import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SearchIcon, StarIcon, BrainIcon, BarChartIcon, ArrowRightIcon, CheckCircleIcon, ChevronRightIcon, SparklesIcon, LightbulbIcon, CompassIcon, HeartIcon, MessageSquareIcon, TrendingUpIcon } from 'lucide-react';
import { BackgroundAnimation } from '../components/BackgroundAnimation';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { useUser } from '../context/UserContext';
// Personality trait type for the assessment
interface PersonalityTrait {
  name: string;
  score: number;
  color: string;
}
// Career path type
interface CareerPath {
  title: string;
  compatibility: number;
  description: string;
  icon: React.ReactNode;
}
export const SelfDiscoveryPage: React.FC = () => {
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
  // State for quiz progress
  const [currentQuizStep, setCurrentQuizStep] = useState(0);
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);
  // Use personality traits from user context if available, otherwise use defaults
  const personalityTraits: PersonalityTrait[] = user?.personalityTraits || [{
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
  }];
  // Sample career paths based on personality
  const careerPaths: CareerPath[] = [{
    title: 'Creative Director',
    compatibility: 95,
    description: 'Your high creativity and leadership skills make you ideal for guiding creative teams.',
    icon: <SparklesIcon className="w-6 h-6 text-[#FF0000]" />
  }, {
    title: 'Counselor / Therapist',
    compatibility: 90,
    description: 'Your exceptional empathy allows you to connect with and help others effectively.',
    icon: <HeartIcon className="w-6 h-6 text-[#FF9900]" />
  }, {
    title: 'UX Researcher',
    compatibility: 87,
    description: 'Your analytical mind combined with empathy makes you perfect for understanding user needs.',
    icon: <LightbulbIcon className="w-6 h-6 text-[#FFFF00]" />
  }, {
    title: 'Strategic Consultant',
    compatibility: 82,
    description: 'Your adaptability and analytical skills enable you to solve complex business problems.',
    icon: <CompassIcon className="w-6 h-6 text-[#0099FF]" />
  }];
  // Quiz questions
  const quizQuestions = ['I enjoy solving complex problems and puzzles.', 'I find it easy to understand how others are feeling.', 'I prefer structured plans over spontaneous activities.', 'I enjoy taking leadership roles in group settings.', 'I adapt quickly to unexpected changes.', 'I recover quickly from setbacks and disappointments.', 'I express my thoughts and feelings clearly to others.', 'I notice patterns and connections that others might miss.', 'I enjoy creating new things or coming up with original ideas.', 'I prefer working in teams rather than independently.'];
  // Check if assessment is already completed in demo mode
  useEffect(() => {
    if (user?.completedAssessments?.includes('personality')) {
      setQuizCompleted(true);
    }
  }, [user]);
  // Handle quiz progression
  const handleNextQuestion = () => {
    if (currentQuizStep < quizQuestions.length - 1) {
      setCurrentQuizStep(currentQuizStep + 1);
    } else {
      setQuizCompleted(true);
    }
  };
  const handleStartQuiz = () => {
    setQuizStarted(true);
  };
  const handleResetQuiz = () => {
    setQuizStarted(false);
    setQuizCompleted(false);
    setCurrentQuizStep(0);
  };
  // Assessment options component
  const AssessmentOption: React.FC<{
    label: string;
    value: number;
    selected: boolean;
    onSelect: () => void;
  }> = ({
    label,
    value,
    selected,
    onSelect
  }) => <button onClick={onSelect} className={`p-4 rounded-lg transition-all duration-300 ${selected ? 'bg-celestial-purple bg-opacity-70 celestial-glow transform scale-105' : 'bg-celestial-midnight bg-opacity-40 hover:bg-opacity-60'}`}>
      <div className="flex items-center justify-between">
        <span className="text-celestial-moonlight">{label}</span>
        {selected && <CheckCircleIcon className="w-5 h-5 text-celestial-gold" />}
      </div>
    </button>;
  // Trait bar component for results visualization
  const TraitBar: React.FC<{
    trait: PersonalityTrait;
  }> = ({
    trait
  }) => <div className="mb-4">
      <div className="flex justify-between mb-1">
        <span className="text-celestial-moonlight">{trait.name}</span>
        <span className="text-celestial-gold">{trait.score}%</span>
      </div>
      <div className="h-3 w-full bg-celestial-midnight bg-opacity-40 rounded-full overflow-hidden">
        <div className="h-full rounded-full transition-all duration-1000 animate-pulse-slow" style={{
        width: `${trait.score}%`,
        background: `linear-gradient(to right, ${trait.color}, ${trait.color}CC)`,
        boxShadow: `0 0 10px ${trait.color}88`
      }}></div>
      </div>
    </div>;
  // Career compatibility card component
  const CareerCard: React.FC<{
    career: CareerPath;
    index: number;
  }> = ({
    career,
    index
  }) => <div className="glass-card p-6 hover:bg-celestial-midnight hover:bg-opacity-40 transition-all duration-300 group">
      <div className="flex items-start justify-between mb-4">
        <div className="p-3 rounded-lg bg-celestial-deep bg-opacity-40 group-hover:rainbow-glow transition-all duration-500">
          {career.icon}
        </div>
        <span className={`px-3 py-1 text-xs rounded-full bg-gradient-to-r from-celestial-gold to-celestial-violet text-celestial-night font-semibold animate-pulse-slow`}>
          {career.compatibility}% Match
        </span>
      </div>
      <h3 className="text-xl font-bold mb-2 text-celestial-moonlight group-hover:rainbow-text">
        {career.title}
      </h3>
      <p className="text-celestial-stardust text-sm">{career.description}</p>
      <div className="mt-4 flex justify-between items-center">
        <div className="h-1 w-1/3 rounded-full opacity-70 group-hover:animate-rainbow-flow transition-all duration-300" style={{
        background: 'linear-gradient(to right, #FF0000, #FF9900, #FFFF00, #00FF00, #0099FF, #6633FF, #FF0066)',
        backgroundSize: '200% auto'
      }}></div>
        <span className="text-xs text-celestial-moonlight opacity-70">
          Learn More
        </span>
      </div>
    </div>;
  return <div className="celestial-bg min-h-screen">
      <BackgroundAnimation />
      <Header />
      <main className="pt-28 pb-20">
        {/* Hero Section */}
        <section className="relative mb-20">
          <div className="celestial-container">
            <div className="flex flex-col lg:flex-row items-center">
              <div className="lg:w-1/2 mb-10 lg:mb-0">
                <div className="relative mb-4">
                  <span className="inline-block py-1 px-3 rounded-full text-xs font-semibold bg-celestial-deep text-celestial-moonlight animate-pulse-slow">
                    SELF-DISCOVERY MODULE
                  </span>
                </div>
                <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                  <span className="rainbow-text">Discover Your</span>
                  <br />
                  <span className="rainbow-text" style={{
                  animationDelay: '1s'
                }}>
                    True Potential
                  </span>
                </h1>
                <p className="text-xl mb-8 text-celestial-stardust opacity-90 max-w-lg">
                  {user?.isDemo ? `Hi ${user.name}! Based on your birthdate (Jan 1, 2009), we've` : "We've"}{' '}
                  customized insights about your personality, strengths, and
                  ideal career paths through our science-backed assessment
                  tools.
                </p>
                <div className="flex flex-wrap gap-4">
                  {!quizCompleted && <button onClick={handleStartQuiz} className="px-6 py-3 rounded-full bg-celestial-purple text-white font-medium flex items-center gap-2 rainbow-border rainbow-shimmer hover-lift group">
                      Start Assessment
                      <ArrowRightIcon className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </button>}
                  {quizCompleted && <button onClick={() => navigate('/dashboard')} className="px-6 py-3 rounded-full bg-celestial-purple text-white font-medium flex items-center gap-2 rainbow-border rainbow-shimmer hover-lift group">
                      View Dashboard
                      <ArrowRightIcon className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </button>}
                </div>
              </div>
              <div className="lg:w-1/2 relative">
                <div className="relative w-full aspect-square max-w-lg mx-auto">
                  {/* Animated celestial chart */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative w-64 h-64">
                      {/* Main circle */}
                      <div className="absolute inset-0 rounded-full border-2 border-celestial-moonlight border-opacity-50 animate-spin-slow"></div>
                      {/* Orbit rings */}
                      <div className="absolute inset-0 rounded-full border-2 border-celestial-gold border-opacity-30 animate-spin-slow" style={{
                      transform: 'scale(1.2) rotate(45deg)',
                      animationDuration: '15s'
                    }}></div>
                      <div className="absolute inset-0 rounded-full border-2 border-celestial-violet border-opacity-40 animate-spin-slow" style={{
                      transform: 'scale(1.4) rotate(70deg)',
                      animationDirection: 'reverse',
                      animationDuration: '20s'
                    }}></div>
                      {/* Rainbow orbit */}
                      <div className="absolute inset-0 rounded-full border-2 border-opacity-40 animate-rainbow-spin" style={{
                      borderImage: 'linear-gradient(to right, red, orange, yellow, green, blue, indigo, violet) 1',
                      transform: 'scale(1.6)',
                      animationDuration: '25s'
                    }}></div>
                      {/* Center sphere - represents the self */}
                      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-gradient-to-br from-celestial-gold to-celestial-violet celestial-glow animate-pulse-slow"></div>
                      {/* Personality trait orbs */}
                      {personalityTraits.map((trait, index) => {
                      const angle = index * (360 / personalityTraits.length) * (Math.PI / 180);
                      const distance = 100; // Distance from center
                      const x = Math.cos(angle) * distance;
                      const y = Math.sin(angle) * distance;
                      return <div key={trait.name} className="absolute w-8 h-8 rounded-full animate-float-complex" style={{
                        top: `calc(50% + ${y}px)`,
                        left: `calc(50% + ${x}px)`,
                        transform: 'translate(-50%, -50%)',
                        background: `radial-gradient(circle, ${trait.color}, ${trait.color}99)`,
                        boxShadow: `0 0 15px ${trait.color}88`,
                        animationDelay: `${index * 0.5}s`
                      }}>
                            <div className="absolute inset-0 flex items-center justify-center">
                              <span className="text-xs font-bold text-white opacity-80">
                                {trait.score}
                              </span>
                            </div>
                          </div>;
                    })}
                      {/* Connecting lines */}
                      <svg className="absolute inset-0 w-full h-full" style={{
                      zIndex: -1
                    }}>
                        {personalityTraits.map((trait, index) => {
                        const angle = index * (360 / personalityTraits.length) * (Math.PI / 180);
                        const distance = 100;
                        const x = Math.cos(angle) * distance;
                        const y = Math.sin(angle) * distance;
                        return <line key={trait.name} x1="50%" y1="50%" x2={`calc(50% + ${x}px)`} y2={`calc(50% + ${y}px)`} stroke={trait.color} strokeWidth="1" strokeOpacity="0.3" className="animate-pulse-slow" style={{
                          animationDelay: `${index * 0.3}s`
                        }} />;
                      })}
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Assessment Section */}
        {!quizStarted ? !quizCompleted ? <section className="py-16 relative">
              <div className="celestial-container">
                <div className="text-center mb-16">
                  <h2 className="text-3xl md:text-4xl font-bold mb-4 rainbow-text">
                    Our Assessment Tools
                  </h2>
                  <p className="text-lg text-celestial-stardust max-w-2xl mx-auto">
                    Explore powerful self-discovery tools designed to reveal
                    your unique traits and potential
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Personality Assessment */}
                  <div className="glass-card p-6 hover-lift">
                    <div className="p-3 rounded-lg bg-celestial-deep bg-opacity-40 inline-block mb-4 rainbow-glow">
                      <BrainIcon className="w-6 h-6 text-celestial-violet" />
                    </div>
                    <h3 className="text-xl font-bold mb-2 text-celestial-moonlight">
                      Personality Assessment
                    </h3>
                    <p className="text-celestial-stardust text-sm mb-4">
                      Discover your unique personality traits and how they shape
                      your interactions and preferences.
                    </p>
                    <button onClick={handleStartQuiz} className="text-sm text-celestial-gold flex items-center hover:underline">
                      Take Assessment{' '}
                      <ChevronRightIcon className="w-4 h-4 ml-1" />
                    </button>
                  </div>
                  {/* Strengths Finder */}
                  <div className="glass-card p-6 hover-lift">
                    <div className="p-3 rounded-lg bg-celestial-deep bg-opacity-40 inline-block mb-4 rainbow-glow">
                      <StarIcon className="w-6 h-6 text-celestial-violet" />
                    </div>
                    <h3 className="text-xl font-bold mb-2 text-celestial-moonlight">
                      Strengths Finder
                    </h3>
                    <p className="text-celestial-stardust text-sm mb-4">
                      Identify your core strengths and learn how to leverage
                      them for personal and professional growth.
                    </p>
                    <button className="text-sm text-celestial-gold flex items-center hover:underline">
                      Discover Strengths{' '}
                      <ChevronRightIcon className="w-4 h-4 ml-1" />
                    </button>
                  </div>
                  {/* Career Compatibility */}
                  <div className="glass-card p-6 hover-lift">
                    <div className="p-3 rounded-lg bg-celestial-deep bg-opacity-40 inline-block mb-4 rainbow-glow">
                      <CompassIcon className="w-6 h-6 text-celestial-violet" />
                    </div>
                    <h3 className="text-xl font-bold mb-2 text-celestial-moonlight">
                      Career Compatibility
                    </h3>
                    <p className="text-celestial-stardust text-sm mb-4">
                      Find career paths that align with your personality traits,
                      values, and natural abilities.
                    </p>
                    <button className="text-sm text-celestial-gold flex items-center hover:underline">
                      Explore Careers{' '}
                      <ChevronRightIcon className="w-4 h-4 ml-1" />
                    </button>
                  </div>
                </div>
              </div>
            </section> :
      // Results Section (when quiz is already completed)
      <section className="py-16 relative">
              <div className="celestial-container">
                <div>
                  <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4 rainbow-text">
                      Your Personality Profile
                    </h2>
                    <p className="text-lg text-celestial-stardust max-w-2xl mx-auto">
                      Based on your assessment, we've created a personalized
                      profile that highlights your unique traits
                    </p>
                  </div>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
                    {/* Personality Traits Chart */}
                    <div className="glass-card p-8">
                      <h3 className="text-2xl font-bold mb-6 text-celestial-moonlight">
                        Your Key Traits
                      </h3>
                      <div className="space-y-6">
                        {personalityTraits.map(trait => <TraitBar key={trait.name} trait={trait} />)}
                      </div>
                    </div>
                    {/* Personality Insights */}
                    <div className="glass-card p-8">
                      <h3 className="text-2xl font-bold mb-6 text-celestial-moonlight">
                        Key Insights
                      </h3>
                      <div className="space-y-4">
                        <div className="flex">
                          <div className="mr-4 p-2 rounded-lg bg-celestial-deep bg-opacity-40">
                            <SparklesIcon className="w-5 h-5 text-celestial-gold" />
                          </div>
                          <div>
                            <h4 className="text-lg font-semibold mb-1 text-celestial-moonlight">
                              Creative Thinker
                            </h4>
                            <p className="text-sm text-celestial-stardust">
                              You excel at generating innovative ideas and
                              thinking outside conventional boundaries.
                            </p>
                          </div>
                        </div>
                        <div className="flex">
                          <div className="mr-4 p-2 rounded-lg bg-celestial-deep bg-opacity-40">
                            <HeartIcon className="w-5 h-5 text-celestial-gold" />
                          </div>
                          <div>
                            <h4 className="text-lg font-semibold mb-1 text-celestial-moonlight">
                              Empathetic Connector
                            </h4>
                            <p className="text-sm text-celestial-stardust">
                              Your exceptional ability to understand others'
                              emotions helps you form deep, meaningful
                              connections.
                            </p>
                          </div>
                        </div>
                        <div className="flex">
                          <div className="mr-4 p-2 rounded-lg bg-celestial-deep bg-opacity-40">
                            <CompassIcon className="w-5 h-5 text-celestial-gold" />
                          </div>
                          <div>
                            <h4 className="text-lg font-semibold mb-1 text-celestial-moonlight">
                              Adaptable Navigator
                            </h4>
                            <p className="text-sm text-celestial-stardust">
                              You navigate change with ease and find
                              opportunities where others see obstacles.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Career Compatibility Section */}
                  <div className="mb-16">
                    <h3 className="text-2xl font-bold mb-8 text-center text-celestial-moonlight">
                      Career Paths That Match Your Profile
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {careerPaths.map((career, index) => <CareerCard key={career.title} career={career} index={index} />)}
                    </div>
                  </div>
                  {/* Next Steps */}
                  <div className="text-center">
                    <h3 className="text-2xl font-bold mb-4 gradient-text">
                      Continue Your Journey
                    </h3>
                    <p className="text-celestial-stardust mb-8 max-w-2xl mx-auto">
                      Take the next step in your self-discovery journey with
                      these personalized recommendations
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                      <button className="px-6 py-3 rounded-full bg-celestial-purple text-white font-medium rainbow-shimmer hover-lift">
                        Download Full Report
                      </button>
                      <button onClick={() => navigate('/glow-up-planner')} className="px-6 py-3 rounded-full border border-celestial-moonlight bg-transparent backdrop-blur-sm text-celestial-moonlight font-medium transition-all duration-300 hover:bg-celestial-moonlight hover:bg-opacity-10 hover:scale-105 rainbow-button">
                        Explore Growth Plan
                      </button>
                      <button onClick={handleResetQuiz} className="px-6 py-3 rounded-full bg-celestial-deep text-white font-medium hover:bg-celestial-purple transition-colors">
                        Retake Assessment
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section> :
      // Quiz Interface
      <section className="py-16 relative">
            <div className="celestial-container">
              {!quizCompleted ? <div className="max-w-2xl mx-auto">
                  <div className="mb-8">
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="text-xl font-bold text-celestial-moonlight">
                        Personality Assessment
                      </h3>
                      <span className="text-sm text-celestial-gold">
                        Question {currentQuizStep + 1} of {quizQuestions.length}
                      </span>
                    </div>
                    <div className="h-2 bg-celestial-midnight bg-opacity-40 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-celestial-gold to-celestial-violet rounded-full transition-all duration-500" style={{
                  width: `${(currentQuizStep + 1) / quizQuestions.length * 100}%`
                }}></div>
                    </div>
                  </div>
                  <div className="glass-card p-8 mb-8">
                    <h4 className="text-xl mb-6 text-center text-celestial-moonlight">
                      {quizQuestions[currentQuizStep]}
                    </h4>
                    <div className="grid grid-cols-1 gap-3">
                      <AssessmentOption label="Strongly Disagree" value={1} selected={false} onSelect={handleNextQuestion} />
                      <AssessmentOption label="Disagree" value={2} selected={false} onSelect={handleNextQuestion} />
                      <AssessmentOption label="Neutral" value={3} selected={false} onSelect={handleNextQuestion} />
                      <AssessmentOption label="Agree" value={4} selected={false} onSelect={handleNextQuestion} />
                      <AssessmentOption label="Strongly Agree" value={5} selected={false} onSelect={handleNextQuestion} />
                    </div>
                  </div>
                  <div className="flex justify-between">
                    <button onClick={handleResetQuiz} className="text-celestial-moonlight hover:text-celestial-gold transition-colors">
                      Cancel
                    </button>
                    <button onClick={handleNextQuestion} className="px-6 py-2 rounded-full bg-celestial-deep hover:bg-celestial-purple transition-colors text-white flex items-center gap-2">
                      Skip <ChevronRightIcon className="w-4 h-4" />
                    </button>
                  </div>
                </div> :
          // Results Section
          <div>
                  <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4 rainbow-text">
                      Your Personality Profile
                    </h2>
                    <p className="text-lg text-celestial-stardust max-w-2xl mx-auto">
                      Based on your responses, we've created a personalized
                      profile that highlights your unique traits
                    </p>
                  </div>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
                    {/* Personality Traits Chart */}
                    <div className="glass-card p-8">
                      <h3 className="text-2xl font-bold mb-6 text-celestial-moonlight">
                        Your Key Traits
                      </h3>
                      <div className="space-y-6">
                        {personalityTraits.map(trait => <TraitBar key={trait.name} trait={trait} />)}
                      </div>
                    </div>
                    {/* Personality Insights */}
                    <div className="glass-card p-8">
                      <h3 className="text-2xl font-bold mb-6 text-celestial-moonlight">
                        Key Insights
                      </h3>
                      <div className="space-y-4">
                        <div className="flex">
                          <div className="mr-4 p-2 rounded-lg bg-celestial-deep bg-opacity-40">
                            <SparklesIcon className="w-5 h-5 text-celestial-gold" />
                          </div>
                          <div>
                            <h4 className="text-lg font-semibold mb-1 text-celestial-moonlight">
                              Creative Thinker
                            </h4>
                            <p className="text-sm text-celestial-stardust">
                              You excel at generating innovative ideas and
                              thinking outside conventional boundaries.
                            </p>
                          </div>
                        </div>
                        <div className="flex">
                          <div className="mr-4 p-2 rounded-lg bg-celestial-deep bg-opacity-40">
                            <HeartIcon className="w-5 h-5 text-celestial-gold" />
                          </div>
                          <div>
                            <h4 className="text-lg font-semibold mb-1 text-celestial-moonlight">
                              Empathetic Connector
                            </h4>
                            <p className="text-sm text-celestial-stardust">
                              Your exceptional ability to understand others'
                              emotions helps you form deep, meaningful
                              connections.
                            </p>
                          </div>
                        </div>
                        <div className="flex">
                          <div className="mr-4 p-2 rounded-lg bg-celestial-deep bg-opacity-40">
                            <CompassIcon className="w-5 h-5 text-celestial-gold" />
                          </div>
                          <div>
                            <h4 className="text-lg font-semibold mb-1 text-celestial-moonlight">
                              Adaptable Navigator
                            </h4>
                            <p className="text-sm text-celestial-stardust">
                              You navigate change with ease and find
                              opportunities where others see obstacles.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Career Compatibility Section */}
                  <div className="mb-16">
                    <h3 className="text-2xl font-bold mb-8 text-center text-celestial-moonlight">
                      Career Paths That Match Your Profile
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {careerPaths.map((career, index) => <CareerCard key={career.title} career={career} index={index} />)}
                    </div>
                  </div>
                  {/* Next Steps */}
                  <div className="text-center">
                    <h3 className="text-2xl font-bold mb-4 gradient-text">
                      Continue Your Journey
                    </h3>
                    <p className="text-celestial-stardust mb-8 max-w-2xl mx-auto">
                      Take the next step in your self-discovery journey with
                      these personalized recommendations
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                      <button className="px-6 py-3 rounded-full bg-celestial-purple text-white font-medium rainbow-shimmer hover-lift">
                        Download Full Report
                      </button>
                      <button onClick={() => navigate('/glow-up-planner')} className="px-6 py-3 rounded-full border border-celestial-moonlight bg-transparent backdrop-blur-sm text-celestial-moonlight font-medium transition-all duration-300 hover:bg-celestial-moonlight hover:bg-opacity-10 hover:scale-105 rainbow-button">
                        Explore Growth Plan
                      </button>
                      <button onClick={handleResetQuiz} className="px-6 py-3 rounded-full bg-celestial-deep text-white font-medium hover:bg-celestial-purple transition-colors">
                        Retake Assessment
                      </button>
                    </div>
                  </div>
                </div>}
            </div>
          </section>}

        {/* Module Integration Section */}
        <section className="py-16 relative">
          <div className="celestial-container">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 rainbow-text">
                Integrate With Your Journey
              </h2>
              <p className="text-lg text-celestial-stardust max-w-2xl mx-auto">
                Connect your self-discovery insights with other LUNAVÉA modules
                for a comprehensive growth experience
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="glass-card p-6 hover-lift" onClick={() => navigate('/glow-up-planner')}>
                <div className="p-3 rounded-lg bg-celestial-deep bg-opacity-40 inline-block mb-4 rainbow-glow">
                  <TrendingUpIcon className="w-6 h-6 text-celestial-violet" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-celestial-moonlight">
                  Glow Up Planner
                </h3>
                <p className="text-celestial-stardust text-sm mb-4">
                  Set personalized growth goals based on your personality
                  profile and strengths.
                </p>
                <button className="text-sm text-celestial-gold flex items-center hover:underline">
                  Connect Module <ChevronRightIcon className="w-4 h-4 ml-1" />
                </button>
              </div>
              <div className="glass-card p-6 hover-lift" onClick={() => navigate('/mind-mood')}>
                <div className="p-3 rounded-lg bg-celestial-deep bg-opacity-40 inline-block mb-4 rainbow-glow">
                  <BrainIcon className="w-6 h-6 text-celestial-violet" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-celestial-moonlight">
                  Mind & Mood
                </h3>
                <p className="text-celestial-stardust text-sm mb-4">
                  Get meditation and mindfulness practices tailored to your
                  personality type.
                </p>
                <button className="text-sm text-celestial-gold flex items-center hover:underline">
                  Connect Module <ChevronRightIcon className="w-4 h-4 ml-1" />
                </button>
              </div>
              <div className="glass-card p-6 hover-lift" onClick={() => navigate('/lab')}>
                <div className="p-3 rounded-lg bg-celestial-deep bg-opacity-40 inline-block mb-4 rainbow-glow">
                  <MessageSquareIcon className="w-6 h-6 text-celestial-violet" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-celestial-moonlight">
                  LUNAVÉA Lab
                </h3>
                <p className="text-celestial-stardust text-sm mb-4">
                  Get personalized advice from experts based on your unique
                  personality profile.
                </p>
                <button className="text-sm text-celestial-gold flex items-center hover:underline">
                  Connect Module <ChevronRightIcon className="w-4 h-4 ml-1" />
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>;
};