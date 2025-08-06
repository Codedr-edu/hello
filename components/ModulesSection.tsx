import React from 'react';
import { Link } from 'react-router-dom';
import { SearchIcon, HeartIcon, PaletteIcon, BrainIcon, MessageSquareIcon, UsersIcon, TrendingUpIcon } from 'lucide-react';
import { useUser } from '../context/UserContext';
interface ModuleProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  isPremium?: boolean;
  color?: string;
  link?: string;
}
const Module: React.FC<ModuleProps> = ({
  title,
  description,
  icon,
  isPremium,
  color,
  link
}) => {
  const {
    activateDemo
  } = useUser();
  const handleModuleClick = () => {
    if (link) {
      activateDemo();
    }
  };
  return <Link to={link || '#'} onClick={handleModuleClick} className="block">
      <div className="module-card group">
        <div className="flex items-start justify-between mb-4">
          <div className={`module-icon p-3 rounded-lg bg-celestial-deep bg-opacity-40 group-hover:rainbow-glow transition-all duration-500`}>
            {icon}
          </div>
          {isPremium && <span className="px-2 py-1 text-xs rounded-full bg-gradient-to-r from-yellow-400 to-celestial-gold text-celestial-night font-semibold animate-pulse-slow">
              Premium
            </span>}
        </div>
        <h3 className="text-xl font-bold mb-2 text-celestial-moonlight group-hover:rainbow-text">
          {title}
        </h3>
        <p className="text-celestial-stardust text-sm">{description}</p>
        <div className="mt-4 flex justify-between items-center">
          <div className="h-1 w-1/3 rounded-full opacity-70 group-hover:animate-rainbow-flow transition-all duration-300" style={{
          background: 'linear-gradient(to right, #FF0000, #FF9900, #FFFF00, #00FF00, #0099FF, #6633FF, #FF0066)',
          backgroundSize: '200% auto'
        }}></div>
          <span className="text-xs text-celestial-moonlight opacity-70">
            Explore
          </span>
        </div>
      </div>
    </Link>;
};
export const ModulesSection: React.FC = () => {
  const modules = [{
    title: 'Self Discovery',
    description: 'Discover your personality traits, strengths, and compatible career paths through numerology and personality tests.',
    icon: <SearchIcon className="w-6 h-6" />,
    color: '#FF0000',
    link: '/self-discovery'
  }, {
    title: 'Glow Up Planner',
    description: 'Set personalized goals across key life dimensions with AI-driven motivational reminders and progress tracking.',
    icon: <TrendingUpIcon className="w-6 h-6" />,
    isPremium: true,
    color: '#FF9900',
    link: '/glow-up-planner'
  }, {
    title: 'Style & Self-care',
    description: 'Try on clothes and makeup virtually with AR technology, receive curated style suggestions based on your personality.',
    icon: <PaletteIcon className="w-6 h-6" />,
    color: '#FFFF00',
    link: '/style-self-care'
  }, {
    title: 'Mind & Mood',
    description: 'Track your moods, journal emotions, and access meditations tailored to your emotional needs.',
    icon: <BrainIcon className="w-6 h-6" />,
    isPremium: true,
    color: '#00FF00',
    link: '/mind-mood'
  }, {
    title: 'LUNAVÉA Lab',
    description: 'Get personalized advice on fashion, career, and mindset development with AI and professional consultations.',
    icon: <MessageSquareIcon className="w-6 h-6" />,
    color: '#0099FF',
    link: '/lab'
  }, {
    title: 'Community & Journey',
    description: 'Share your growth journey in a supportive community and participate in motivational group challenges.',
    icon: <UsersIcon className="w-6 h-6" />,
    color: '#6633FF',
    link: '/community'
  }, {
    title: 'Finance & Flow',
    description: 'Track expenses, analyze financial behavior based on personality traits, and receive personalized savings tips.',
    icon: <HeartIcon className="w-6 h-6" />,
    isPremium: true,
    color: '#FF0066',
    link: '/finance-flow'
  }];
  return <section id="modules" className="py-20 relative">
      {/* Rainbow arc background */}
      <div className="absolute top-[10%] left-[5%] w-[90%] h-[80%] opacity-5 rounded-t-full border-t-8 border-l-8 border-r-8 animate-rainbow-border" style={{
      borderRadius: '50% 50% 0 0'
    }}></div>
      {/* Animated background elements */}
      <div className="absolute top-[20%] right-[10%] w-40 h-40 rounded-full bg-celestial-deep opacity-20 blur-3xl animate-float-complex" style={{
      animationDelay: '1s'
    }} />
      <div className="absolute bottom-[10%] left-[5%] w-60 h-60 rounded-full bg-celestial-purple opacity-10 blur-3xl animate-float-complex" style={{
      animationDelay: '2s'
    }} />
      <div className="celestial-container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 rainbow-text">
            Your Complete Self-Development Ecosystem
          </h2>
          <p className="text-lg text-celestial-stardust max-w-2xl mx-auto">
            Explore our seven powerful modules designed to support your personal
            growth journey
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((module, index) => <Module key={index} title={module.title} description={module.description} icon={module.icon} isPremium={module.isPremium} color={module.color} link={module.link} />)}
        </div>
        <div className="mt-16 text-center">
          <button onClick={() => window.location.href = '/dashboard'} className="px-8 py-4 rounded-full bg-celestial-deep hover:bg-celestial-purple transition-all duration-300 text-white font-medium rainbow-shimmer hover-lift relative overflow-hidden">
            <span className="relative z-10">Explore All Features</span>
            <span className="absolute inset-0 bg-gradient-to-r from-red-500 via-yellow-500 via-green-500 via-blue-500 to-purple-500 opacity-0 transition-opacity duration-300 hover:opacity-40"></span>
          </button>
        </div>
      </div>
    </section>;
};