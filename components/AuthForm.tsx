import React, { useState, FormEvent, useEffect } from 'react';
import { AuthMode } from '../types';
import { loginUser, registerUser } from '../services/authService';
import UserIcon from './icons/UserIcon';
import LockIcon from './icons/LockIcon';

interface AuthFormProps {
  onLoginSuccess: (user: { email: string }) => void;
}

const AuthForm: React.FC<AuthFormProps> = ({ onLoginSuccess }) => {
  const [mode, setMode] = useState<AuthMode>(AuthMode.Login);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState({ score: 0, label: '', color: '', width: 'w-0' });

  const getPasswordStrength = (password: string) => {
    if (!password) {
      return { score: 0, label: '', color: 'bg-transparent', width: 'w-0' };
    }

    let score = 0;
    const checks = [
      password.length >= 8,
      password.length >= 12,
      /[a-z]/.test(password),
      /[A-Z]/.test(password),
      /\d/.test(password),
      /[^A-Za-z0-9]/.test(password)
    ];
    checks.forEach(check => { if (check) score++; });

    if (score < 3) {
      return { score: 1, label: 'Weak', color: 'bg-red-500', width: 'w-1/3' };
    }
    if (score < 5) {
      return { score: 2, label: 'Medium', color: 'bg-yellow-500', width: 'w-2/3' };
    }
    return { score: 3, label: 'Strong', color: 'bg-green-500', width: 'w-full' };
  };

  useEffect(() => {
    if (mode === AuthMode.Register) {
      setPasswordStrength(getPasswordStrength(password));
    }
  }, [password, mode]);


  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!email || !password) {
      setError('Email and password are required.');
      return;
    }
    
    if (!/\S+@\S+\.\S+/.test(email)) {
        setError('Please enter a valid email address.');
        return;
    }

    setIsLoading(true);

    try {
      if (mode === AuthMode.Register) {
        if (password !== confirmPassword) {
          throw new Error("Passwords do not match.");
        }
        if (password.length < 8) {
          throw new Error("Password must be at least 8 characters long.");
        }
        await registerUser(email, password);
        setSuccess('Registration successful! Please log in.');
        setMode(AuthMode.Login);
        setEmail('');
        setPassword('');
        setConfirmPassword('');
      } else {
        const user = await loginUser(email, password);
        onLoginSuccess(user);
      }
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unknown error occurred.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const switchMode = (newMode: AuthMode) => {
    setMode(newMode);
    setError(null);
    setSuccess(null);
    setEmail('');
    setPassword('');
    setConfirmPassword('');
  };

  const isLogin = mode === AuthMode.Login;
  const inputClass = "w-full pl-10 pr-4 py-3 bg-black/10 dark:bg-white/5 backdrop-blur-md border border-white/20 rounded-lg text-slate-900 dark:text-white placeholder-slate-600 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all duration-300";

  return (
    <div className="w-full max-w-md p-8 space-y-6 bg-black/10 dark:bg-white/5 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 z-10 transition-colors duration-500">
      <div className="flex justify-center">
        <button
          onClick={() => switchMode(AuthMode.Login)}
          className={`px-6 py-2 text-lg font-semibold rounded-l-full transition-all duration-300 backdrop-blur-md border ${isLogin ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg border-transparent' : 'bg-white/10 hover:bg-white/20 text-slate-900 dark:text-white/70 border-transparent'}`}
        >
          Login
        </button>
        <button
          onClick={() => switchMode(AuthMode.Register)}
          className={`px-6 py-2 text-lg font-semibold rounded-r-full transition-all duration-300 backdrop-blur-md border ${!isLogin ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg border-transparent' : 'bg-white/10 hover:bg-white/20 text-slate-900 dark:text-white/70 border-transparent'}`}
        >
          Register
        </button>
      </div>

      <h2 className="text-3xl font-bold text-center text-slate-900 dark:text-white">
        {isLogin ? 'Welcome Back' : 'Create Account'}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
            <UserIcon className="w-5 h-5 text-gray-500 dark:text-gray-400" />
          </div>
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClass}
            required
          />
        </div>
        
        <div className="relative">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
            <LockIcon className="w-5 h-5 text-gray-500 dark:text-gray-400" />
          </div>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={inputClass}
            required
          />
        </div>

        {!isLogin && (
          <div className="-mt-4">
            {password.length > 0 && (
              <div className="flex items-center gap-x-2 pt-2">
                <div className="h-2 flex-1 rounded-full bg-slate-200 dark:bg-slate-700">
                  <div className={`h-2 rounded-full ${passwordStrength.width} ${passwordStrength.color} transition-all duration-300`}></div>
                </div>
                <span className={`text-xs font-medium shrink-0 ${
                  passwordStrength.score === 1 ? 'text-red-500 dark:text-red-400' :
                  passwordStrength.score === 2 ? 'text-yellow-500 dark:text-yellow-400' : 'text-green-500 dark:text-green-400'
                }`}>{passwordStrength.label}</span>
              </div>
            )}
          </div>
        )}

        {!isLogin && (
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <LockIcon className="w-5 h-5 text-gray-500 dark:text-gray-400" />
            </div>
            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className={inputClass}
              required
            />
          </div>
        )}
        
        {error && <p className="text-sm text-center text-red-600 bg-red-100 dark:text-red-400 dark:bg-red-900/30 p-2 rounded-md">{error}</p>}
        {success && <p className="text-sm text-center text-green-600 bg-green-100 dark:text-green-400 dark:bg-green-900/30 p-2 rounded-md">{success}</p>}

        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-3 text-lg font-bold text-white bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg hover:from-purple-700 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-100 dark:focus:ring-offset-slate-900 focus:ring-purple-500 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105"
        >
          {isLoading ? (
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mx-auto"></div>
          ) : (
            isLogin ? 'Login' : 'Register'
          )}
        </button>
      </form>
    </div>
  );
};

export default AuthForm;