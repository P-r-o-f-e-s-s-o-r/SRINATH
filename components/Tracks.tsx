import React from 'react';
import { SectionTitle } from './UI';
import { TRACKS } from '../constants';
import { Cpu, Brain, Rocket, LucideIcon } from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  Cpu: Cpu,
  Brain: Brain,
  Rocket: Rocket
};

const Tracks: React.FC = () => {
  return (
    <section id="tracks" className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle title="Data Streams" subtitle="Choose Your Path" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TRACKS.map((track) => {
            const Icon = iconMap[track.iconName];
            
            // Dynamic styling based on track color logic (simplified map)
            const colorClass = track.id === 'T1' ? 'cyan' : track.id === 'T2' ? 'purple' : 'green';
            const borderColor = track.id === 'T1' ? 'border-cyber-cyan' : track.id === 'T2' ? 'border-cyber-purple' : 'border-cyber-green';
            const shadowColor = track.id === 'T1' ? 'shadow-cyber-cyan/20' : track.id === 'T2' ? 'shadow-cyber-purple/20' : 'shadow-cyber-green/20';
            const textColor = track.id === 'T1' ? 'text-cyber-cyan' : track.id === 'T2' ? 'text-cyber-purple' : 'text-cyber-green';

            return (
              <div 
                key={track.id}
                className={`bg-black/60 border ${borderColor} p-8 rounded-xl backdrop-blur-md relative group hover:transform hover:-translate-y-2 transition-all duration-300 hover:shadow-2xl ${shadowColor}`}
              >
                <div className={`absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity ${textColor}`}>
                  <Icon size={120} strokeWidth={1} />
                </div>
                
                <div className={`w-16 h-16 rounded-full border-2 ${borderColor} flex items-center justify-center mb-6 bg-white/5`}>
                  <Icon className={textColor} size={32} />
                </div>

                <h3 className="font-arcade text-2xl text-white mb-2">{track.title}</h3>
                <div className={`h-1 w-12 ${textColor === 'text-cyber-cyan' ? 'bg-cyber-cyan' : textColor === 'text-cyber-purple' ? 'bg-cyber-purple' : 'bg-cyber-green'} mb-4`}></div>
                
                <p className="font-tech text-gray-400 text-lg mb-6 min-h-[3.5rem]">
                  {track.description}
                </p>

                <div className="flex items-center justify-between mt-auto">
                   <span className="font-arcade text-sm text-gray-500">6 EVENTS</span>
                   <button className={`font-tech uppercase text-sm font-bold ${textColor} group-hover:underline decoration-2 underline-offset-4`}>
                     View Details &rarr;
                   </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Tracks;