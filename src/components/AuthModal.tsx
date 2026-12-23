import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { UserAccount } from '../types';
import { INDIAN_CROPS } from '../data/seedData';

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
  users: UserAccount[];
  initialMode?: 'login' | 'register';
  onLoginSuccess: (user: UserAccount) => void;
  onRegisterFarmer: (user: UserAccount) => void;
}

export function AuthModal({
  open,
  onClose,
  users,
  initialMode = 'login',
  onLoginSuccess,
  onRegisterFarmer,
}: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);

  useEffect(() => {
    if (open) {
      setMode(initialMode);
    }
  }, [open, initialMode]);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [stateName, setStateName] = useState('Karnataka');
  const [farmSize, setFarmSize] = useState('2.5');
  const [selectedCrops, setSelectedCrops] = useState<string[]>(['Paddy (Rice)', 'Tomato']);
  const [error, setError] = useState('');

  if (!open) return null;

  const toggleCrop = (crop: string) => {
    setSelectedCrops((prev) =>
      prev.includes(crop) ? prev.filter((c) => c !== crop) : [...prev, crop]
    );
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const matched = users.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
    );
    if (!matched) {
      setError('Email or password does not match any registered account.');
      return;
    }
    onLoginSuccess(matched);
    onClose();
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name.trim() || !email.trim() || password.length < 4 || !location.trim()) {
      setError('Please complete your name, email, location, and a password (min 4 characters).');
      return;
    }
    if (users.some((u) => u.email.toLowerCase() === email.trim().toLowerCase())) {
      setError('An account with this email already exists. Please sign in instead.');
      return;
    }
    const newUser: UserAccount = {
      id: `user-${Date.now()}`,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
      role: 'farmer',
      phone: phone.trim() || 'Not provided',
      location: location.trim(),
      state: stateName.trim() || 'Karnataka',
      farmSizeAcres: Math.max(0.1, parseFloat(farmSize) || 1),
      primaryCrops: selectedCrops.length > 0 ? selectedCrops : ['Paddy (Rice)'],
      createdAt: new Date().toISOString().slice(0, 10),
    };
    onRegisterFarmer(newUser);
    onClose();
  };

  const quickFill = (role: 'farmer' | 'admin') => {
    setError('');
    setMode('login');
    if (role === 'farmer') {
      setEmail('mahesh@farm.in');
      setPassword('farmer123');
    } else {
      setEmail('admin@krishisathi.edu.in');
      setPassword('admin123');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto bg-surface border border-border rounded-xl p-6 sm:p-8 shadow-lg">
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <h2 id="auth-modal-title" className="text-2xl font-medium text-ink">
              {mode === 'login' ? 'Sign In to KrishiSathi' : 'Farmer Registration'}
            </h2>
            <p className="text-sm text-ink-muted mt-1">
              {mode === 'login'
                ? 'Access your saved advisories, spray safety log, or admin dashboard.'
                : 'Register your farm details for personalized advisories and expert queries.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sign in dialog"
            className="w-9 h-9 rounded-lg inline-flex items-center justify-center text-ink-muted hover:bg-surface-muted hover:text-ink transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-1 p-1 bg-surface-muted rounded-lg mb-6">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setError('');
            }}
            className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors cursor-pointer ${
              mode === 'login' ? 'bg-surface text-ink shadow-xs' : 'text-ink-muted hover:text-ink'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('register');
              setError('');
            }}
            className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors cursor-pointer ${
              mode === 'register'
                ? 'bg-surface text-ink shadow-xs'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            Register Farmer
          </button>
        </div>

        {error && (
          <div className="mb-4 px-4 py-3 rounded-lg bg-danger-soft text-danger text-sm">
            {error}
          </div>
        )}

        {mode === 'login' ? (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="login-email" className="block text-sm font-medium text-ink mb-1.5">
                Email Address
              </label>
              <input
                id="login-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="mahesh@farm.in"
                className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-canvas text-ink text-sm focus:bg-surface"
              />
            </div>

            <div>
              <label htmlFor="login-password" className="block text-sm font-medium text-ink mb-1.5">
                Password
              </label>
              <input
                id="login-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-canvas text-ink text-sm focus:bg-surface"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-lg bg-forest text-surface text-sm font-medium hover:bg-forest-hover transition-colors cursor-pointer"
            >
              Sign In
            </button>

            <div className="pt-5 mt-5 border-t border-border">
              <p className="text-xs text-ink-muted mb-3">
                Quick-fill sample credentials (stored locally in this browser):
              </p>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => quickFill('farmer')}
                  className="py-2 px-3 rounded-lg border border-border text-xs font-medium text-ink-secondary hover:bg-surface-muted hover:text-ink transition-colors cursor-pointer"
                >
                  Use Demo Farmer
                </button>
                <button
                  type="button"
                  onClick={() => quickFill('admin')}
                  className="py-2 px-3 rounded-lg border border-border text-xs font-medium text-ink-secondary hover:bg-surface-muted hover:text-ink transition-colors cursor-pointer"
                >
                  Use Demo Admin
                </button>
              </div>
            </div>
          </form>
        ) : (
          <form onSubmit={handleRegister} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="reg-name" className="block text-sm font-medium text-ink mb-1.5">
                  Full Name
                </label>
                <input
                  id="reg-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ramesh Kumar"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-canvas text-ink text-sm focus:bg-surface"
                />
              </div>
              <div>
                <label htmlFor="reg-phone" className="block text-sm font-medium text-ink mb-1.5">
                  Mobile Number
                </label>
                <input
                  id="reg-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="98XXXXXXXX"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-canvas text-ink text-sm focus:bg-surface"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="reg-email" className="block text-sm font-medium text-ink mb-1.5">
                  Email Address
                </label>
                <input
                  id="reg-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="farmer@example.com"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-canvas text-ink text-sm focus:bg-surface"
                />
              </div>
              <div>
                <label htmlFor="reg-password" className="block text-sm font-medium text-ink mb-1.5">
                  Password
                </label>
                <input
                  id="reg-password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min 4 characters"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-canvas text-ink text-sm focus:bg-surface"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-1">
                <label htmlFor="reg-location" className="block text-sm font-medium text-ink mb-1.5">
                  Village / District
                </label>
                <input
                  id="reg-location"
                  type="text"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Mandya"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-canvas text-ink text-sm focus:bg-surface"
                />
              </div>
              <div>
                <label htmlFor="reg-state" className="block text-sm font-medium text-ink mb-1.5">
                  State
                </label>
                <input
                  id="reg-state"
                  type="text"
                  value={stateName}
                  onChange={(e) => setStateName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-canvas text-ink text-sm focus:bg-surface"
                />
              </div>
              <div>
                <label htmlFor="reg-acres" className="block text-sm font-medium text-ink mb-1.5">
                  Farm Size (acres)
                </label>
                <input
                  id="reg-acres"
                  type="number"
                  step="0.5"
                  min="0.1"
                  value={farmSize}
                  onChange={(e) => setFarmSize(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-canvas text-ink text-sm font-mono tabular-nums focus:bg-surface"
                />
              </div>
            </div>

            <div>
              <p className="text-sm font-medium text-ink mb-2">Primary Crops Grown</p>
              <div className="flex flex-wrap gap-2">
                {INDIAN_CROPS.slice(0, 10).map((crop) => {
                  const selected = selectedCrops.includes(crop);
                  return (
                    <button
                      key={crop}
                      type="button"
                      onClick={() => toggleCrop(crop)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                        selected
                          ? 'bg-forest text-surface border-forest'
                          : 'bg-canvas text-ink-secondary border-border hover:border-border-strong'
                      }`}
                    >
                      {crop}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-lg bg-forest text-surface text-sm font-medium hover:bg-forest-hover transition-colors cursor-pointer"
            >
              Create Farmer Account
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
