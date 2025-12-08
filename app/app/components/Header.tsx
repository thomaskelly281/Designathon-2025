'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="border-b border-gray-100 bg-white/90 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="hover:opacity-80 transition-opacity">
            <Image
              src="/logo/Logo.png"
              alt="SniffSync Logo"
              width={160}
              height={48}
              className="object-contain"
            />
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/sniff-spots" className="text-gray-600 hover:text-gray-900 font-medium transition-colors relative group">
              Sniff Spots
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-green-600 transition-all group-hover:w-full"></span>
            </Link>
            <Link href="/playdates" className="text-gray-600 hover:text-gray-900 font-medium transition-colors relative group">
              Play Dates
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-amber-500 transition-all group-hover:w-full"></span>
            </Link>
            <Link href="/#reviews" className="text-gray-600 hover:text-gray-900 font-medium transition-colors relative group">
              Reviews
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gray-900 transition-all group-hover:w-full"></span>
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden pt-4 pb-2 border-t border-gray-100 mt-4 animate-fadeIn">
            <div className="flex flex-col gap-4">
              <Link 
                href="/sniff-spots" 
                className="text-gray-700 hover:text-gray-900 font-medium py-2 px-4 rounded-xl hover:bg-green-50 transition-all flex items-center gap-3"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="w-2 h-2 rounded-full bg-green-600"></span>
                Sniff Spots
              </Link>
              <Link 
                href="/playdates" 
                className="text-gray-700 hover:text-gray-900 font-medium py-2 px-4 rounded-xl hover:bg-amber-50 transition-all flex items-center gap-3"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                Play Dates
              </Link>
              <Link 
                href="/#reviews" 
                className="text-gray-700 hover:text-gray-900 font-medium py-2 px-4 rounded-xl hover:bg-gray-100 transition-all flex items-center gap-3"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="w-2 h-2 rounded-full bg-gray-400"></span>
                Reviews
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
