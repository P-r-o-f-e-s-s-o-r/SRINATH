import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Tracks from './components/Tracks';
import Agenda from './components/Agenda';
import JoinGroup from './components/JoinGroup';
import Register from './components/Register';
import Footer from './components/Footer';
import RegistrationPage from './components/RegistrationPage';
import TeamModal from './components/TeamModal';

type ViewState = 'home' | 'registration';

function App() {
  const [view, setView] = useState<ViewState>('home');
  const [showTeamModal, setShowTeamModal] = useState(false);

  const navigateToHome = () => {
    setView('home');
    // Optional: Scroll to top when going home
    window.scrollTo(0, 0);
  };

  const navigateToRegistration = () => {
    setView('registration');
    window.scrollTo(0, 0);
  };

  return (
    <div className="bg-black min-h-screen text-white selection:bg-cyber-cyan selection:text-black overflow-x-hidden">
      {/* Pass navigation handler to Navbar */}
      <Navbar 
        onNavigateHome={navigateToHome} 
        currentView={view} 
        onShowTeam={() => setShowTeamModal(true)}
      />
      
      <main>
        {view === 'home' ? (
          <>
            <Hero />
            <About />
            <Tracks />
            <Agenda />
            <JoinGroup />
            {/* Pass navigation handler to Register component */}
            <Register onStartRegistration={navigateToRegistration} />
          </>
        ) : (
          <RegistrationPage onBackToHome={navigateToHome} />
        )}
      </main>
      
      <Footer />

      {/* Team Modal Overlay */}
      {showTeamModal && <TeamModal onClose={() => setShowTeamModal(false)} />}
    </div>
  );
}

export default App;