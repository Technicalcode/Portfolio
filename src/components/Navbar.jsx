import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Code2 } from 'lucide-react';
import { personalData } from '../data';

export default function Navbar({ currentView = 'home', onNavigate }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    if (currentView === 'about') {
      setActiveSection('about');
      return;
    }

    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Section spy
      const sections = ['home', 'skills', 'experience', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentView]);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setIsOpen(false);
    const targetSection = href.substring(1);

    if (targetSection === 'about') {
      if (onNavigate) onNavigate('about');
      return;
    }

    if (currentView === 'about') {
      if (onNavigate) {
        onNavigate('home', targetSection);
      }
    } else {
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleLogoClick = (e) => {
    e.preventDefault();
    setIsOpen(false);
    if (currentView === 'about') {
      if (onNavigate) onNavigate('home', 'home');
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || currentView === 'about'
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100 py-3.5 sm:py-4'
          : 'bg-white/75 backdrop-blur-sm py-4 sm:py-5 lg:py-6'
      }`}
    >
      <div className="w-full px-6 sm:px-10 lg:px-14 xl:px-20 2xl:px-24">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            onClick={handleLogoClick}
            className="group flex items-center gap-3 text-2xl sm:text-3xl font-black tracking-tight text-gray-950 transition-colors cursor-pointer"
          >
            <div className="flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-indigo-600 text-white shadow-md group-hover:scale-105 transition-transform">
              <Code2 className="w-6 h-6" />
            </div>
            <span className="font-extrabold tracking-tight">
              Aditya<span className="text-indigo-600">.</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1.5 lg:gap-2.5 bg-gray-50/90 p-2 sm:p-2.5 rounded-full border border-gray-200/80 shadow-xs">
            {personalData.navLinks.map((link) => {
              const linkKey = link.href.substring(1);
              const isActive =
                currentView === 'about'
                  ? linkKey === 'about'
                  : activeSection === linkKey;

              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`px-4 sm:px-5 lg:px-6 py-2 sm:py-2.5 rounded-full text-sm sm:text-base lg:text-lg font-semibold transition-all duration-200 relative cursor-pointer ${
                    isActive
                      ? 'text-indigo-600 font-bold'
                      : 'text-gray-600 hover:text-gray-950 hover:bg-white/70'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.span
                      layoutId="activePill"
                      className="absolute inset-0 bg-white rounded-full -z-10 shadow-xs border border-indigo-100"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop Right CTA */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={(e) => handleLinkClick(e, '#contact')}
              className="inline-flex items-center gap-2.5 px-6 sm:px-7 lg:px-8 py-3 sm:py-3.5 rounded-full text-xs sm:text-sm lg:text-base font-extrabold uppercase tracking-wider bg-indigo-600 text-white hover:bg-indigo-700 transition-all duration-200 shadow-lg shadow-indigo-200 hover:shadow-indigo-300 transform active:scale-95 cursor-pointer"
            >
              Let's Talk
              <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2.5 rounded-xl text-gray-700 hover:text-indigo-600 hover:bg-gray-100 focus:outline-hidden transition-colors"
              aria-label="Toggle navigation menu"
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-white/95 backdrop-blur-md border-b border-gray-100 px-4 pt-3 pb-5 shadow-lg overflow-hidden"
          >
            <div className="flex flex-col gap-1.5">
              {personalData.navLinks.map((link) => {
                const linkKey = link.href.substring(1);
                const isActive =
                  currentView === 'about'
                    ? linkKey === 'about'
                    : activeSection === linkKey;

                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-indigo-50 text-indigo-600 font-semibold'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {link.name}
                  </a>
                );
              })}

              <div className="pt-3 mt-1 border-t border-gray-100">
                <button
                  onClick={(e) => handleLinkClick(e, '#contact')}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider bg-indigo-600 text-white hover:bg-indigo-700 transition-colors cursor-pointer"
                >
                  Let's Talk
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
