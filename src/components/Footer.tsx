import React from 'react';
import { AppView } from '../types';

interface FooterProps {
  onNavigate: (view: AppView) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-border bg-surface mt-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <p className="font-display text-lg font-semibold text-ink">KrishiSathi</p>
            <p className="text-sm text-ink-secondary mt-3 max-w-sm leading-relaxed">
              Pesticide Usage Advisory and Organic Farming Awareness System. Guidance compiled
              from ICAR, agricultural universities, and Krishi Vigyan Kendra practices.
            </p>
            <p className="text-xs text-ink-muted mt-4 leading-relaxed max-w-md">
              Community Project (25EC38) · Dept. of Information Science &amp; Engineering,
              Sambhram Institute of Technology, Bengaluru (Affiliated to VTU Belagavi).
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold text-ink mb-3">Navigation</p>
            <ul className="space-y-2 text-sm text-ink-secondary">
              <li>
                <button type="button" onClick={() => onNavigate('home')} className="hover:text-forest transition-colors cursor-pointer">
                  Home
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('advisory')} className="hover:text-forest transition-colors cursor-pointer">
                  Pesticide Advisory
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('organic')} className="hover:text-forest transition-colors cursor-pointer">
                  Organic Farming Guide
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('account')} className="hover:text-forest transition-colors cursor-pointer">
                  Farmer Account
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('about')} className="hover:text-forest transition-colors cursor-pointer">
                  About &amp; Synopsis
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold text-ink mb-3">Safe Usage Notice</p>
            <p className="text-xs text-ink-muted leading-relaxed">
              Always verify registered product labels, observe the prescribed pre-harvest
              waiting period (PHI), wear protective gear, and consult your nearest Krishi
              Vigyan Kendra or agricultural officer for severe infestations.
            </p>
            <p className="text-xs text-ink-muted mt-4">
              Emergency Poison Information Helpline (India):{' '}
              <span className="font-mono text-ink tabular-nums">1800-11-6117</span>
            </p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-ink-muted">
          <p>2026–2027 · Sambhram Institute of Technology, Bengaluru</p>
          <p>Records and demo accounts are saved locally in this browser.</p>
        </div>
      </div>
    </footer>
  );
}
