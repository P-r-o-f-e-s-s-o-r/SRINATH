import React from 'react';
import { MessageCircle, Linkedin, Instagram, ArrowRight } from 'lucide-react';

const JoinGroup: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-black to-cyber-dark border-y border-white/5">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="font-arcade text-3xl md:text-4xl text-white mb-6">
          Join the <span className="text-cyber-green">Neural Network</span>
        </h2>
        <p className="font-tech text-xl text-gray-400 mb-10">
          Connect with 5000+ developers, designers, and innovators before the final reboot.
          Follow the hashtag <span className="text-white font-bold">#FinalReboot25</span>
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <a href="https://www.linkedin.com/company/final-review/" target="_blank" rel="noopener noreferrer" className="group bg-white/5 border border-white/10 p-6 rounded-lg hover:bg-blue-600/20 hover:border-blue-500 transition-all">
            <Linkedin className="mx-auto text-white mb-4 group-hover:scale-110 transition-transform" size={32} />
            <h3 className="font-arcade text-lg text-white mb-2">LinkedIn</h3>
            <div className="flex items-center justify-center text-blue-400 text-sm font-tech">
              Connect <ArrowRight size={14} className="ml-1" />
            </div>
          </a>

          <a href="https://chat.whatsapp.com/FO4wAH4yyF05bfVdVQgeuW" target="_blank" rel="noopener noreferrer" className="group bg-white/5 border border-white/10 p-6 rounded-lg hover:bg-green-600/20 hover:border-green-500 transition-all">
            <MessageCircle className="mx-auto text-white mb-4 group-hover:scale-110 transition-transform" size={32} />
            <h3 className="font-arcade text-lg text-white mb-2">WhatsApp</h3>
            <div className="flex items-center justify-center text-green-400 text-sm font-tech">
              Join Group <ArrowRight size={14} className="ml-1" />
            </div>
          </a>

          <a href="https://www.instagram.com/finalreboot2025/" target="_blank" rel="noopener noreferrer" className="group bg-white/5 border border-white/10 p-6 rounded-lg hover:bg-pink-600/20 hover:border-pink-500 transition-all">
            <Instagram className="mx-auto text-white mb-4 group-hover:scale-110 transition-transform" size={32} />
            <h3 className="font-arcade text-lg text-white mb-2">Instagram</h3>
            <div className="flex items-center justify-center text-pink-400 text-sm font-tech">
              Follow Us <ArrowRight size={14} className="ml-1" />
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};

export default JoinGroup;