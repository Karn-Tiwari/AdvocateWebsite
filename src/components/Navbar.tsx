import React, { useState } from 'react';
import { Globe, Menu, Phone, X } from 'lucide-react';
import { UI_COPY } from '../data/advocateData';
import { useApp } from '../context/AppContext';
import { BrandLogo } from './BrandLogo';

export const Navbar: React.FC = () => {
  const { lang, setLang, currentPath, navigate, contactInfo } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { path: '/', label: UI_COPY.nav.home[lang] },
    { path: '/about', label: UI_COPY.nav.about[lang] },
    { path: '/practice-areas', label: UI_COPY.nav.practice[lang] },
    { path: '/blog', label: UI_COPY.nav.blog[lang] },
    { path: '/faq', label: UI_COPY.nav.faq[lang] },
    { path: '/contact', label: UI_COPY.nav.contact[lang] },
  ];

  const handleNav = (path: string) => {
    setMobileOpen(false);
    navigate(path);
  };

  const isActive = (path: string) => {
    if (path === '/') return currentPath === '/';
    return currentPath === path || currentPath.startsWith(`${path}/`);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#E6E1D6] shadow-[0_1px_12px_rgba(17,17,17,0.04)]">
      {/* Subtle Top Info Bar */}
      <div className="bg-[#111111] text-[#E6E1D6] text-[11px] py-1.5 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="text-[#C6A04A] font-medium">
              {lang === 'hi'
                ? `पंजीयन संख्या: ${contactInfo.enrollmentNumber}`
                : `Enrollment No: ${contactInfo.enrollmentNumber}`}
            </span>
            <span className="text-white/25">|</span>
            <span>
              {contactInfo.chamber[lang]}, {contactInfo.office[lang]}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span>{contactInfo.timings[lang]}</span>
            <span className="text-white/25">|</span>
            <a
              href={`tel:+91${contactInfo.mobile}`}
              className="inline-flex items-center gap-1.5 text-[#C6A04A] hover:text-white transition-colors"
            >
              <Phone className="w-3 h-3" />
              <span>+91 {contactInfo.mobile}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNav('/');
          }}
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A04A] rounded-sm"
          aria-label="Advocate Bheemsen Tiwari Home"
        >
          <BrandLogo variant="light" lang={lang} />
        </a>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Primary Navigation">
          {navItems.map((item) => {
            const active = isActive(item.path);
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.path);
                }}
                className={`relative py-1 text-sm font-medium transition-colors ${
                  active
                    ? 'text-[#111111]'
                    : 'text-[#5A5852] hover:text-[#111111]'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#C6A04A]" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Language Switcher */}
          <div
            className="inline-flex items-center bg-[#F8F6F0] border border-[#DFD8C8] rounded-sm p-0.5"
            role="group"
            aria-label="Language Switcher"
          >
            <Globe className="w-3.5 h-3.5 text-[#C6A04A] mx-1.5 hidden sm:block" />
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`px-2 py-1 text-xs font-semibold rounded-sm transition-colors cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#111111] text-[#C6A04A]'
                  : 'text-[#5A5852] hover:text-[#111111]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('hi')}
              className={`px-2 py-1 text-xs font-semibold rounded-sm transition-colors cursor-pointer ${
                lang === 'hi'
                  ? 'bg-[#111111] text-[#C6A04A]'
                  : 'text-[#5A5852] hover:text-[#111111]'
              }`}
            >
              हिन्दी
            </button>
          </div>

          {/* Primary CTA */}
          <a
            href="/appointment"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/appointment');
            }}
            className="hidden sm:inline-flex items-center px-4 py-2 bg-[#111111] hover:bg-[#252525] text-[#C6A04A] border border-[#C6A04A]/50 text-xs sm:text-sm font-semibold rounded-sm transition-colors"
          >
            {UI_COPY.nav.appointment[lang]}
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-sm border border-[#DFD8C8] text-[#111111] hover:bg-[#F8F6F0] transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FFFFFF] border-t border-[#E6E1D6] px-4 py-5 space-y-2 shadow-lg animate-fade-up">
          {navItems.map((item) => {
            const active = isActive(item.path);
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.path);
                }}
                className={`block px-3 py-2.5 rounded-sm text-sm font-medium transition-colors ${
                  active
                    ? 'bg-[#111111] text-[#C6A04A]'
                    : 'text-[#252525] hover:bg-[#F8F6F0]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <div className="pt-2 border-t border-[#E6E1D6]">
            <a
              href="/appointment"
              onClick={(e) => {
                e.preventDefault();
                handleNav('/appointment');
              }}
              className="block w-full text-center px-4 py-2.5 bg-[#111111] text-[#C6A04A] border border-[#C6A04A]/50 text-sm font-semibold rounded-sm"
            >
              {UI_COPY.nav.appointment[lang]}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
