import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { PaletteIcon, ArrowRight } from 'lucide-react';
import { useUser } from '../context/UserContext';
export const StyleSelfCarePage: React.FC = () => {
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
  return <div className="celestial-container">
      <div className="glass-card p-12 text-center">
        <div className="mb-6">
          <PaletteIcon className="w-16 h-16 text-celestial-gold mx-auto" />
        </div>
        <h1 className="text-3xl font-bold mb-4 rainbow-text">
          Style & Self-care
        </h1>
        <p className="text-xl text-celestial-stardust mb-8 max-w-xl mx-auto">
          This module is coming soon to the LUNAVÉA experience.
        </p>
        <button onClick={() => navigate('/dashboard')} className="px-6 py-3 rounded-full bg-celestial-purple text-white font-medium flex items-center gap-2 mx-auto">
          Return to Dashboard
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>;
};