import React from 'react';

export const GlitchText: React.FC<{ text: string; className?: string }> = ({ text, className = '' }) => {
  return (
    <div className={`relative inline-block group ${className}`}>
      <span className="relative z-10">{text}</span>
      <span className="absolute top-0 left-0 -z-10 w-full h-full text-cyber-cyan opacity-0 group-hover:opacity-70 group-hover:animate-glitch group-hover:translate-x-[2px]">
        {text}
      </span>
      <span className="absolute top-0 left-0 -z-10 w-full h-full text-cyber-purple opacity-0 group-hover:opacity-70 group-hover:animate-glitch group-hover:-translate-x-[2px] animation-delay-100">
        {text}
      </span>
    </div>
  );
};

export const SectionTitle: React.FC<{ title: string; subtitle: string; align?: 'left' | 'center' }> = ({ title, subtitle, align = 'center' }) => {
  return (
    <div className={`mb-12 ${align === 'center' ? 'text-center' : 'text-left'}`}>
      <h2 className="font-arcade text-3xl md:text-5xl font-bold text-white mb-2 uppercase tracking-widest relative inline-block">
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan to-cyber-purple">
          {title}
        </span>
        <div className="absolute -bottom-2 left-0 w-full h-1 bg-cyber-cyan shadow-[0_0_10px_#00f0ff]"></div>
      </h2>
      <p className="font-tech text-cyber-gray mt-4 text-lg md:text-xl tracking-wide uppercase">
        {subtitle}
      </p>
    </div>
  );
};

export const NeonButton: React.FC<{ 
  children: React.ReactNode; 
  variant?: 'primary' | 'secondary'; 
  className?: string;
  onClick?: () => void;
}> = ({ children, variant = 'primary', className = '', onClick }) => {
  const baseClasses = "relative px-8 py-3 font-arcade uppercase font-bold tracking-wider transition-all duration-300 clip-path-polygon";
  
  const variants = {
    primary: "bg-cyber-cyan/10 border-2 border-cyber-cyan text-cyber-cyan hover:bg-cyber-cyan hover:text-black hover:shadow-[0_0_20px_#00f0ff]",
    secondary: "bg-cyber-purple/10 border-2 border-cyber-purple text-cyber-purple hover:bg-cyber-purple hover:text-black hover:shadow-[0_0_20px_#ff00ff]",
  };

  return (
    <button onClick={onClick} className={`${baseClasses} ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
};