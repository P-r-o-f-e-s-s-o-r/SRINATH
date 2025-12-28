import React from 'react';
import { X, Linkedin } from 'lucide-react';
import { TEAM_MEMBERS } from '../constants';

interface TeamModalProps {
  onClose: () => void;
}

const TeamModal: React.FC<TeamModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fade-in" onClick={onClose}>
      <div className="relative w-full max-w-2xl bg-cyber-dark border border-cyber-cyan/30 rounded-xl shadow-[0_0_50px_rgba(0,240,255,0.1)] overflow-hidden flex flex-col max-h-[85vh]" onClick={e => e.stopPropagation()}>
        
        {/* Header */}
        <div className="p-6 border-b border-white/10 flex justify-between items-center bg-black/50">
          <div>
            <h2 className="font-arcade text-2xl text-white">Top Contributors</h2>
            <p className="font-tech text-cyber-cyan text-sm tracking-wider">TEAM FR 2.5</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
            <X size={24} />
          </button>
        </div>

        {/* List */}
        <div className="overflow-y-auto p-6 space-y-4 custom-scrollbar">
          {TEAM_MEMBERS.map((member, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-white/5 border border-white/5 rounded-lg hover:border-cyber-purple/50 transition-colors group">
              <span className="font-tech text-lg text-gray-200 group-hover:text-white capitalize">{member.name}</span>
              <a 
                href={member.linkedin} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-[#0077b5]/20 text-[#0077b5] border border-[#0077b5]/50 rounded hover:bg-[#0077b5] hover:text-white transition-all font-tech text-sm font-bold uppercase"
              >
                <Linkedin size={16} />
                <span className="hidden sm:inline">Connect</span>
              </a>
            </div>
          ))}
        </div>
        
        {/* Footer decoration */}
        <div className="h-1 w-full bg-gradient-to-r from-cyber-cyan via-cyber-purple to-cyber-cyan"></div>
      </div>
    </div>
  );
};

export default TeamModal;