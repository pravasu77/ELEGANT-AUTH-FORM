import React, { useState, useEffect } from 'react';
import AuthForm from './components/AuthForm';
import Dashboard from './components/Dashboard';
import { getCurrentUser, logoutUser } from './services/authService';
import SunIcon from './components/icons/SunIcon';
import MoonIcon from './components/icons/MoonIcon';

type Theme = 'light' | 'dark';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<{ email: string } | null>(null);
  const [isInitializing, setIsInitializing] = useState(true);
  const [theme, setTheme] = useState<Theme>(() => 
    document.documentElement.classList.contains('dark') ? 'dark' : 'light'
  );

  useEffect(() => {
    // Check for an existing session when the app loads
    const user = getCurrentUser();
    if (user) {
      setCurrentUser(user);
    }
    setIsInitializing(false);
  }, []);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const handleLoginSuccess = (user: { email: string }) => {
    setCurrentUser(user);
  };

  const handleLogout = async () => {
    await logoutUser();
    setCurrentUser(null);
  };

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const backgroundClass = theme === 'dark' 
    ? 'bg-gradient-to-br from-indigo-900 via-slate-900 to-purple-900'
    : 'bg-gradient-to-br from-sky-100 via-purple-100 to-pink-100';

  // Avoid a flash of the login form while checking for a session
  if (isInitializing) {
    return (
      <div className={`relative min-h-screen w-full flex items-center justify-center overflow-hidden ${backgroundClass}`}>
        {/* You could add a loading spinner here */}
      </div>
    );
  }

  return (
    <div className={`relative min-h-screen w-full flex items-center justify-center overflow-hidden p-4 transition-colors duration-500 ${backgroundClass}`}>
      <div className="absolute top-4 right-4 z-20">
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full bg-black/10 dark:bg-white/10 text-slate-800 dark:text-slate-300 hover:bg-black/20 dark:hover:bg-white/20 transition-all duration-300"
          aria-label="Toggle theme"
        >
          {theme === 'light' ? <MoonIcon className="w-6 h-6" /> : <SunIcon className="w-6 h-6" />}
        </button>
      </div>

      <div className="absolute top-0 left-0 w-full h-full bg-grid-black/[0.02] dark:bg-grid-white/[0.05] [mask-image:linear-gradient(to_bottom,white_10%,transparent_90%)]"></div>
      
      {currentUser ? (
        <Dashboard user={currentUser} onLogout={handleLogout} />
      ) : (
        <AuthForm onLoginSuccess={handleLoginSuccess} />
      )}
    </div>
  );
};

export default App;