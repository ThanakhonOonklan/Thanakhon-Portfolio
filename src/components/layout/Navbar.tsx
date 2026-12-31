'use client';

import { useState, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useLocale, useTranslation } from '@/hooks';
import { getLenis } from '@/providers/SmoothScrollProvider';
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  LanguageSwitcher,
} from '@/components/ui';

interface NavItemConfig {
  name: string;
  href: string;
}

const navConfig: NavItemConfig[] = [
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Certificates', href: '#certificates' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const pathname = usePathname();
  const router = useRouter();

  const { t } = useTranslation();
  const { isEN } = useLocale();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileOpen(false);

    if (pathname !== '/') {
      if (href === '#hero' || href === '#') {
        router.push('/');
      } else {
        router.push(`/${href}`);
      }
      return;
    }

    const element = document.querySelector<HTMLElement>(href);
    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(element ?? 0);
    } else if (element) {
      element.scrollIntoView({ block: 'start' });
    } else {
      window.scrollTo({ top: 0 });
    }
  };

  return (
    <header className="fixed top-3 sm:top-5 left-0 right-0 z-50 flex flex-col items-center w-full pointer-events-none select-none px-2 sm:px-0">
      {/* Floating Island: Seamless & Frameless at top of Hero, pills only on scroll (No shadows) */}
      <nav
        aria-label="Main Navigation"
        className={`pointer-events-auto w-full max-w-7xl rounded-2xl transition-all duration-500 px-4 sm:px-6 md:px-8 py-2.5 flex items-center justify-between ${
          isScrolled
            ? 'bg-[#14171F]/50 backdrop-blur-md border border-white/[0.07]'
            : 'bg-transparent border border-transparent backdrop-blur-none'
        }`}
      >
        {/* Left: Brand Outline Text */}
        <a
          href="#hero"
          onClick={(e) => handleClick(e, '#hero')}
          className="group flex items-center cursor-pointer py-1"
          aria-label="Home"
        >
          <span
            className="navbar-brand-stroke font-en-heading text-[18px] sm:text-[22px] tracking-wider uppercase select-none leading-none"
            style={{
              fontFamily: 'var(--font-heading)',
              fontWeight: 400,
            }}
          >
            THANAKHON
          </span>
        </a>

        {/* Center: Desktop Navigation via NavigationMenu */}
        <NavigationMenu className="hidden md:flex">
          <NavigationMenuList className="gap-2 lg:gap-4">
            {navConfig.map((item) => {
              const key = item.href.replace('#', '').replace(/-/g, '_');

              return (
                <NavigationMenuItem key={item.name}>
                  <a
                    href={item.href}
                    onClick={(e) => handleClick(e, item.href)}
                    className="px-2 py-1 text-[13px] lg:text-[14px] font-medium tracking-[0.1em] text-white/40 hover:!text-[#F28CA6] transition-colors duration-200 cursor-pointer"
                    style={{ fontFamily: isEN ? 'var(--font-body)' : 'var(--font-thai)' }}
                  >
                    {t(`nav.${key}`)}
                  </a>
                </NavigationMenuItem>
              );
            })}
          </NavigationMenuList>
        </NavigationMenu>

        {/* Right: Language Switcher + Mobile Hamburger */}
        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSwitcher />

          {/* Mobile Menu Hamburger */}
          <button
            className="md:hidden p-1.5 text-white/60 hover:text-[#F28CA6] transition-colors focus:outline-none cursor-pointer rounded-lg hover:bg-white/[0.05] flex items-center justify-center"
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            aria-label={isMobileOpen ? 'Close menu' : 'Open menu'}
          >
            {isMobileOpen ? (
              <svg className="w-5 h-5 text-white/80 hover:text-[#F28CA6] transition-colors" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-5 h-5 text-white/80 hover:text-[#F28CA6] transition-colors" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Menu Container */}
      <div
        className={`pointer-events-auto md:hidden w-full max-w-7xl overflow-hidden transition-all duration-300 ${
          isMobileOpen ? 'max-h-[85vh] mt-2 opacity-100' : 'max-h-0 mt-0 opacity-0'
        }`}
      >
        <div className="rounded-2xl bg-[#12141C]/90 backdrop-blur-2xl border border-white/[0.08] p-4 flex flex-col gap-1.5 max-h-[75vh] overflow-y-auto">
          {navConfig.map((item, index) => {
            const key = item.href.replace('#', '').replace(/-/g, '_');
            return (
              <div key={item.name} className="flex flex-col">
                <a
                  href={item.href}
                  onClick={(e) => handleClick(e, item.href)}
                  className="text-[14px] font-medium tracking-[0.1em] text-white/50 hover:text-[#F28CA6] px-3 py-2 rounded-lg transition-colors duration-200"
                  style={{
                    fontFamily: isEN ? 'var(--font-body)' : 'var(--font-thai)',
                    transitionDelay: `${index * 20}ms`,
                  }}
                >
                  {t(`nav.${key}`)}
                </a>

              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile backdrop click overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[-1] pointer-events-auto md:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}
    </header>
  );
}