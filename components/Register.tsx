import React from 'react';
import { NeonButton, GlitchText } from './UI';
import { CheckCircle } from 'lucide-react';

interface RegisterProps {
  onStartRegistration?: () => void;
}

const Register: React.FC<RegisterProps> = ({ onStartRegistration }) => {
  return (
    <section id="register" className="py-24 relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-black">
            <div className="absolute inset-0 bg-grid-pattern opacity-20"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyber-cyan/10 rounded-full blur-[120px]"></div>
        </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-block mb-6 animate-bounce">
            <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded uppercase tracking-widest font-tech">
                Final Call
            </span>
        </div>
        
        <h2 className="font-arcade text-4xl md:text-6xl text-white mb-8">
          <span className="text-cyber-cyan">REGISTRATION</span>
        </h2>
        
        <p className="font-tech text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
            This is your last chance to be part of the Google Student Ambassadors history. 
            Registration closes in <span className="text-cyber-purple font-bold">48 hours</span>.
        </p>

        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 md:p-12 mb-12 shadow-2xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left mb-10">
                <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                        <CheckCircle className="text-cyber-green" size={24} />
                        <span className="text-white font-tech text-lg">Access to all 18 Sessions</span>
                    </div>
                    <div className="flex items-center space-x-3">
                        <CheckCircle className="text-cyber-green" size={24} />
                        <span className="text-white font-tech text-lg">Special Event access</span>
                    </div>
                    <div className="flex items-center space-x-3">
                        <CheckCircle className="text-cyber-green" size={24} />
                        <span className="text-white font-tech text-lg">Participation Certificate</span>
                    </div>
                </div>
                <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                        <CheckCircle className="text-cyber-green" size={24} />
                        <span className="text-white font-tech text-lg">Career Networking Session</span>
                    </div>
                    <div className="flex items-center space-x-3">
                        <CheckCircle className="text-cyber-green" size={24} />
                        <span className="text-white font-tech text-lg">Contest Entry Eligibility</span>
                    </div>
                </div>
            </div>

            <div className="max-w-lg mx-auto">
                <NeonButton 
                  onClick={onStartRegistration} 
                  className="w-full py-4 text-xl"
                >
                    START REGISTRATION
                </NeonButton>
                <p className="text-xs text-gray-500 mt-4 font-tech">
                    By registering, you agree to our Terms of Service. No spam, just code.
                </p>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Register;