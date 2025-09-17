"use client";

import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { useState, useEffect } from 'react';

const Navbar = () => {
    let isLogin;
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [authType, setAuthType] = useState('login');

  // Set auth type based on current route
  useEffect(() => {
    isLogin = Boolean(window.localStorage.getItem("user_jwt"));
    if (pathname.includes('/auth')) {
      const type = searchParams.get('type') || 'login';
      setAuthType(type);
    }
  }, [pathname, searchParams]);

  const isActive = (path) => {
    if (path === '/auth') {
      return pathname.includes('/auth');
    }
    return pathname === path;
  };

  const navLinks = [
    { name: 'Calculator', href: '/calculate' },
    { name: 'Dashboard', href: '/dashboard' },
    { name: authType === 'login' ? 'Login' : 'Sign Up', href: `/auth/page?type=${authType}` },
    { name: isLogin === true ? "Profile": "", href: "/profile"}
  ];

  return (
    <nav className="bg-gradient-to-r from-blue-900 to-purple-900 text-white shadow-lg font-sans border-b border-blue-700/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex-shrink-0 flex items-center">
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg p-2 mr-2 shadow-md">
                <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                </svg>
              </div>
              <span className="text-xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-blue-200 to-purple-200">
                Rainalytics
              </span>
            </Link>
          </div>

          {/* Desktop Navigation - Moved to right side */}
          <div className="hidden md:flex md:items-center md:space-x-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`inline-flex items-center px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                  isActive(link.href)
                    ? 'bg-blue-700/30 backdrop-blur-sm text-white shadow-inner border border-blue-500/30'
                    : 'text-blue-100 hover:bg-blue-700/20 hover:backdrop-blur-sm hover:text-white hover:border hover:border-blue-400/20'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-blue-100 hover:bg-blue-700/30 hover:text-white focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-400 backdrop-blur-sm"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {!isMenuOpen ? (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              ) : (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden backdrop-blur-md">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-blue-900/80 border-t border-blue-700/30">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`block px-3 py-2 rounded-md text-base font-medium transition-all duration-200 ${
                  isActive(link.href)
                    ? 'bg-blue-700/30 text-white shadow-inner border border-blue-500/30'
                    : 'text-blue-100 hover:bg-blue-700/20 hover:text-white hover:border hover:border-blue-400/20'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;