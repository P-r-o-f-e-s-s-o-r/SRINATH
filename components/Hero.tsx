import React, { useState, useEffect, useMemo } from 'react';
import { NeonButton } from './UI';
import { Calendar, Clock, Layers } from 'lucide-react';

const InfinityIcon = () => (
  <svg viewBox="0 0 100 50" className="w-16 h-8 sm:w-20 sm:h-10 md:w-32 md:h-16 lg:w-48 lg:h-24 mx-1 sm:mx-2 drop-shadow-[0_0_15px_rgba(255,255,255,0.4)]">
    <defs>
      <linearGradient id="infinityGradient" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#f97316" /> {/* Orange */}
        <stop offset="45%" stopColor="#84cc16" /> {/* Lime/Green */}
        <stop offset="55%" stopColor="#10b981" /> {/* Emerald */}
        <stop offset="100%" stopColor="#0ea5e9" /> {/* Blue */}
      </linearGradient>
    </defs>
    {/* Perfect Loop Path */}
    <path 
      d="M 50 25 C 65 5 90 5 90 25 C 90 45 65 45 50 25 C 35 5 10 5 10 25 C 10 45 35 45 50 25 Z" 
      fill="none" 
      stroke="url(#infinityGradient)" 
      strokeWidth="6" 
      strokeLinecap="round"
      className="animate-pulse"
    />
    {/* Decorative Arrows matching flow */}
    {/* Top Right Flowing Right */}
    <path d="M 75 9 L 82 12 L 75 16" fill="none" stroke="#0ea5e9" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    {/* Bottom Left Flowing Right (returning to center) */}
    <path d="M 25 41 L 18 38 L 25 34" fill="none" stroke="#f97316" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const FourPointStar = () => (
    <div className="relative w-16 h-16 sm:w-24 sm:h-24 md:w-32 md:h-32 mb-6 md:mb-8 animate-float">
        <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
            <path d="M50 0 C50 0 60 40 100 50 C60 60 50 100 50 100 C50 100 40 60 0 50 C40 40 50 0 50 0Z" fill="url(#starGradient)" />
            <defs>
                <linearGradient id="starGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#f97316" />
                    <stop offset="50%" stopColor="#22c55e" />
                    <stop offset="100%" stopColor="#0ea5e9" />
                </linearGradient>
            </defs>
        </svg>
        {/* Bracket underneath */}
         <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-16 h-4 border-b-4 border-l-4 border-r-4 border-white/20 rounded-b-xl"></div>
    </div>
);

const CyberParticles: React.FC = () => {
    // Generate static random data for particles
    const particles = useMemo(() => {
        return Array.from({ length: 40 }).map((_, i) => ({
            id: i,
            left: Math.random() * 100,
            size: Math.random() * 3 + 1, // 1-4px
            duration: Math.random() * 15 + 10, // 10-25s
            delay: Math.random() * -30, // Negative delay for instant presence
            isCyan: Math.random() > 0.5,
        }));
    }, []);

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
            {particles.map((p) => (
                <div
                    key={p.id}
                    className={`absolute rounded-sm ${p.isCyan ? 'bg-cyber-cyan' : 'bg-cyber-purple'}`}
                    style={{
                        left: `${p.left}%`,
                        width: `${p.size}px`,
                        height: `${p.size}px`,
                        boxShadow: `0 0 ${p.size * 2}px ${p.isCyan ? '#00f0ff' : '#ff00ff'}`,
                        animation: `cyber-rise ${p.duration}s linear infinite`,
                        animationDelay: `${p.delay}s`,
                        opacity: 0, // Handled by keyframes
                    }}
                />
            ))}
            <style>{`
                @keyframes cyber-rise {
                    0% { top: 110%; opacity: 0; }
                    10% { opacity: 0.5; }
                    50% { opacity: 0.8; }
                    90% { opacity: 0.5; }
                    100% { top: -20%; opacity: 0; }
                }
            `}</style>
        </div>
    );
};

const Hero: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const targetDate = new Date('2025-12-30T09:00:00').getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);
        setTimeLeft({ days, hours, minutes, seconds });
      } else {
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const scrollToRegister = () => {
    document.getElementById('register')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center pt-24 pb-12 sm:pt-20 overflow-hidden bg-black">
      
      {/* 1. Background: Stars */}
      <div className="absolute inset-0 bg-stars pointer-events-none opacity-60"></div>
      
      {/* 2. Cyberpunk Particles */}
      <CyberParticles />
      
      {/* Horizon Glow (Earth Atmosphere) */}
      <div className="absolute -bottom-1/2 left-1/2 transform -translate-x-1/2 w-[150%] h-full rounded-[100%] bg-[radial-gradient(circle_at_center,_#0ea5e9_0%,_transparent_70%)] opacity-30 blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-blue-900/20 to-transparent pointer-events-none"></div>

      <div className="relative z-10 flex flex-col items-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Logo Graphic */}
        <FourPointStar />

        {/* Main Title Stacked */}
        <h1 className="flex flex-col items-center leading-none">
          <span className="font-arcade font-black text-5xl sm:text-6xl md:text-8xl lg:text-9xl text-white tracking-widest drop-shadow-[0_0_20px_rgba(255,255,255,0.4)]">
            FINAL
          </span>
          
          <div className="flex items-center mt-2 md:mt-4">
             <span className="font-arcade font-bold text-4xl sm:text-5xl md:text-7xl lg:text-8xl text-white tracking-wider">
               REB
             </span>
             
             {/* Infinity Loop */}
             <InfinityIcon />
             
             <span className="font-arcade font-bold text-4xl sm:text-5xl md:text-7xl lg:text-8xl text-white tracking-wider mr-2 sm:mr-4">
               T
             </span>
             
             <span className="font-tech font-bold text-3xl sm:text-4xl md:text-6xl text-white opacity-90">
               2.5
             </span>
          </div>
        </h1>

        <p className="font-tech text-lg sm:text-xl md:text-2xl text-blue-200 mt-6 sm:mt-8 mb-8 sm:mb-10 max-w-2xl mx-auto tracking-wide drop-shadow-md px-2">
          The Final Convergence. Google Student Ambassadors.
        </p>

        {/* Stats Row */}
        <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mb-8 sm:mb-12 font-tech text-sm sm:text-lg bg-black/30 backdrop-blur-md px-4 sm:px-6 py-3 rounded-full border border-white/10">
          <div className="flex items-center space-x-2 text-gray-300">
            <Layers className="text-cyber-cyan w-4 h-4 sm:w-5 sm:h-5" />
            <span>3 Tracks</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-300">
             <div className="h-4 w-[1px] bg-gray-600 mx-2 hidden md:block"></div>
            <span>18 Events</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-300">
             <div className="h-4 w-[1px] bg-gray-600 mx-2 hidden md:block"></div>
            <Clock className="text-cyber-purple w-4 h-4 sm:w-5 sm:h-5" />
            <span className="hidden sm:inline">9:00 AM - 8:30 PM</span>
            <span className="sm:hidden">09:00 - 20:30</span>
          </div>
           <div className="flex items-center space-x-2 text-gray-300">
             <div className="h-4 w-[1px] bg-gray-600 mx-2 hidden md:block"></div>
            <Calendar className="text-cyber-green w-4 h-4 sm:w-5 sm:h-5" />
            <span className="hidden sm:inline">DEC 30, 2025</span>
            <span className="sm:hidden">DEC 30</span>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-12 sm:mb-16 w-full sm:w-auto">
          <NeonButton onClick={scrollToRegister} className="w-full sm:w-auto text-lg sm:text-xl px-8 sm:px-12 py-3 sm:py-4 shadow-[0_0_30px_rgba(0,240,255,0.2)]">
            Join the Battle
          </NeonButton>
        </div>

        {/* Countdown */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 max-w-3xl mx-auto p-4 md:p-6 rounded-xl relative overflow-hidden group bg-white/5 backdrop-blur-sm border border-white/10">
          {Object.entries(timeLeft).map(([unit, value]) => (
            <div key={unit} className="flex flex-col items-center">
              <span className="font-arcade text-3xl md:text-5xl text-white font-bold tabular-nums drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
                {String(value).padStart(2, '0')}
              </span>
              <span className="font-tech text-blue-300 text-xs md:text-sm uppercase tracking-widest mt-2">{unit}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;