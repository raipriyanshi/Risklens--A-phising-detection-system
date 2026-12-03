import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  FileBarChart2,
  History,
  Image as ImageIcon,
  LayoutDashboard,
  Link2,
  LogOut,
  Settings,
  User,
  Video,
} from 'lucide-react';
import BrandLogo from './BrandLogo';
import { useAuth } from '../context/AuthContext';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/analyze/image', label: 'Image Analysis', icon: ImageIcon },
  { to: '/analyze/video', label: 'Video Analysis', icon: Video },
  { to: '/analyze/url', label: 'URL Checker', icon: Link2 },
  { to: '/history', label: 'Analysis History', icon: History },
  { to: '/reports', label: 'Reports', icon: FileBarChart2 },
  { to: '/settings', label: 'Settings', icon: Settings },
  { to: '/profile', label: 'User Profile', icon: User },
];

export default function TopNavLayout() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-upper">
          <NavLink to="/dashboard" className="brand-link">
            <BrandLogo showSubtitle />
          </NavLink>
        </div>

        <nav className="topbar-tabs-wrap" aria-label="Primary navigation">
          <div className="topbar-tabs">
            {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) => `top-tab ${isActive ? 'active' : ''}`}
              >
                <Icon size={15} />
                <span>{label}</span>
              </NavLink>
            ))}

            <button
              type="button"
              onClick={handleLogout}
              className="top-tab top-tab-logout"
              title="Sign out of RISKLENS"
            >
              <LogOut size={15} />
              <span>Logout</span>
            </button>
          </div>
        </nav>
      </header>

      <main className="app-main">
        <Outlet />
      </main>

      <footer className="app-footer">
        <div className="app-footer-inner">
          <span>RISKLENS — Rule-Based Multimodal Phishing Detection System (No AI/ML Classification)</span>
          <span>Deterministic Rule Engine v1.0 · Absence of triggers does not certify content as genuine</span>
        </div>
      </footer>
    </div>
  );
}
