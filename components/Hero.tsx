import React from 'react';
import { ArrowRightIcon, PlayCircleIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
export const Hero: React.FC = () => {
  const navigate = useNavigate();
  const {
    activateDemo
  } = useUser();
  const handleStartJourney = () => {
    activateDemo();
    navigate('/dashboard');
  };
  return <section className="min-h-screen pt-32 pb-20 flex items-center relative overflow-hidden">
      <div className="celestial-container flex flex-col lg:flex-row items-center">
        <div className="lg:w-1/2 mb-12 lg:mb-0">
          <div className="relative mb-4">
            <span className="inline-block py-1 px-3 rounded-full text-xs font-semibold bg-celestial-deep text-celestial-moonlight animate-pulse-slow">
              SELF-DEVELOPMENT ECOSYSTEM
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            <span className="rainbow-text">Know Yourself.</span>
            <br />
            <span className="rainbow-text" style={{
            animationDelay: '1s'
          }}>
              Love Yourself.
            </span>
            <br />
            <span className="rainbow-text" style={{
            animationDelay: '2s'
          }}>
              Be Yourself.
            </span>
          </h1>
          <p className="text-xl mb-8 text-celestial-stardust opacity-90 max-w-lg">
            A personalized ecosystem that helps young people comprehensively
            develop themselves through modern technologies like AI and AR.
          </p>
          <div className="flex flex-wrap gap-4">
            <button onClick={handleStartJourney} className="px-6 py-3 rounded-full bg-celestial-purple text-white font-medium flex items-center gap-2 rainbow-border rainbow-shimmer hover-lift group">
              Start Your Journey
              <ArrowRightIcon className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
            <button className="px-6 py-3 rounded-full border border-celestial-moonlight bg-transparent backdrop-blur-sm text-celestial-moonlight font-medium flex items-center gap-2 transition-all duration-300 hover:bg-celestial-moonlight hover:bg-opacity-10 hover:scale-105 rainbow-button">
              <PlayCircleIcon className="w-4 h-4" />
              Watch Demo
            </button>
          </div>
        </div>
        <div className="lg:w-1/2 relative">
          <div className="relative w-full aspect-square max-w-lg mx-auto">
            {/* Sun-Moon Combined Symbol */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative w-64 h-64">
                {/* Rainbow ring around symbol */}
                <div className="absolute inset-0 rounded-full rainbow-ring" style={{
                transform: 'scale(1.2)'
              }}></div>
                {/* Moon */}
                <div className="absolute top-0 left-0 w-full h-full rounded-full bg-gradient-to-br from-celestial-moonlight to-celestial-stardust opacity-80 moon-glow animate-float" style={{
                animationDelay: '1s'
              }} />
                {/* Sun */}
                <div className="absolute top-1/4 left-1/4 w-3/4 h-3/4 rounded-full bg-gradient-to-br from-yellow-300 to-celestial-gold opacity-90 sun-glow animate-float" style={{
                animationDelay: '0s'
              }} />
                {/* Animated rings */}
                <div className="absolute inset-0 rounded-full border-2 border-celestial-moonlight border-opacity-50 animate-spin-slow" />
                <div className="absolute inset-0 rounded-full border-4 border-celestial-gold border-opacity-30 animate-spin-slow" style={{
                animationDirection: 'reverse',
                animationDuration: '12s'
              }} />
                {/* Rainbow orbit ring */}
                <div className="absolute inset-0 rounded-full border-2 border-opacity-40 animate-rainbow-spin" style={{
                borderImage: 'linear-gradient(to right, red, orange, yellow, green, blue, indigo, violet) 1',
                transform: 'scale(1.4)',
                animationDuration: '20s'
              }}></div>
                {/* Small orbiting planets */}
                <div className="absolute top-0 left-1/2 w-4 h-4 rounded-full bg-celestial-violet celestial-glow animate-spin-slow origin-bottom" style={{
                marginTop: '-2rem'
              }} />
                <div className="absolute bottom-0 left-1/2 w-6 h-6 rounded-full bg-celestial-deep celestial-glow animate-spin-slow origin-top" style={{
                marginBottom: '-3rem',
                animationDuration: '15s'
              }} />
                {/* Rainbow orbiting planet */}
                <div className="absolute top-1/2 right-0 w-5 h-5 rounded-full animate-spin-slow origin-left" style={{
                marginRight: '-2.5rem',
                animationDuration: '10s',
                background: 'linear-gradient(to right, red, orange, yellow, green, blue, indigo, violet)',
                boxShadow: '0 0 15px rgba(255, 255, 255, 0.8)'
              }} />
              </div>
            </div>
            {/* Animated particle effects */}
            <div className="absolute inset-0">
              {Array.from({
              length: 8
            }).map((_, i) => <div key={i} className="absolute rounded-full bg-white opacity-70 animate-float-complex" style={{
              width: `${Math.random() * 6 + 2}px`,
              height: `${Math.random() * 6 + 2}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 5}s`
            }} />)}
            </div>
          </div>
        </div>
      </div>
    </section>;
};