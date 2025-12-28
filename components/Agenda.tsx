import React, { useState } from 'react';
import { SectionTitle } from './UI';
import { SCHEDULE, TRACKS } from '../constants';
import { TimeSlot, EventSession } from '../types';
import { Clock, User, ChevronDown, ChevronUp, Network, X } from 'lucide-react';

const Agenda: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TimeSlot>('Morning');
  const [expandedEvent, setExpandedEvent] = useState<string | null>(null);
  const [filterTrack, setFilterTrack] = useState<string>('ALL');
  const [showVisualization, setShowVisualization] = useState(false);

  const tabs: TimeSlot[] = ['Morning', 'Afternoon', 'Evening'];

  const filteredEvents = SCHEDULE[activeTab].filter(
    (event) => filterTrack === 'ALL' || event.trackId === filterTrack
  );

  const getTrackColor = (trackId: string) => {
    switch(trackId) {
      case 'T1': return 'text-cyber-cyan border-cyber-cyan';
      case 'T2': return 'text-cyber-purple border-cyber-purple';
      case 'T3': return 'text-cyber-green border-cyber-green';
      default: return 'text-white border-white';
    }
  };

  const getTrackName = (trackId: string) => {
    return TRACKS.find(t => t.id === trackId)?.title || trackId;
  }

  const getTypeBadge = (type: string) => {
      switch(type) {
          case 'Speaking Session': return 'bg-blue-900/50 text-blue-200 border-blue-500';
          case 'Workshop': return 'bg-orange-900/50 text-orange-200 border-orange-500';
          case 'Contest': return 'bg-red-900/50 text-red-200 border-red-500';
          default: return 'bg-gray-800 text-gray-300 border-gray-500';
      }
  }

  return (
    <section id="agenda" className="py-20 bg-grid-pattern relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle title="Execution Schedule" subtitle="Synchronize Your Clocks" />

        {/* Controls */}
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          <button
             onClick={() => setFilterTrack('ALL')}
             className={`px-6 py-2 rounded font-tech uppercase text-sm border transition-all ${filterTrack === 'ALL' ? 'bg-white text-black border-white shadow-[0_0_15px_rgba(255,255,255,0.4)]' : 'bg-transparent text-gray-400 border-gray-700 hover:border-white'}`}
          >
            All Tracks
          </button>
          
          <button
             onClick={() => setShowVisualization(true)}
             className="px-6 py-2 rounded font-tech uppercase text-sm border bg-cyber-purple/10 text-cyber-purple border-cyber-purple hover:bg-cyber-purple hover:text-black hover:shadow-[0_0_20px_#ff00ff] transition-all flex items-center gap-2"
          >
            <Network size={16} />
            Visualize
          </button>
        </div>

        {/* Time Tabs */}
        <div className="flex justify-center mb-8 border-b border-white/10 w-full overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 sm:px-8 py-3 sm:py-4 font-arcade text-sm sm:text-lg transition-all relative whitespace-nowrap ${
                activeTab === tab 
                  ? 'text-white bg-white/5 border-t border-l border-r border-white/20 rounded-t-lg' 
                  : 'text-gray-500 hover:text-white'
              }`}
            >
              {tab}
              {activeTab === tab && (
                <div className="absolute bottom-0 left-0 w-full h-[2px] bg-cyber-cyan shadow-[0_0_10px_#00f0ff]"></div>
              )}
            </button>
          ))}
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((event) => {
             const isExpanded = expandedEvent === event.id;
             const trackColor = getTrackColor(event.trackId);
             
             return (
              <div 
                key={event.id}
                className={`bg-cyber-dark/80 backdrop-blur border border-white/10 rounded-lg overflow-hidden transition-all duration-300 hover:border-white/30 flex flex-col ${isExpanded ? 'lg:col-span-2 lg:row-span-2' : ''}`}
              >
                {/* Header Strip */}
                <div className={`h-1 w-full bg-gradient-to-r from-transparent via-current to-transparent opacity-50 ${trackColor.split(' ')[0]}`}></div>
                
                <div className="p-6 flex flex-col h-full">
                  <div className="flex justify-between items-start mb-4">
                    <span className={`text-[10px] sm:text-xs font-bold px-2 py-1 rounded border ${getTypeBadge(event.type)} font-tech uppercase`}>
                      {event.type}
                    </span>
                    <span className={`text-[10px] sm:text-xs font-bold px-2 py-1 rounded border bg-transparent font-tech uppercase ${trackColor}`}>
                       {event.trackId}
                    </span>
                  </div>

                  <div className="flex items-center text-gray-400 text-sm font-tech mb-2">
                    <Clock size={14} className="mr-2" />
                    {event.timeStart} - {event.timeEnd}
                  </div>

                  <h3 className="font-arcade text-xl text-white mb-2 leading-tight group-hover:text-cyber-cyan transition-colors">
                    {event.title}
                  </h3>

                  <p className="font-tech text-gray-400 text-sm mb-4 line-clamp-2">
                    {event.description}
                  </p>

                  <div className="mt-auto pt-4 border-t border-white/10 flex items-center justify-between">
                     <div className="flex items-center space-x-2">
                       <div className="w-8 h-8 rounded-full bg-gray-700 overflow-hidden">
                         <img src={event.image} alt={event.hostName} className="w-full h-full object-cover" />
                       </div>
                       <span className="font-tech text-sm text-white">{event.hostName}</span>
                     </div>
                     <button 
                        onClick={() => setExpandedEvent(isExpanded ? null : event.id)}
                        className="text-gray-400 hover:text-white transition-colors"
                     >
                       {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                     </button>
                  </div>

                  {/* Expanded Content */}
                  {isExpanded && (
                    <div className="mt-6 pt-4 border-t border-white/10 animate-fade-in">
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                           <div className="font-tech text-gray-300 text-sm">
                               <p className="mb-2"><strong className="text-white">Full Description:</strong></p>
                               <p>This session dives deep into the methodologies of {event.title}. Expect rigorous analysis and forward-thinking paradigms suitable for the {getTrackName(event.trackId)} track.</p>
                           </div>
                           <div className="bg-black/40 p-4 rounded border border-white/10">
                               <p className="font-arcade text-xs text-gray-500 mb-2">SESSION STATUS</p>
                               <div className="flex items-center text-cyber-green font-bold font-tech">
                                   <div className="w-2 h-2 bg-cyber-green rounded-full animate-pulse mr-2"></div>
                                   SCHEDULED
                               </div>
                           </div>
                       </div>
                    </div>
                  )}
                </div>
              </div>
             );
          })}
        </div>
        
        {filteredEvents.length === 0 && (
            <div className="text-center py-20 text-gray-500 font-tech text-xl">
                NO DATA FOUND FOR THIS FILTER CONFIGURATION.
            </div>
        )}
      </div>

      {/* Visualization Modal */}
      {showVisualization && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fade-in" 
          onClick={() => setShowVisualization(false)}
        >
          <div 
            className="relative max-w-7xl w-full h-[90vh] bg-black border border-white/20 rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(0,240,255,0.1)] flex flex-col" 
            onClick={e => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex justify-between items-center p-4 sm:p-6 border-b border-white/10 bg-white/5">
              <div className="flex items-center gap-3">
                 <Network className="text-cyber-cyan" size={24} />
                 <h3 className="font-arcade text-xl sm:text-2xl text-white tracking-wide">
                    Event Structure <span className="text-cyber-purple">Visualization</span>
                 </h3>
              </div>
              <button 
                onClick={() => setShowVisualization(false)}
                className="text-gray-400 hover:text-white hover:bg-white/10 p-2 rounded-full transition-colors"
              >
                <X size={28} />
              </button>
            </div>

            {/* Modal Content */}
            <div className="flex-1 overflow-auto p-4 bg-grid-pattern flex items-center justify-center">
              <img 
                src="https://i.postimg.cc/zfXjVtKG/FR-2-5-(3).png" 
                alt="FR 2.5 Event Structure Flowchart" 
                className="max-w-full max-h-full object-contain shadow-2xl rounded"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Agenda;