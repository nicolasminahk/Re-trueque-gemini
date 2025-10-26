import React, { useState, useEffect } from 'react';
import { View, User, Item } from './types';
import { currentUser } from './data/mockData';
import Login from './views/Login';
import Home from './views/Home';
import Matches from './views/Matches';
import Profile from './views/Profile';
import BottomNav from './components/BottomNav';
import MatchModal from './components/MatchModal';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentView, setCurrentView] = useState<View>('HOME');
  const [matchInfo, setMatchInfo] = useState<{ user: User, item: Item } | null>(null);
  
  // Geolocation effect
  useEffect(() => {
    if (isAuthenticated) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          console.log('User location:', position.coords.latitude, position.coords.longitude);
        },
        (error) => {
          console.error('Error getting user location:', error);
        },
        { enableHighAccuracy: true }
      );
    }
  }, [isAuthenticated]);

  const handleLogin = () => {
    setIsAuthenticated(true);
    setCurrentView('HOME');
  };
  
  const handleMatch = (user: User, item: Item) => {
    setMatchInfo({ user, item });
  };
  
  const handleCloseMatchModal = () => {
    setMatchInfo(null);
  };
  
  const handleGoToChat = () => {
    setMatchInfo(null);
    setCurrentView('MATCHES');
  };

  const renderView = () => {
    switch (currentView) {
      case 'HOME':
        return <Home onMatch={handleMatch} />;
      case 'MATCHES':
        return <Matches />;
      case 'PROFILE':
        return <Profile />;
      default:
        return <Home onMatch={handleMatch} />;
    }
  };

  return (
    <div className="w-screen h-screen bg-gray-200 font-sans antialiased flex items-center justify-center p-4">
      <div className="h-full w-full mx-auto max-w-md bg-white rounded-3xl shadow-2xl relative overflow-hidden">
        {!isAuthenticated ? (
          <Login onLogin={handleLogin} />
        ) : (
          <>
            <main className="h-full w-full">
              {renderView()}
            </main>
            <BottomNav currentView={currentView} setView={setCurrentView} />
            {matchInfo && (
                <MatchModal 
                    currentUser={currentUser}
                    matchedUser={matchInfo.user}
                    matchedItem={matchInfo.item}
                    onClose={handleCloseMatchModal}
                    onGoToChat={handleGoToChat}
                />
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default App;