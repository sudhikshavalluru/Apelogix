import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Phone, X } from 'lucide-react';
import { COMPANY_CONTACT, NAV_ITEMS } from '../../data/navigation.js';
import { Button } from '../common/Button.jsx';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled ? 'nav-scrolled' : 'bg-navy-900 border-b border-navy-800/80'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between gap-8 h-16">
          {/* Brand Mark */}
          <Link
            to="/"
            className="flex items-center whitespace-nowrap shrink-0 focus-visible:outline-white"
            aria-label={`${COMPANY_CONTACT.brandName} — Home`}
          >
            <span className="font-display text-xl font-bold tracking-tight">
              <span className="text-navy-400">Ape</span><span className="text-white">Logix</span>
            </span>
          </Link>

          {/* Primary Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `nav-link text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-white nav-link-active'
                      : 'text-white/80 hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Phone + Book Consultation & Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={COMPANY_CONTACT.phones[0].href}
              className="hidden lg:flex items-center gap-2 text-white/80 hover:text-white text-sm font-medium transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              {COMPANY_CONTACT.phones[0].value}
            </a>

            <Button
              to="/contact"
              variant="light"
              size="sm"
              className="hidden md:inline-flex"
            >
              Book Consultation
            </Button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 text-white hover:bg-navy-800 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" aria-hidden="true" />
              ) : (
                <Menu className="w-6 h-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="md:hidden bg-navy-950 border-t border-navy-800"
        >
          <nav
            aria-label="Mobile navigation"
            className="max-w-7xl mx-auto px-6 py-5 flex flex-col gap-1"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `py-3 px-3 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-navy-800 text-white'
                      : 'text-white/80 hover:bg-navy-900 hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            <div className="pt-4 mt-3 border-t border-navy-800">
              <Button to="/contact" variant="light" size="md" className="w-full">
                Book Consultation
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
