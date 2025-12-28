import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onNavigateHome?: () => void;
  currentView?: 'home' | 'registration';
  onShowTeam?: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigateHome, currentView = 'home', onShowTeam }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'Tracks', href: '#tracks' },
    { name: 'Agenda', href: '#agenda' },
    { name: 'Team FR 2.5', href: '#team' },
  ];

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    
    if (href === '#team') {
        if (onShowTeam) onShowTeam();
        return;
    }

    if (currentView === 'registration') {
      // If on registration page, go home first, then scroll
      if (onNavigateHome) {
        onNavigateHome();
        // Allow time for render before scrolling
        setTimeout(() => {
          const element = document.querySelector(href);
          if (element) element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    } else {
      // Standard anchor scroll
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleLogoClick = () => {
    if (currentView === 'registration' && onNavigateHome) {
        onNavigateHome();
    } else {
        handleNavClick('#hero');
    }
  }

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-md border-b border-white/10' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Left Brand: Final Reboot Logo */}
          <div className="flex items-center gap-2 sm:gap-3 cursor-pointer group" onClick={handleLogoClick}>
             {/* Infinity Logo SVG with Perfect Path - Visible on Mobile now */}
             <div className="relative w-10 h-6 sm:w-14 sm:h-8">
                <svg viewBox="0 0 100 50" className="w-full h-full drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]">
                    <defs>
                    <linearGradient id="navInfinityGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#f97316" /> {/* Orange */}
                        <stop offset="50%" stopColor="#84cc16" /> {/* Lime/Green */}
                        <stop offset="100%" stopColor="#0ea5e9" /> {/* Blue */}
                    </linearGradient>
                    </defs>
                    {/* Symmetrical Infinity Path */}
                    <path 
                    d="M 50 25 C 65 5 90 5 90 25 C 90 45 65 45 50 25 C 35 5 10 5 10 25 C 10 45 35 45 50 25 Z"
                    fill="none" 
                    stroke="url(#navInfinityGradient)" 
                    strokeWidth="8" 
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    />
                    {/* Small Arrow on top right loop */}
                    <path d="M 75 9 L 82 12 L 75 16" fill="none" stroke="#0ea5e9" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    {/* Small Arrow on bottom left loop */}
                    <path d="M 25 41 L 18 38 L 25 34" fill="none" stroke="#f97316" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
             </div>
             <div className="flex flex-col leading-none">
                <span className="font-arcade font-bold text-white text-lg sm:text-xl tracking-widest group-hover:text-cyber-cyan transition-colors">
                  FINAL REBOOT
                </span>
                <span className="font-tech text-[10px] sm:text-xs text-gray-400 tracking-[0.3em] sm:tracking-[0.4em] group-hover:text-white transition-colors">
                  VERSION 2.5
                </span>
             </div>
          </div>

          {/* Center Links (Desktop) */}
          <div className="hidden md:flex items-center space-x-8">
             {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => handleNavClick(link.href)}
                  className={`font-arcade transition-colors text-sm uppercase tracking-widest hover:shadow-[0_0_10px_rgba(255,255,255,0.3)] ${link.href === '#team' ? 'text-cyber-cyan hover:text-white' : 'text-gray-300 hover:text-white'}`}
                >
                  {link.name}
                </button>
              ))}
          </div>

          {/* Right Brand: Student Ambassador */}
          <div className="flex items-center space-x-4">
             <div className="hidden lg:flex flex-col items-end leading-none">
                 <span className="font-tech text-white font-bold text-sm">Google Student</span>
                 <span className="font-tech text-gray-400 text-xs">Ambassador</span>
             </div>
             <button 
                onClick={() => handleNavClick('#register')}
                className="hidden sm:block bg-cyber-purple/20 border border-cyber-purple text-cyber-purple px-4 py-2 rounded font-arcade text-xs sm:text-sm hover:bg-cyber-purple hover:text-black transition-all hover:shadow-[0_0_15px_#ff00ff]"
              >
                REGISTER
              </button>
             <div className="md:hidden ml-2">
                <button
                onClick={() => setIsOpen(!isOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white focus:outline-none"
                >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-black/95 backdrop-blur-xl border-b border-white/10">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.href)}
                className="text-gray-300 hover:text-cyber-cyan block w-full text-left px-3 py-2 rounded-md text-base font-medium font-tech uppercase"
              >
                {link.name}
              </button>
            ))}
             <button 
                onClick={() => handleNavClick('#register')}
                className="w-full text-left px-3 py-2 mt-2 text-cyber-purple font-arcade border border-cyber-purple/30 rounded bg-cyber-purple/10"
              >
                REGISTER NOW
              </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;