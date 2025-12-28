import React from 'react';
import { SectionTitle } from './UI';
import { Terminal, Shield, Zap } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 relative bg-cyber-dark/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div>
            <SectionTitle title="System Diagnostics" subtitle="About Final Reboot 2.5" align="left" />
            <div className="font-tech text-lg text-gray-300 space-y-6 leading-relaxed">
              <p>
                <strong className="text-cyber-cyan">INITIATING FINAL SEQUENCE...</strong> 
                The Google Student Ambassadors program is concluding its historic run. 
                Final Reboot 2.5 isn't just an event; it's a legacy dump. A final upload of knowledge, 
                passion, and innovation before we sign off.
              </p>
              <p>
                We've curated a 1-day immersive online experience designed to push the boundaries of 
                what a virtual tech fest can be. From quantum computing to generative art, we are 
                leaving no sector unexplored.
              </p>
              <p className="border-l-4 border-cyber-purple pl-4 italic text-white">
                "Our mission is simple: Execute one last perfect run. Create a memory that persists 
                long after the servers power down."
              </p>
            </div>
          </div>

          <div className="relative">
            {/* Visual Representation */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-black/40 border border-cyber-cyan/30 p-6 rounded-lg backdrop-blur-sm transform hover:-translate-y-2 transition-transform duration-300 group">
                <Terminal className="text-cyber-cyan mb-4 group-hover:animate-pulse" size={40} />
                <h3 className="font-arcade text-white text-xl mb-2">Speaking</h3>
                <p className="font-tech text-gray-400">8 High-level sessions from industry leaders.</p>
              </div>
              <div className="bg-black/40 border border-cyber-purple/30 p-6 rounded-lg backdrop-blur-sm transform hover:-translate-y-2 transition-transform duration-300 mt-8 group">
                <Shield className="text-cyber-purple mb-4 group-hover:animate-pulse" size={40} />
                <h3 className="font-arcade text-white text-xl mb-2">Contests</h3>
                <p className="font-tech text-gray-400">4 Competitive tracks to test your skills.</p>
              </div>
              <div className="bg-black/40 border border-cyber-green/30 p-6 rounded-lg backdrop-blur-sm transform hover:-translate-y-2 transition-transform duration-300 group">
                <Zap className="text-cyber-green mb-4 group-hover:animate-pulse" size={40} />
                <h3 className="font-arcade text-white text-xl mb-2">Workshops</h3>
                <p className="font-tech text-gray-400">6 Hands-on labs to build real projects.</p>
              </div>
               <div className="bg-gradient-to-br from-cyber-cyan/20 to-cyber-purple/20 p-6 rounded-lg backdrop-blur-sm flex items-center justify-center mt-8">
                <div className="text-center">
                    <span className="font-arcade text-4xl text-white block">100%</span>
                    <span className="font-tech text-cyber-cyan uppercase tracking-wider">Online</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;