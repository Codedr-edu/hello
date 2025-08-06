import React, { useEffect, useState } from 'react';
export const BackgroundAnimation: React.FC = () => {
  const [stars, setStars] = useState<{
    top: string;
    left: string;
    delay: string;
    duration: string;
  }[]>([]);
  const [rainbowParticles, setRainbowParticles] = useState<{
    top: string;
    left: string;
    size: string;
    delay: string;
    duration: string;
    color: string;
  }[]>([]);
  useEffect(() => {
    // Generate 50 random stars
    const newStars = Array.from({
      length: 50
    }, () => ({
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 5}s`,
      duration: `${3 + Math.random() * 3}s`
    }));
    setStars(newStars);
    // Generate 20 rainbow particles
    const colors = ['#FF0000', '#FF9900', '#FFFF00', '#00FF00', '#0099FF', '#6633FF', '#FF0066'];
    const newParticles = Array.from({
      length: 20
    }, () => ({
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      size: `${3 + Math.random() * 5}px`,
      delay: `${Math.random() * 5}s`,
      duration: `${4 + Math.random() * 4}s`,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));
    setRainbowParticles(newParticles);
  }, []);
  return <div className="fixed inset-0 z-0 overflow-hidden">
      {/* Radial gradient overlays */}
      <div className="absolute top-[10%] left-[15%] w-[50vw] h-[50vh] bg-celestial-purple opacity-10 rounded-full blur-[100px]" />
      <div className="absolute bottom-[20%] right-[10%] w-[40vw] h-[40vh] bg-celestial-gold opacity-10 rounded-full blur-[100px]" />
      {/* Rainbow gradient overlay */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 bg-gradient-to-br from-red-500 via-yellow-500 via-green-500 via-blue-500 to-purple-500 animate-rainbow-shift" />
      {/* Rainbow arc */}
      <div className="absolute top-[5%] left-[10%] w-[80%] h-[80vh] opacity-10">
        <div className="w-full h-full rounded-t-full border-t-8 border-l-8 border-r-8 border-red-500 animate-rainbow-border" style={{
        borderRadius: '50% 50% 0 0'
      }}></div>
      </div>
      {/* Floating orbs */}
      <div className="absolute top-[15%] left-[10%] w-20 h-20 rounded-full bg-celestial-gold opacity-40 sun-glow animate-float-complex" style={{
      animationDelay: '0s'
    }} />
      <div className="absolute top-[70%] left-[80%] w-32 h-32 rounded-full bg-celestial-moonlight opacity-30 moon-glow animate-float-complex" style={{
      animationDelay: '1s'
    }} />
      <div className="absolute top-[30%] left-[75%] w-16 h-16 rounded-full bg-celestial-violet opacity-40 celestial-glow animate-float-complex" style={{
      animationDelay: '2s'
    }} />
      <div className="absolute top-[60%] left-[20%] w-24 h-24 rounded-full bg-celestial-deep opacity-20 celestial-glow animate-float-complex" style={{
      animationDelay: '3s'
    }} />
      <div className="absolute top-[40%] left-[40%] w-12 h-12 rounded-full bg-celestial-gold opacity-30 premium-glow animate-float-complex" style={{
      animationDelay: '4s'
    }} />
      <div className="absolute top-[85%] left-[50%] w-8 h-8 rounded-full bg-celestial-violet opacity-40 celestial-glow animate-float-complex" style={{
      animationDelay: '5s'
    }} />
      {/* Rainbow orb */}
      <div className="absolute top-[25%] right-[25%] w-16 h-16 rounded-full opacity-30 animate-float-complex rainbow-ring" style={{
      animationDelay: '2.5s'
    }}>
        <div className="w-full h-full rounded-full bg-gradient-to-br from-red-500 via-yellow-500 via-green-500 via-blue-500 to-purple-500 animate-rainbow-pulse"></div>
      </div>
      {/* Twinkling stars */}
      {stars.map((star, index) => <div key={index} className="star animate-twinkle" style={{
      top: star.top,
      left: star.left,
      animationDelay: star.delay,
      animationDuration: star.duration
    }} />)}
      {/* Rainbow particles */}
      {rainbowParticles.map((particle, index) => <div key={`rainbow-${index}`} className="rainbow-particle" style={{
      top: particle.top,
      left: particle.left,
      width: particle.size,
      height: particle.size,
      backgroundColor: particle.color,
      animationDelay: particle.delay,
      animationDuration: particle.duration,
      boxShadow: `0 0 10px ${particle.color}`
    }} />)}
    </div>;
};