import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MenuIcon, XIcon, UserIcon } from 'lucide-react';
import { useUser } from '../context/UserContext';
export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const {
    user,
    isDemo,
    isLoggedIn,
    activateDemo,
    deactivateDemo,
    logout
  } = useUser();
  const location = useLocation();
  const isHomePage = location.pathname === '/';
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const handleDemoToggle = () => {
    if (isDemo) {
      deactivateDemo();
    } else {
      activateDemo();
    }
    setIsUserMenuOpen(false);
  };
  const handleLogout = () => {
    logout();
    setIsUserMenuOpen(false);
  };
  return <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'py-3 bg-celestial-night bg-opacity-80 backdrop-blur-md shadow-lg' : 'py-6 bg-transparent'}`}>
      <div className="celestial-container flex items-center justify-between">
        <Link to="/" className="flex items-center">
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-celestial-gold to-celestial-violet animate-pulse-slow" />
            <div className="absolute inset-0 rounded-full border-2 border-celestial-moonlight border-opacity-50 animate-spin-slow" />
          </div>
          <h1 className="ml-3 text-2xl font-bold gradient-text">LUNAVÉA</h1>
        </Link>
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {isHomePage ? ['About', 'Modules', 'Journal', 'Technology', 'Community'].map(item => <a key={item} href={`#${item.toLowerCase()}`} className="text-celestial-moonlight hover:text-celestial-gold transition-colors duration-300">
                    {item}
                  </a>) : [{
          name: 'Dashboard',
          path: '/dashboard'
        }, {
          name: 'Self Discovery',
          path: '/self-discovery'
        }, {
          name: 'Glow Up',
          path: '/glow-up-planner'
        }, {
          name: 'Mind & Mood',
          path: '/mind-mood'
        }].map(item => <Link key={item.name} to={item.path} className="text-celestial-moonlight hover:text-celestial-gold transition-colors duration-300">
                  {item.name}
                </Link>)}
          {isLoggedIn ? <div className="relative">
              <button onClick={() => setIsUserMenuOpen(!isUserMenuOpen)} className="flex items-center gap-2 px-4 py-2 rounded-full bg-celestial-deep hover:bg-celestial-purple transition-colors duration-300">
                {user?.avatar ? <img src={user.avatar} alt={user.name} className="w-6 h-6 rounded-full" /> : <UserIcon className="w-5 h-5" />}
                <span>{isDemo ? 'Guest' : user?.name}</span>
              </button>
              {isUserMenuOpen && <div className="absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-celestial-night bg-opacity-90 backdrop-blur-md ring-1 ring-celestial-deep ring-opacity-30">
                  <div className="py-1">
                    <Link to="/dashboard" className="block px-4 py-2 text-sm text-celestial-moonlight hover:bg-celestial-deep hover:bg-opacity-30" onClick={() => setIsUserMenuOpen(false)}>
                      Profile
                    </Link>
                    {isDemo ? <button onClick={handleDemoToggle} className="block w-full text-left px-4 py-2 text-sm text-celestial-moonlight hover:bg-celestial-deep hover:bg-opacity-30">
                        Exit Demo Mode
                      </button> : <button onClick={handleLogout} className="block w-full text-left px-4 py-2 text-sm text-celestial-moonlight hover:bg-celestial-deep hover:bg-opacity-30">
                        Sign Out
                      </button>}
                  </div>
                </div>}
            </div> : <>
              <button onClick={activateDemo} className="px-5 py-2 rounded-full border border-celestial-moonlight bg-transparent backdrop-blur-sm text-celestial-moonlight font-medium transition-colors duration-300 hover:bg-celestial-moonlight hover:bg-opacity-10">
                Try Demo
              </button>
              <button className="px-5 py-2 rounded-full bg-celestial-deep hover:bg-celestial-purple transition-colors duration-300 shimmer-effect">
                Sign In
              </button>
            </>}
        </nav>
        {/* Mobile Menu Button */}
        <button className="md:hidden text-celestial-moonlight" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <XIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
        </button>
      </div>
      {/* Mobile Navigation */}
      {isMenuOpen && <nav className="md:hidden absolute top-full left-0 right-0 bg-celestial-night bg-opacity-95 backdrop-blur-md py-4 border-t border-celestial-deep border-opacity-30">
          <div className="flex flex-col space-y-4 px-4">
            {isHomePage ? ['About', 'Modules', 'Journal', 'Technology', 'Community'].map(item => <a key={item} href={`#${item.toLowerCase()}`} className="text-celestial-moonlight hover:text-celestial-gold transition-colors duration-300 py-2" onClick={() => setIsMenuOpen(false)}>
                      {item}
                    </a>) : [{
          name: 'Dashboard',
          path: '/dashboard'
        }, {
          name: 'Self Discovery',
          path: '/self-discovery'
        }, {
          name: 'Glow Up',
          path: '/glow-up-planner'
        }, {
          name: 'Mind & Mood',
          path: '/mind-mood'
        }, {
          name: 'Style & Self-care',
          path: '/style-self-care'
        }, {
          name: 'LUNAVÉA Lab',
          path: '/lab'
        }, {
          name: 'Community',
          path: '/community'
        }, {
          name: 'Finance & Flow',
          path: '/finance-flow'
        }].map(item => <Link key={item.name} to={item.path} className="text-celestial-moonlight hover:text-celestial-gold transition-colors duration-300 py-2" onClick={() => setIsMenuOpen(false)}>
                    {item.name}
                  </Link>)}
            {isLoggedIn ? <>
                <div className="py-2 text-celestial-moonlight">
                  Signed in as{' '}
                  <span className="font-semibold">
                    {isDemo ? 'Guest' : user?.name}
                  </span>
                </div>
                {isDemo ? <button onClick={() => {
            deactivateDemo();
            setIsMenuOpen(false);
          }} className="px-5 py-2 rounded-full bg-celestial-deep hover:bg-celestial-purple transition-colors duration-300">
                    Exit Demo Mode
                  </button> : <button onClick={() => {
            logout();
            setIsMenuOpen(false);
          }} className="px-5 py-2 rounded-full bg-celestial-deep hover:bg-celestial-purple transition-colors duration-300">
                    Sign Out
                  </button>}
              </> : <>
                <button onClick={() => {
            activateDemo();
            setIsMenuOpen(false);
          }} className="px-5 py-2 rounded-full border border-celestial-moonlight bg-transparent backdrop-blur-sm text-celestial-moonlight hover:bg-celestial-moonlight hover:bg-opacity-10 transition-colors duration-300">
                  Try Demo
                </button>
                <button className="px-5 py-2 rounded-full bg-celestial-deep hover:bg-celestial-purple transition-colors duration-300">
                  Sign In
                </button>
              </>}
          </div>
        </nav>}
    </header>;
};