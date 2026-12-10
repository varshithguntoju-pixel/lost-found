import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Search,
  PlusCircle,
  Layers,
  ShieldCheck,
  Key,
  UserCheck,
  Menu,
  X,
  Compass,
  MapPin,
  Activity
} from 'lucide-react';
import { Button } from '../common/Button';
import { NotificationBell } from '../common/NotificationBell';

export const Navbar: React.FC = () => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { path: '/dashboard', label: 'Dashboard', icon: Layers },
    { path: '/campus-intelligence', label: 'Campus Map', icon: MapPin },
    { path: '/command-centre', label: 'Command Centre', icon: Compass },
    { path: '/analytics', label: 'Analytics', icon: Activity },
    { path: '/report-lost', label: 'Report Lost', icon: Search },
    { path: '/report-found', label: 'Report Found', icon: PlusCircle },
    { path: '/staff-portal', label: 'Staff Portal', icon: UserCheck, badge: 'Demo' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-40 bg-[#0B0E14]/90 backdrop-blur-md border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Brand Logo */}
          <Link to="/" aria-label="The Lost and Found Detective Home" className="flex items-center gap-3 group focus-visible:ring-2 focus-visible:ring-violet-500 rounded-xl p-1">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-violet-600 to-cyan-500 p-0.5 shadow-lg shadow-violet-600/20 group-hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full bg-[#0B0E14] rounded-[10px] flex items-center justify-center">
                <Search className="w-5 h-5 text-violet-400 group-hover:text-cyan-400 transition-colors" />
              </div>
            </div>
            <div>
              <span className="font-extrabold text-lg text-white tracking-tight flex items-center gap-1.5">
                LOST & FOUND <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400">DETECTIVE</span>
              </span>
              <span className="block text-[10px] text-slate-400 tracking-wider uppercase font-mono font-medium -mt-1">
                4-Agent Campus AI Orchestrator
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav aria-label="Main Navigation" className="hidden xl:flex items-center gap-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  aria-current={active ? 'page' : undefined}
                  className={`flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 ${
                    active
                      ? 'bg-violet-600/15 text-violet-300 border border-violet-500/30'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${active ? 'text-violet-400' : 'text-slate-400'}`} aria-hidden="true" />
                  <span>{link.label}</span>
                  {link.badge && (
                    <span className="px-1.5 py-0.2 bg-amber-500/20 text-amber-400 border border-amber-500/30 rounded text-[9px] font-bold">
                      {link.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Action CTA & Notification Bell */}
          <div className="hidden sm:flex items-center gap-3">
            <NotificationBell />
            <Link to="/investigations/inv-89241">
              <Button
                variant="cyan"
                size="sm"
                leftIcon={<Compass className="w-4 h-4" aria-hidden="true" />}
                className="font-semibold text-xs"
              >
                Explore Live Demo
              </Button>
            </Link>
          </div>

          {/* Mobile menu toggle */}
          <div className="flex xl:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" aria-hidden="true" /> : <Menu className="w-6 h-6" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile Navigation"
          className="xl:hidden bg-[#101521] border-b border-slate-800 px-4 pt-2 pb-6 space-y-2 animate-fade-in"
        >
          {navLinks.map((link) => {
            const Icon = link.icon;
            const active = isActive(link.path);
            return (
              <Link
                key={link.path}
                to={link.path}
                aria-current={active ? 'page' : undefined}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 ${
                  active
                    ? 'bg-violet-600/20 text-violet-300 border border-violet-500/30'
                    : 'text-slate-300 hover:bg-slate-800/60'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-5 h-5 text-violet-400" aria-hidden="true" />
                  <span>{link.label}</span>
                </div>
                {link.badge && (
                  <span className="px-2 py-0.5 bg-amber-500/20 text-amber-400 rounded text-xs font-bold">
                    {link.badge}
                  </span>
                )}
              </Link>
            );
          })}
          <div className="pt-2 flex items-center gap-2">
            <NotificationBell />
            <Link to="/investigations/inv-89241" onClick={() => setMobileMenuOpen(false)} className="flex-1">
              <Button variant="cyan" size="md" className="w-full justify-center">
                Explore Live Demo
              </Button>
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
};
