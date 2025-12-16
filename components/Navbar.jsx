'use client'
import { useState } from 'react';
import { Menu, X, Sun, Moon, User, LogIn, UserPlus, ChevronDown } from 'lucide-react';
import { useUser, useAuth, SignInButton, SignUpButton } from '@clerk/nextjs';
import { useTheme } from './ThemeProvider';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, isLoaded } = useUser();
  const { signOut } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };



  const navLinks = [
    { href: '/', label: 'HOME' },
    { href: '/pricing', label: 'PRICING' },
    { href: '/about', label: 'ABOUT' },
  ];

  const userLinks = [
    { href: '/dashboard', label: 'DASHBOARD' },
    { href: '/tests', label: 'MY TESTS' },
  ];

  return (
    <nav className="bg-white border-b-4 border-black sticky top-0 z-50" role="navigation">
      <div className="max-w-[1600px] mx-auto px-6">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center">
            <a
              href="/"
              className="text-3xl font-black text-black hover:text-purple-600 transition-colors tracking-tighter"
            >
              TEST<span className="text-purple-600">SERIES</span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-6 py-3 text-sm font-black text-black hover:bg-purple-600 hover:text-white transition-all border-2 border-transparent hover:border-black"
              >
                {link.label}
              </a>
            ))}
            {user && userLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-6 py-3 text-sm font-black text-black hover:bg-purple-600 hover:text-white transition-all border-2 border-transparent hover:border-black"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center space-x-4">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-3 text-black hover:bg-purple-100 transition-all border-2 border-black hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? (
                <Moon className="w-5 h-5" strokeWidth={3} />
              ) : (
                <Sun className="w-5 h-5" strokeWidth={3} />
              )}
            </button>

            {!user ? (
              <>
                <SignInButton mode="modal">
                  <button className="px-6 py-3 text-sm font-black text-black hover:bg-purple-100 transition-all border-2 border-black hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center gap-2">
                    <LogIn className="w-4 h-4" strokeWidth={3} />
                    SIGN IN
                  </button>
                </SignInButton>
                <SignUpButton mode="modal">
                  <button className="px-6 py-3 text-sm font-black text-white bg-purple-600 hover:bg-purple-700 transition-all border-2 border-black hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center gap-2">
                    <UserPlus className="w-4 h-4" strokeWidth={3} />
                    SIGN UP
                  </button>
                </SignUpButton>
              </>
            ) : (
              <div className="flex items-center gap-3">
                <div className="px-4 py-3 bg-purple-100 border-2 border-black flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-600 border-2 border-black flex items-center justify-center">
                    <User className="w-5 h-5 text-white" strokeWidth={3} />
                  </div>
                  <div className="text-left">
                    <div className="text-xs font-black text-purple-700">{user.firstName || 'User'}</div>
                    <div className="text-xs font-bold text-black">Premium User</div>
                  </div>
                  <button className="p-1 hover:bg-purple-200 transition-all">
                    <ChevronDown className="w-4 h-4" strokeWidth={3} />
                  </button>
                </div>
                <button
                  onClick={() => signOut()}
                  className="px-6 py-3 text-sm font-black text-black hover:bg-red-100 transition-all border-2 border-black hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                >
                  SIGN OUT
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className="p-3 text-black hover:bg-purple-100 transition-all border-2 border-black"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? (
                <Moon className="w-5 h-5" strokeWidth={3} />
              ) : (
                <Sun className="w-5 h-5" strokeWidth={3} />
              )}
            </button>
            <button
              onClick={toggleMobileMenu}
              className="p-3 text-black hover:bg-purple-100 transition-all border-2 border-black"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" strokeWidth={3} />
              ) : (
                <Menu className="w-6 h-6" strokeWidth={3} />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden bg-white border-t-4 border-black transition-all duration-300 ${
          isMobileMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
        }`}
      >
        <div className="px-6 py-6 space-y-2">
          {/* Navigation Links */}
          {navLinks.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMobileMenu}
              className={`block px-6 py-4 text-base font-black text-black hover:bg-purple-600 hover:text-white transition-all border-2 border-black hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] ${
                index > 0 ? 'mt-2' : ''
              }`}
            >
              {link.label}
            </a>
          ))}
          
          {user && (
            <>
              <div className="border-t-2 border-black my-4 pt-4">
                <div className="text-xs font-black text-purple-600 mb-2 px-2">USER MENU</div>
                {userLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={closeMobileMenu}
                    className="block px-6 py-4 text-base font-black text-black hover:bg-purple-600 hover:text-white transition-all border-2 border-black hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] mb-2"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </>
          )}

          {/* Mobile Auth Buttons */}
          <div className="border-t-2 border-black pt-4 mt-4">
            {!user ? (
              <div className="space-y-2">
                <SignInButton mode="modal">
                  <button
                    onClick={closeMobileMenu}
                    className="w-full px-6 py-4 text-base font-black text-black hover:bg-purple-100 transition-all border-2 border-black hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center gap-2"
                  >
                    <LogIn className="w-5 h-5" strokeWidth={3} />
                    SIGN IN
                  </button>
                </SignInButton>
                <SignUpButton mode="modal">
                  <button
                    onClick={closeMobileMenu}
                    className="w-full px-6 py-4 text-base font-black text-white bg-purple-600 hover:bg-purple-700 transition-all border-2 border-black hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center gap-2"
                  >
                    <UserPlus className="w-5 h-5" strokeWidth={3} />
                    SIGN UP
                  </button>
                </SignUpButton>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="px-6 py-4 bg-purple-100 border-2 border-black flex items-center gap-3">
                  <div className="w-12 h-12 bg-purple-600 border-2 border-black flex items-center justify-center">
                    <User className="w-6 h-6 text-white" strokeWidth={3} />
                  </div>
                  <div>
                    <div className="text-sm font-black text-purple-700">{user.firstName || 'User'}</div>
                    <div className="text-xs font-bold text-black">Premium User</div>
                  </div>
                </div>
                <button
                  onClick={() => {
                    signOut();
                    closeMobileMenu();
                  }}
                  className="w-full px-6 py-4 text-base font-black text-white bg-red-600 hover:bg-red-700 transition-all border-2 border-black hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                >
                  SIGN OUT
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Status Bar - Desktop Only */}
      {user && (
        <div className="hidden lg:block bg-gradient-to-r from-purple-600 to-purple-700 border-b-2 border-black">
          <div className="max-w-[1600px] mx-auto px-6 py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-400 border border-black"></div>
                  <span className="text-xs font-black text-white">ACTIVE SESSION</span>
                </div>
                <div className="text-xs font-bold text-purple-100">
                  Last login: Today at 10:30 AM
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="bg-white/20 px-4 py-2 border border-white/30">
                  <span className="text-xs font-black text-white">7 DAY STREAK</span>
                </div>
                <div className="bg-white/20 px-4 py-2 border border-white/30">
                  <span className="text-xs font-black text-white">RANK #12</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}