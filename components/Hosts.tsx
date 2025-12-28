import React from 'react';
import { SectionTitle } from './UI';
import { HOSTS } from '../constants';
import { Linkedin, Twitter } from 'lucide-react';

const Hosts: React.FC = () => {
  return (
    <section id="hosts" className="py-20 bg-cyber-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle title="System Operators" subtitle="Meet The Experts" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {HOSTS.map((host) => (
            <div key={host.id} className="group relative bg-black border border-gray-800 rounded-xl overflow-hidden hover:border-cyber-purple transition-all duration-300">
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={host.imageUrl} 
                  alt={host.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80"></div>
                
                {host.eventsCount > 1 && (
                  <div className="absolute top-4 right-4 bg-cyber-purple text-black text-xs font-bold font-arcade px-2 py-1 rounded">
                    FEATURED
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-6 relative">
                 {/* Neon Line */}
                <div className="absolute top-0 left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-cyber-purple to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>

                <h3 className="font-arcade text-xl text-white mb-1">{host.name}</h3>
                <p className="font-tech text-cyber-cyan text-sm mb-4 uppercase tracking-wider">{host.role}</p>
                
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/10">
                   <span className="text-xs text-gray-500 font-tech">Hosting {host.eventsCount} Events</span>
                   <div className="flex space-x-3">
                     <a href="#" className="text-gray-500 hover:text-white transition-colors"><Linkedin size={16} /></a>
                     <a href="#" className="text-gray-500 hover:text-white transition-colors"><Twitter size={16} /></a>
                   </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hosts;