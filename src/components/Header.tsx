import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AppView, UserAccount } from '../types';

interface HeaderProps {
  currentView: AppView;
  currentUser: UserAccount | null;
  onNavigate: (view: AppView) => void;
  onOpenAuth: () => void;
}

const NAV_LINKS: { id: AppView; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'advisory', label: 'Advisory' },
  { id: 'organic', label: 'Organic Guide' },
  { id: 'admin', label: 'Admin' },
  { id: 'about', label: 'About' },
];

export function Header({
  currentView,
  currentUser,
  onNavigate,
  onOpenAuth,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (view: AppView) => {
    onNavigate(view);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-canvas/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="font-display text-xl font-semibold tracking-tight text-ink whitespace-nowrap shrink-0 cursor-pointer"
        >
          KrishiSathi
        </button>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary">
          {NAV_LINKS.map((link) => {
            const active = currentView === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNav(link.id)}
                className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b transition-colors cursor-pointer ${
                  active
                    ? 'text-forest border-forest'
                    : 'text-ink-secondary border-transparent hover:text-ink hover:border-border-strong'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          {currentUser ? (
            <button
              type="button"
              onClick={() => handleNav(currentUser.role === 'admin' ? 'admin' : 'account')}
              className="hidden sm:inline-flex items-center px-4 py-2 text-sm font-medium text-surface bg-forest rounded-lg hover:bg-forest-hover transition-colors whitespace-nowrap shrink-0 max-w-[160px] truncate cursor-pointer"
            >
              {currentUser.role === 'admin'
                ? 'Admin Panel'
                : currentUser.name.split(' ')[0]}
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              className="hidden sm:inline-flex items-center px-4 py-2 text-sm font-medium text-surface bg-forest rounded-lg hover:bg-forest-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Sign In
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-ink hover:bg-surface-muted transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-surface px-6 py-4 space-y-2">
          {NAV_LINKS.map((link) => {
            const active = currentView === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNav(link.id)}
                className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-forest-soft text-forest'
                    : 'text-ink-secondary hover:bg-surface-muted hover:text-ink'
                }`}
              >
                {link.label}
              </button>
            );
          })}
          <div className="pt-2 border-t border-border">
            {currentUser ? (
              <button
                type="button"
                onClick={() => handleNav(currentUser.role === 'admin' ? 'admin' : 'account')}
                className="w-full py-2.5 px-4 rounded-lg bg-forest text-surface text-sm font-medium cursor-pointer"
              >
                {currentUser.role === 'admin'
                  ? 'Admin Panel'
                  : `My Account (${currentUser.name.split(' ')[0]})`}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAuth();
                }}
                className="w-full py-2.5 px-4 rounded-lg bg-forest text-surface text-sm font-medium cursor-pointer"
              >
                Farmer Sign In
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
