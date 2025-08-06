import React from 'react';
import { BrainCircuitIcon, EyeIcon, ShieldIcon } from 'lucide-react';
interface TechCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}
const TechCard: React.FC<TechCardProps> = ({
  title,
  description,
  icon,
  color
}) => {
  return <div className="glass-card p-6 hover:bg-celestial-midnight hover:bg-opacity-40 transition-all duration-300 group">
      <div className="p-3 rounded-lg bg-celestial-deep bg-opacity-40 inline-block mb-4 group-hover:rainbow-glow">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-2 text-celestial-moonlight group-hover:rainbow-text">
        {title}
      </h3>
      <p className="text-celestial-stardust">{description}</p>
      <div className="mt-4 h-1 w-0 group-hover:w-full rounded-full transition-all duration-700 ease-in-out opacity-70" style={{
      background: color
    }}></div>
    </div>;
};
export const TechSection: React.FC = () => {
  const technologies = [{
    title: 'AI Integration',
    description: 'Advanced AI algorithms analyze your data to create personalized development roadmaps and forecasts.',
    icon: <BrainCircuitIcon className="w-6 h-6 text-celestial-violet" />,
    color: 'linear-gradient(to right, #FF0000, #FF9900)'
  }, {
    title: 'AR Technology',
    description: 'Try on styles virtually and interact with 3D content that brings your self-development journey to life.',
    icon: <EyeIcon className="w-6 h-6 text-celestial-violet" />,
    color: 'linear-gradient(to right, #FFFF00, #00FF00)'
  }, {
    title: 'Data Security',
    description: 'Your personal information is protected with enterprise-grade encryption and privacy controls.',
    icon: <ShieldIcon className="w-6 h-6 text-celestial-violet" />,
    color: 'linear-gradient(to right, #0099FF, #6633FF)'
  }, {
    title: 'Multi-platform',
    description: 'Seamlessly access your LUNAVÉA experience across web, iOS, and Android with perfect data synchronization.',
    icon: <div className="w-6 h-6 text-celestial-violet" />,
    color: 'linear-gradient(to right, #FF0066, #FF0000)'
  }];
  return <section id="technology" className="py-20 relative">
      {/* Animated background elements */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-[10%] left-[30%] w-64 h-64 rounded-full bg-celestial-deep opacity-10 blur-3xl animate-float-complex" style={{
        animationDelay: '0.5s'
      }} />
        <div className="absolute bottom-[20%] right-[20%] w-80 h-80 rounded-full bg-celestial-purple opacity-10 blur-3xl animate-float-complex" style={{
        animationDelay: '2s'
      }} />
      </div>
      <div className="celestial-container relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 rainbow-text">
            Powered by Advanced Technology
          </h2>
          <p className="text-lg text-celestial-stardust max-w-2xl mx-auto">
            LUNAVÉA integrates cutting-edge technologies to create a seamless
            and personalized experience
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {technologies.map((tech, index) => <TechCard key={index} title={tech.title} description={tech.description} icon={tech.icon} color={tech.color} />)}
        </div>
        {/* Tech visualization */}
        <div className="mt-16 relative">
          <div className="h-40 md:h-60 w-full rounded-xl overflow-hidden glass-card p-1 rainbow-border">
            <div className="w-full h-full rounded-lg relative overflow-hidden">
              {/* Tech visualization animation */}
              <div className="absolute inset-0 bg-gradient-to-r from-red-500 via-yellow-500 via-green-500 via-blue-500 to-purple-500 animate-rainbow-shift"></div>
              {/* Tech visualization elements */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-full max-w-3xl mx-auto h-full">
                  {/* Connection lines */}
                  {[...Array(20)].map((_, i) => <div key={i} className="absolute bg-celestial-moonlight" style={{
                  height: '1px',
                  width: `${30 + Math.random() * 100}px`,
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                  transform: `rotate(${Math.random() * 360}deg)`,
                  opacity: 0.3 + Math.random() * 0.3
                }} />)}
                  {/* Rainbow data nodes */}
                  {['#FF0000', '#FF9900', '#FFFF00', '#00FF00', '#0099FF', '#6633FF', '#FF0066'].map((color, i) => [...Array(3)].map((_, j) => <div key={`${i}-${j}`} className="absolute rounded-full animate-pulse-slow" style={{
                  width: `${4 + Math.random() * 8}px`,
                  height: `${4 + Math.random() * 8}px`,
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 3}s`,
                  backgroundColor: color,
                  boxShadow: `0 0 10px ${color}`
                }} />))}
                </div>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2">
            <span className="px-6 py-2 rounded-full bg-celestial-deep text-celestial-moonlight text-sm font-medium rainbow-shimmer">
              AI & AR Integration
            </span>
          </div>
        </div>
      </div>
    </section>;
};