import React from 'react';
import { InstagramIcon, TwitterIcon, YoutubeIcon, FacebookIcon } from 'lucide-react';
export const Footer: React.FC = () => {
  return <footer className="py-16 relative">
      <div className="absolute inset-0 bg-celestial-midnight bg-opacity-40"></div>
      {/* Rainbow bottom border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-500 via-yellow-500 via-green-500 via-blue-500 to-purple-500"></div>
      <div className="celestial-container relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center mb-6">
              <div className="relative">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-celestial-gold to-celestial-violet animate-pulse-slow rainbow-ring" />
              </div>
              <h3 className="ml-3 text-xl font-bold rainbow-text">LUNAVÉA</h3>
            </div>
            <p className="text-celestial-stardust mb-6">
              Know Yourself. Love Yourself.
              <br />
              Be Yourself.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-celestial-moonlight hover:text-celestial-gold transition-colors duration-300 hover:rainbow-glow">
                <InstagramIcon className="w-5 h-5" />
              </a>
              <a href="#" className="text-celestial-moonlight hover:text-celestial-gold transition-colors duration-300 hover:rainbow-glow">
                <TwitterIcon className="w-5 h-5" />
              </a>
              <a href="#" className="text-celestial-moonlight hover:text-celestial-gold transition-colors duration-300 hover:rainbow-glow">
                <YoutubeIcon className="w-5 h-5" />
              </a>
              <a href="#" className="text-celestial-moonlight hover:text-celestial-gold transition-colors duration-300 hover:rainbow-glow">
                <FacebookIcon className="w-5 h-5" />
              </a>
            </div>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-6 text-celestial-moonlight hover:rainbow-text">
              LUNAVÉA App
            </h4>
            <ul className="space-y-3">
              {['Self Discovery', 'Glow Up Planner', 'Style Studio', 'Mind & Mood', 'LUNAVÉA Lab', 'Community', 'Finance & Flow'].map(item => <li key={item}>
                  <a href="#" className="text-celestial-stardust hover:rainbow-text transition-colors duration-300">
                    {item}
                  </a>
                </li>)}
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-6 text-celestial-moonlight hover:rainbow-text">
              Products
            </h4>
            <ul className="space-y-3">
              {['Personalized Journal', 'Self-Reflection Cards', 'Positive Reminders', 'Glow Up Planner', 'Fashion Collection', 'Accessories'].map(item => <li key={item}>
                  <a href="#" className="text-celestial-stardust hover:rainbow-text transition-colors duration-300">
                    {item}
                  </a>
                </li>)}
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-6 text-celestial-moonlight hover:rainbow-text">
              Company
            </h4>
            <ul className="space-y-3">
              {['About Us', 'Our Mission', 'Privacy Policy', 'Terms of Service', 'Careers', 'Contact Us'].map(item => <li key={item}>
                  <a href="#" className="text-celestial-stardust hover:rainbow-text transition-colors duration-300">
                    {item}
                  </a>
                </li>)}
            </ul>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-celestial-deep border-opacity-30 text-center text-celestial-stardust text-sm">
          <p className="rainbow-text inline-block">
            © {new Date().getFullYear()} LUNAVÉA. All rights reserved.
          </p>
        </div>
      </div>
    </footer>;
};