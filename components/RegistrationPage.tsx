import React, { useState, useEffect } from 'react';
import { REGISTRATION_TRACKS_DATA } from '../constants';
import { ArrowLeft, Clock, ExternalLink } from 'lucide-react';
import { NeonButton, SectionTitle } from './UI';

interface RegistrationPageProps {
  onBackToHome: () => void;
}

const RegistrationPage: React.FC<RegistrationPageProps> = ({ onBackToHome }) => {
  const [selectedTrackId, setSelectedTrackId] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [selectedTrackId]);

  const selectedTrack = REGISTRATION_TRACKS_DATA.find(t => t.id === selectedTrackId);

  return (
    <div className="min-h-screen bg-black pt-28 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-x-hidden">
      {/* Background Ambience */}
      <div className="fixed inset-0 bg-stars pointer-events-none opacity-40"></div>
      <div className="fixed top-0 left-0 w-full h-full bg-grid-pattern opacity-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        <button 
            onClick={selectedTrackId ? () => setSelectedTrackId(null) : onBackToHome}
            className="flex items-center text-gray-400 hover:text-white transition-colors mb-8 font-tech uppercase tracking-wider group"
        >
            <ArrowLeft className="mr-2 group-hover:-translate-x-1 transition-transform" size={20} />
            {selectedTrackId ? 'Back to Tracks' : 'Back to Home'}
        </button>

        {!selectedTrackId ? (
          /* Track Selection View */
          <div className="flex flex-col items-center justify-center min-h-[60vh]">
            <SectionTitle title="Select Your Path" subtitle="Choose a Track to View Schedule" />
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl mt-8">
              {REGISTRATION_TRACKS_DATA.map((track) => (
                <button
                  key={track.id}
                  onClick={() => setSelectedTrackId(track.id)}
                  className={`relative p-10 rounded-xl border-2 bg-black/50 backdrop-blur-sm transition-all duration-300 group ${track.glowClass}`}
                >
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80 rounded-xl z-0"></div>
                  
                  <div className="relative z-10 flex flex-col items-center justify-center h-48 sm:h-64">
                    <h3 className="font-arcade text-3xl sm:text-4xl font-bold tracking-widest mb-4">{track.title}</h3>
                    <p className="font-tech text-gray-400 text-sm uppercase tracking-[0.2em] group-hover:text-white transition-colors">
                        View Events
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        ) : (
          /* Event List View */
          <div className="animate-fade-in">
             <div className="text-center mb-16">
                 <h2 className={`font-arcade text-4xl md:text-6xl mb-4 ${selectedTrack?.titleColor}`}>
                     {selectedTrack?.title}
                 </h2>
                 <div className={`h-1 w-32 mx-auto ${selectedTrack?.titleColor === 'text-red-500' ? 'bg-red-500' : selectedTrack?.titleColor === 'text-blue-500' ? 'bg-blue-500' : 'bg-green-500'}`}></div>
                 <p className="font-tech text-gray-400 mt-4 text-sm md:text-lg">Click on an event to proceed with registration.</p>
             </div>

             <div className="max-w-4xl mx-auto space-y-6">
                 {selectedTrack?.events.map((event, index) => {
                     const isClickable = !!event.gformUrl;
                     
                     const content = (
                         <>
                            <div className="flex items-center text-cyber-cyan font-tech whitespace-nowrap min-w-[160px] border-b sm:border-b-0 sm:border-r border-white/10 pb-2 sm:pb-0 pr-4">
                                <Clock size={18} className="mr-2" />
                                {event.time}
                            </div>
                            <div className="flex-1">
                                <h4 className="font-arcade text-xl text-white group-hover:text-cyber-cyan transition-colors">{event.title}</h4>
                            </div>
                            {isClickable && (
                                <div className="hidden sm:flex text-gray-500 group-hover:text-white transition-colors">
                                    <ExternalLink size={20} />
                                </div>
                            )}
                         </>
                     );

                     return isClickable ? (
                         <a 
                            key={index}
                            href={event.gformUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-white/5 border border-white/10 rounded-lg p-6 flex flex-col sm:flex-row sm:items-center gap-4 hover:bg-white/10 transition-colors hover:border-white/30 cursor-pointer group"
                         >
                            {content}
                         </a>
                     ) : (
                         <div 
                            key={index}
                            className="bg-white/5 border border-white/10 rounded-lg p-6 flex flex-col sm:flex-row sm:items-center gap-4 opacity-70"
                            onClick={() => alert("Registration link coming soon.")}
                         >
                             {content}
                         </div>
                     );
                 })}
             </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default RegistrationPage;