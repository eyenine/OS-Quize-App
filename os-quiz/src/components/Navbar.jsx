import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useUser } from '../contexts/UserContext';
import { 
  Home, 
  BookOpen, 
  Gamepad2, 
  Sword, 
  Trophy, 
  Menu, 
  X,
  User,
  Settings,
  LogOut
} from 'lucide-react';

const Navbar = () => {
  const { progress, badges, resetUser } = useUser();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const navigation = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Learn', href: '/learn', icon: BookOpen },
    { name: 'Quiz', href: '/quiz', icon: Gamepad2 },
    { name: 'Enhanced Quiz', href: '/enhanced-quiz', icon: Gamepad2 },
    { name: 'Challenge', href: '/challenge', icon: Sword },
    { name: 'Leaderboard', href: '/leaderboard', icon: Trophy },
  ];

  const isActive = (path) => location.pathname === path;

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const toggleUserMenu = () => setShowUserMenu(!showUserMenu);

  return (
    <nav className="bg-white shadow-lg border-b-2 border-primary-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo and Brand */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center">
                <span className="text-white text-lg font-bold">OS</span>
              </div>
              <span className="text-xl font-bold text-gray-800">Quiz App</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                    isActive(item.href)
                      ? 'text-primary-600 bg-primary-50 border border-primary-200'
                      : 'text-gray-600 hover:text-primary-600 hover:bg-primary-50'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </div>

          {/* User Progress and Menu */}
          <div className="flex items-center space-x-4">
            {/* XP and Level Display */}
            <div className="hidden sm:flex items-center space-x-3 bg-gradient-to-r from-primary-50 to-secondary-50 px-4 py-2 rounded-lg border border-primary-200">
              <div className="text-center">
                <div className="text-xs text-gray-600 font-medium">Level</div>
                <div className="text-lg font-bold text-primary-600">{progress.level}</div>
              </div>
              <div className="w-px h-8 bg-primary-200"></div>
              <div className="text-center">
                <div className="text-xs text-gray-600 font-medium">XP</div>
                <div className="text-lg font-bold text-secondary-600">{progress.xp}</div>
              </div>
              <div className="w-px h-8 bg-primary-200"></div>
              <div className="text-center">
                <div className="text-xs text-gray-600 font-medium">Badges</div>
                <div className="text-lg font-bold text-yellow-600">{badges.length}</div>
              </div>
            </div>

            {/* User Menu Button */}
            <div className="relative">
              <button
                onClick={toggleUserMenu}
                className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors duration-200"
              >
                <User className="w-5 h-5 text-gray-600" />
              </button>

              <AnimatePresence>
                {showUserMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50"
                  >
                    <div className="px-4 py-2 border-b border-gray-100">
                      <div className="text-sm font-medium text-gray-900">OS Quiz Player</div>
                      <div className="text-xs text-gray-500">Level {progress.level}</div>
                    </div>
                    <button onClick={() => { setShowSettings(true); setShowUserMenu(false); }} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center space-x-2">
                      <Settings className="w-4 h-4" />
                      <span>Settings</span>
                    </button>
                    <button onClick={() => { setConfirmReset(true); setShowUserMenu(false); }} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center space-x-2">
                      <LogOut className="w-4 h-4" />
                      <span>Reset Progress</span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Settings Modal */}
            <AnimatePresence>
              {showSettings && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
                >
                  <motion.div
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.95, opacity: 0 }}
                    className="bg-white rounded-xl shadow-2xl border border-gray-200 w-full max-w-md p-6"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-gray-900">Settings</h3>
                      <button onClick={() => setShowSettings(false)} className="text-gray-500 hover:text-gray-700">
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                    <div className="space-y-4">
                      <div className="text-sm text-gray-600">This dialog is a placeholder. Use in-quiz settings in Enhanced Quiz mode for detailed controls.</div>
                    </div>
                    <div className="mt-6 flex justify-end gap-2">
                      <button onClick={() => setShowSettings(false)} className="px-4 py-2 rounded-md bg-gray-100 hover:bg-gray-200 text-gray-700">Close</button>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Reset Confirmation */}
            <AnimatePresence>
              {confirmReset && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
                >
                  <motion.div
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.95, opacity: 0 }}
                    className="bg-white rounded-xl shadow-2xl border border-gray-200 w-full max-w-md p-6"
                  >
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Reset Progress</h3>
                    <p className="text-sm text-gray-600">This will clear your level, XP, badges, and stats from this browser. This cannot be undone.</p>
                    <div className="mt-6 flex justify-end gap-2">
                      <button onClick={() => setConfirmReset(false)} className="px-4 py-2 rounded-md bg-gray-100 hover:bg-gray-200 text-gray-700">Cancel</button>
                      <button onClick={() => { resetUser(); setConfirmReset(false); }} className="px-4 py-2 rounded-md bg-red-600 text-white hover:bg-red-700">Reset</button>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMobileMenu}
              className="md:hidden p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors duration-200"
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5 text-gray-600" />
              ) : (
                <Menu className="w-5 h-5 text-gray-600" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden border-t border-gray-200 py-4"
            >
              <div className="space-y-2">
                {navigation.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`flex items-center space-x-3 px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 ${
                        isActive(item.href)
                          ? 'text-primary-600 bg-primary-50 border border-primary-200'
                          : 'text-gray-600 hover:text-primary-600 hover:bg-primary-50'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span>{item.name}</span>
                    </Link>
                  );
                })}
              </div>

              {/* Mobile User Progress */}
              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center bg-gradient-to-r from-primary-50 to-primary-100 p-3 rounded-lg">
                    <div className="text-xs text-gray-600 font-medium">Level</div>
                    <div className="text-lg font-bold text-primary-600">{progress.level}</div>
                  </div>
                  <div className="text-center bg-gradient-to-r from-secondary-50 to-secondary-100 p-3 rounded-lg">
                    <div className="text-xs text-gray-600 font-medium">XP</div>
                    <div className="text-lg font-bold text-secondary-600">{progress.xp}</div>
                  </div>
                  <div className="text-center bg-gradient-to-r from-yellow-50 to-yellow-100 p-3 rounded-lg">
                    <div className="text-xs text-gray-600 font-medium">Badges</div>
                    <div className="text-lg font-bold text-yellow-600">{badges.length}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

export default Navbar;


