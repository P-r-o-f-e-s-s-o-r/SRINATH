import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black border-t border-white/10 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
            <div className="mb-6 md:mb-0 text-center md:text-left">
                <h3 className="font-arcade text-2xl text-white mb-2">
                    FR<span className="text-cyber-cyan">2.5</span>
                </h3>
                <p className="font-tech text-gray-500 text-sm">
                    Google Student Ambassadors
                </p>
            </div>
            
            <div className="flex space-x-6">
                <a href="https://www.linkedin.com/company/final-review/" target="_blank" rel="noopener noreferrer" className="font-tech text-gray-400 hover:text-cyber-cyan transition-colors">LinkedIn</a>
                <a href="https://www.instagram.com/finalreboot2025/" target="_blank" rel="noopener noreferrer" className="font-tech text-gray-400 hover:text-cyber-cyan transition-colors">Instagram</a>
                <a href="https://chat.whatsapp.com/FO4wAH4yyF05bfVdVQgeuW" target="_blank" rel="noopener noreferrer" className="font-tech text-gray-400 hover:text-cyber-cyan transition-colors">WhatsApp</a>
            </div>
        </div>

        <div className="border-t border-white/5 pt-8 text-center md:text-left flex flex-col md:flex-row justify-between items-center text-sm font-tech text-gray-600">
            <p>&copy; 2025 Google Student Ambassadors. All Systems Go.</p>
            <div className="mt-4 md:mt-0 space-x-4">
                <a href="#" className="hover:text-white">Privacy Protocol</a>
                <a href="#" className="hover:text-white">Terms of Deployment</a>
            </div>
        </div>
        
        <div className="mt-8 text-center">
            <p className="font-arcade text-xs text-cyber-purple tracking-[0.2em] opacity-50">
                END OF LINE_
            </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;