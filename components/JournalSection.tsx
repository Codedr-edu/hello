import React from 'react';
import { BookOpenIcon, SparklesIcon } from 'lucide-react';
export const JournalSection: React.FC = () => {
  return <section id="journal" className="py-20 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-full bg-celestial-midnight bg-opacity-30 backdrop-blur-sm"></div>
      <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-celestial-night to-transparent"></div>
      <div className="absolute top-[30%] left-[20%] w-32 h-32 rounded-full bg-celestial-gold opacity-10 blur-3xl animate-float-complex" style={{
      animationDelay: '1.5s'
    }}></div>
      {/* Rainbow arc */}
      <div className="absolute top-[5%] right-[5%] w-[40%] h-[60%] opacity-10">
        <div className="w-full h-full rounded-l-full border-t-8 border-l-8 border-b-8 animate-rainbow-border" style={{
        borderRadius: '50% 0 0 50%'
      }}></div>
      </div>
      <div className="celestial-container relative z-10">
        <div className="flex flex-col lg:flex-row items-center">
          <div className="lg:w-1/2 mb-10 lg:mb-0">
            <div className="relative">
              <div className="relative z-10 p-4 rounded-2xl overflow-hidden glass-card rainbow-border">
                <img src="https://images.unsplash.com/photo-1517842645767-c639042777db?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" alt="LUNAVÉA Journal" className="w-full h-auto rounded-lg shadow-lg" />
              </div>
              {/* Floating elements */}
              <div className="absolute top-[10%] right-[-5%] w-20 h-20 rounded-full bg-celestial-gold bg-opacity-20 blur-md animate-float-complex"></div>
              <div className="absolute bottom-[15%] left-[-10%] w-24 h-24 rounded-full bg-celestial-purple bg-opacity-20 blur-md animate-float-complex" style={{
              animationDelay: '2s'
            }}></div>
              {/* Rainbow sparkles */}
              {['#FF0000', '#FF9900', '#FFFF00', '#00FF00', '#0099FF', '#6633FF', '#FF0066'].map((color, i) => <div key={i} className="absolute animate-twinkle" style={{
              top: `${20 + Math.random() * 60}%`,
              left: `${20 + Math.random() * 60}%`,
              animationDelay: `${Math.random() * 3}s`
            }}>
                  <SparklesIcon className="w-4 h-4" style={{
                color: color
              }} />
                </div>)}
            </div>
          </div>
          <div className="lg:w-1/2 lg:pl-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 rainbow-text">
              Journaling & Self-care Kit
            </h2>
            <p className="text-lg mb-6 text-celestial-stardust">
              Support your self-development journey with our beautifully
              designed physical products that connect seamlessly with the
              digital experience.
            </p>
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="p-2 rounded-lg bg-celestial-deep bg-opacity-30 mr-4 rainbow-glow">
                  <BookOpenIcon className="w-6 h-6 text-celestial-gold" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-celestial-moonlight hover:rainbow-text">
                    Personalized Journal
                  </h3>
                  <p className="text-celestial-stardust">
                    Customized journal with personality insights, goal trackers,
                    and self-reflection prompts tailored to your unique profile.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="p-2 rounded-lg bg-celestial-deep bg-opacity-30 mr-4 rainbow-glow">
                  <SparklesIcon className="w-6 h-6 text-celestial-gold" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-celestial-moonlight hover:rainbow-text">
                    Self-Reflection Cards
                  </h3>
                  <p className="text-celestial-stardust">
                    Beautiful cards with deep questions for self-inquiry and
                    sun/moon symbols that connect to your digital experience.
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-8">
              <button className="px-6 py-3 rounded-full bg-celestial-deep hover:bg-celestial-purple transition-colors duration-300 text-white font-medium rainbow-shimmer hover-lift">
                Explore Collection
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>;
};