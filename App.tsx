
import React, { useState, useEffect } from 'react';
import { INITIAL_USER_STATE, MOCK_LESSONS, getLevelFromXP } from './constants';
import { User, RobotState } from './types';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { LessonView } from './pages/LessonView';
import { Leaderboard } from './pages/Leaderboard';
import { Championship } from './pages/Championship';
import { Profile } from './pages/Profile';
import { Button } from './components/Button';
import { LevelUpModal } from './components/LevelUpModal';
import { X, Gift } from 'lucide-react';

export default function App() {
  // Global State
  const [user, setUser] = useState<User | null>(null);
  const [currentPage, setCurrentPage] = useState('landing');
  const [currentLessonId, setCurrentLessonId] = useState<string | null>(null);
  const [showSpinModal, setShowSpinModal] = useState(false);
  const [showLevelUpModal, setShowLevelUpModal] = useState(false);
  
  // Robot State
  const [robotState, setRobotState] = useState<RobotState>({
    emotion: 'idle',
    message: '',
    isVisible: true
  });
  
  // Login Form State
  const [loginName, setLoginName] = useState('');

  // Persist User
  useEffect(() => {
    const saved = localStorage.getItem('nextgen_user');
    if (saved) setUser(JSON.parse(saved));
  }, []);

  useEffect(() => {
    if (user) localStorage.setItem('nextgen_user', JSON.stringify(user));
  }, [user]);

  // Theme Logic
  const toggleTheme = () => {
    setUser(prev => prev ? { ...prev, themePreference: prev.themePreference === 'dark' ? 'light' : 'dark' } : null);
  };

  // Mute Logic
  const toggleMute = () => {
    setUser(prev => prev ? { ...prev, isMuted: !prev.isMuted } : null);
  };

  // Navigation Logic
  const navigate = (page: string) => {
    setCurrentPage(page);
    
    // Robot Context Switching based on page
    if (page === 'dashboard') {
      setRobotState({ 
        emotion: 'happy', 
        message: `Base command active! What's our next move?`, 
        isVisible: true 
      });
    } else if (page === 'profile') {
      setRobotState({
        emotion: 'excited',
        message: "Upgrade station! Let's make you look awesome!",
        isVisible: true
      });
    } else if (page === 'leaderboard') {
      setRobotState({
        emotion: 'happy',
        message: "Look at all these coding legends!",
        isVisible: true
      });
    } else if (page === 'championship') {
      setRobotState({
        emotion: 'excited',
        message: "Welcome to the Arena! Prepare for glory!",
        isVisible: true
      });
    }
  };

  // Auth Handlers
  const handleLogin = () => {
    if (!loginName.trim()) return;
    const newUser = { ...INITIAL_USER_STATE, name: loginName };
    setUser(newUser);
    navigate('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('landing');
    setLoginName('');
    setRobotState({ emotion: 'idle', message: '', isVisible: true });
  };

  // XP & Gamification Handlers
  const handleXPGain = (amount: number, coins: number) => {
    setUser(prev => {
      if (!prev) return null;
      const newXp = prev.xp + amount;
      const oldLevel = prev.level;
      const newLevel = getLevelFromXP(newXp);
      
      if (newLevel > oldLevel) {
        setShowLevelUpModal(true);
        setRobotState({
          emotion: 'excited',
          message: `AMAZING! You reached Level ${newLevel}! My sensors are overloading with joy!`,
          isVisible: true
        });
      }

      return {
        ...prev,
        xp: newXp,
        coins: prev.coins + coins,
        level: newLevel
      };
    });
  };

  const startLesson = (id: string) => {
    setCurrentLessonId(id);
    setCurrentPage('lesson');
  };

  const completeLesson = (xp: number, coins: number) => {
    if (!user || !currentLessonId) return;
    
    // Avoid duplicate rewards for same lesson
    if (user.completedLessons.includes(currentLessonId)) {
        navigate('dashboard');
        return;
    }

    // Update streak and lesson list
    setUser(prev => {
       if(!prev) return null;
       return {
         ...prev,
         completedLessons: [...prev.completedLessons, currentLessonId],
         streak: prev.streak + 1
       }
    });

    handleXPGain(xp, coins);
    
    // Slight delay to allow modal to trigger if needed, otherwise nav
    setTimeout(() => {
        navigate('dashboard');
        if (!showLevelUpModal) {
             setRobotState({ emotion: 'excited', message: "Great job! You leveled up your brain!", isVisible: true });
        }
    }, 1500);
  };

  const winChampionship = () => {
     setUser(prev => prev ? { 
       ...prev, 
       championshipWins: prev.championshipWins + 1,
     } : null);
     
     handleXPGain(500, 200);

     setTimeout(() => {
       navigate('dashboard');
       if(!showLevelUpModal) {
          setRobotState({ emotion: 'excited', message: "A true champion! 500 XP added!", isVisible: true });
       }
     }, 2000);
  };

  const handleSpin = () => {
    setShowSpinModal(true);
  };

  const executeSpin = () => {
    const reward = Math.floor(Math.random() * 50) + 10; // Random 10-60 coins
    handleXPGain(0, reward);
    setUser(prev => prev ? { ...prev, lastSpinDate: new Date().toISOString() } : null);
    
    setRobotState({ emotion: 'excited', message: `Wow! You won ${reward} coins!`, isVisible: true });
    setTimeout(() => setShowSpinModal(false), 2000);
  };

  const updateProfile = (key: keyof User, value: string) => {
     setUser(prev => prev ? { ...prev, [key]: value } : null);
  };

  // Rendering
  if (!user) {
    // Landing Page
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center z-10 relative bg-[#0f172a] text-white overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(30,41,59,0.5)_2px,transparent_2px),linear-gradient(90deg,rgba(30,41,59,0.5)_2px,transparent_2px)] bg-[length:50px_50px] -z-10"></div>
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/20 rounded-full blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-[100px] animate-pulse"></div>

        <div className="mb-10 animate-float relative z-10">
           <div className="text-6xl md:text-9xl font-black bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent italic drop-shadow-2xl">
              NextGen
           </div>
           <p className="text-xl md:text-2xl mt-4 text-indigo-200 font-bold tracking-widest uppercase">Coding Academy</p>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-lg p-8 rounded-[2rem] border border-slate-700 shadow-2xl w-full max-w-md hover:border-indigo-500 transition-colors duration-500 relative z-10">
          <h2 className="text-2xl font-bold mb-6 text-white">Cadet Login</h2>
          <input 
            type="text" 
            placeholder="Enter your hero name" 
            className="w-full bg-slate-900 border-2 border-slate-700 rounded-xl px-4 py-4 text-lg mb-6 focus:border-indigo-500 focus:outline-none transition-colors text-center font-bold text-white placeholder-slate-500"
            value={loginName}
            onChange={(e) => setLoginName(e.target.value)}
          />
          <Button onClick={handleLogin} size="lg" className="w-full shadow-indigo-500/50 hover:shadow-indigo-500/80">
            Start Adventure
          </Button>
        </div>
      </div>
    );
  }

  return (
    <Layout 
        user={user} 
        robotState={robotState} 
        onNavigate={navigate} 
        currentPage={currentPage}
        onLogout={handleLogout}
        onRobotClick={() => setRobotState(prev => ({...prev, isVisible: !prev.isVisible}))}
        onToggleTheme={toggleTheme}
        theme={user.themePreference}
        onToggleMute={toggleMute}
    >
        {/* Level Up Modal */}
        {showLevelUpModal && (
          <LevelUpModal 
             newLevel={user.level}
             avatarColor={user.avatarColor}
             avatarEyes={user.avatarEyes}
             avatarMouth={user.avatarMouth}
             avatarAccessory={user.avatarAccessory}
             onClose={() => setShowLevelUpModal(false)}
          />
        )}

        {/* Lucky Spin Modal */}
        {showSpinModal && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
             <div className="bg-white rounded-3xl p-8 max-w-sm w-full text-center relative overflow-hidden animate-bounce-in">
                <button onClick={() => setShowSpinModal(false)} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600">
                  <X />
                </button>
                <div className="mb-6 flex justify-center">
                   <Gift size={64} className="text-pink-500 animate-bounce" />
                </div>
                <h3 className="text-2xl font-black text-slate-800 mb-2">Lucky Spin!</h3>
                <p className="text-slate-500 mb-6">Win random coins for your upgrades!</p>
                <Button onClick={executeSpin} size="lg" variant="primary" className="w-full bg-gradient-to-r from-pink-500 to-rose-500 border-pink-700">
                   SPIN NOW!
                </Button>
             </div>
          </div>
        )}

        {/* Route: Dashboard */}
        {currentPage === 'dashboard' && (
            <Dashboard 
                user={user} 
                lessons={MOCK_LESSONS} 
                onStartLesson={startLesson} 
                onNavigate={navigate}
                onSpin={handleSpin}
            />
        )}

        {/* Route: Lesson View */}
        {currentPage === 'lesson' && currentLessonId && (
            <LessonView 
                lesson={MOCK_LESSONS.find(l => l.id === currentLessonId)!}
                onComplete={completeLesson}
                onBack={() => navigate('dashboard')}
                setRobotState={setRobotState}
                theme={user.themePreference}
            />
        )}

        {/* Route: Profile */}
        {currentPage === 'profile' && (
          <Profile 
            user={user} 
            onUpdate={updateProfile}
            theme={user.themePreference}
            setRobotState={setRobotState}
          />
        )}

        {/* Route: Leaderboard */}
        {currentPage === 'leaderboard' && (
           <Leaderboard user={user} />
        )}

        {/* Route: Championship */}
        {currentPage === 'championship' && (
           <Championship 
              onWin={winChampionship} 
              onBack={() => navigate('dashboard')}
              setRobotState={setRobotState}
           />
        )}
    </Layout>
  );
}
