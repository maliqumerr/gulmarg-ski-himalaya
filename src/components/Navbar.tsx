import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface NavDropdownItem {
  label: string;
  to: string;
}

const DROPDOWNS: Record<string, NavDropdownItem[]> = {
  Packages: [
    { label: 'Beginner Ski Packages', to: '/packages/beginner-ski-packages' },
    { label: 'Intermediate Ski Packages', to: '/packages/intermediate-ski-packages' },
    { label: 'Advanced Ski Packages', to: '/packages/advanced-ski-packages' },
    { label: 'Snowboarding Packages', to: '/packages/snowboarding-packages' },
    { label: 'All Packages', to: '/packages' },
  ],
  'Ski Trips': [
    { label: '3-Day Beginner Ski Trip', to: '/packages/beginner-ski-packages' },
    { label: '5-Day Beginner Ski Trip', to: '/packages/beginner-ski-packages' },
    { label: '7-Day Beginner Ski Trip', to: '/packages/beginner-ski-packages' },
    { label: 'Apharwat Powder Trips', to: '/packages/advanced-ski-packages' },
  ],
  Lessons: [
    { label: 'Beginner Ski Lessons', to: '/packages/beginner-ski-packages' },
    { label: 'Private Ski Lessons', to: '/private-ski-lessons' },
    { label: 'Snowboarding Lessons', to: '/packages/snowboarding-packages' },
  ],
  'Ski Guiding': [
    { label: 'Our Guides & Instructors', to: '/our-guides' },
    { label: 'Apharwat Backcountry Guiding', to: '/packages/advanced-ski-packages' },
    { label: 'Kongdori Phase 1 Guiding', to: '/packages/intermediate-ski-packages' },
    { label: 'Ski Equipment Rental', to: '/ski-equipment-rental' },
  ],
  'Gulmarg Guide': [
    { label: 'About Gulmarg & Apharwat', to: '/about-gulmarg' },
    { label: 'Gulmarg Gallery', to: '/gallery' },
    { label: 'Alpine Accommodation', to: '/accommodation' },
  ],
};

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-white/50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" onClick={() => setMobileOpen(false)}>
            <BrandLogo />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-6 text-sm font-medium text-[#0A192F]">
            <Link
              to="/"
              className={`hover:text-[#0B2545] transition-colors ${
                isActive('/') ? 'text-[#0B2545] font-semibold' : ''
              }`}
            >
              Home
            </Link>
            {Object.entries(DROPDOWNS).map(([label, items]) => (
              <div
                key={label}
                className="relative"
                onMouseEnter={() => setOpenMenu(label)}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <button
                  type="button"
                  onClick={() => setOpenMenu(openMenu === label ? null : label)}
                  className="flex items-center gap-1 py-2 hover:text-[#0B2545] transition-colors cursor-pointer"
                >
                  <span>{label}</span>
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>
                {openMenu === label && (
                  <div className="absolute left-0 top-full w-60 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 z-50">
                    {items.map((item) => (
                      <Link
                        key={item.label}
                        to={item.to}
                        onClick={() => setOpenMenu(null)}
                        className="block px-4 py-2.5 text-sm text-[#0A192F] hover:bg-[#EBF6F7] hover:text-[#0B2545] transition-colors"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <Link
              to="/our-guides"
              className={`hover:text-[#0B2545] transition-colors ${
                isActive('/our-guides') ? 'text-[#0B2545] font-semibold' : ''
              }`}
            >
              Our Guides
            </Link>
            <Link
              to="/about-founder"
              className={`hover:text-[#0B2545] transition-colors ${
                isActive('/about-founder') ? 'text-[#0B2545] font-semibold' : ''
              }`}
            >
              Founder
            </Link>
            <Link
              to="/about"
              className={`hover:text-[#0B2545] transition-colors ${
                isActive('/about') ? 'text-[#0B2545] font-semibold' : ''
              }`}
            >
              About Us
            </Link>
            <Link
              to="/contact"
              className={`hover:text-[#0B2545] transition-colors ${
                isActive('/contact') ? 'text-[#0B2545] font-semibold' : ''
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden xl:flex items-center gap-3">
            <Link
              to="/booking"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#0B2545] text-white text-sm font-semibold hover:bg-[#06162B] transition-all shadow-sm"
            >
              Enquire Now
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="xl:hidden p-2 rounded-lg text-[#0A192F] hover:bg-slate-100"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-white border-t border-slate-100 px-4 py-5 space-y-3 shadow-lg max-h-[80vh] overflow-y-auto">
          {Object.entries(DROPDOWNS).map(([label, items]) => (
            <div key={label} className="border-b border-slate-100 pb-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0B2545] mb-1">
                {label}
              </p>
              {items.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className="block py-1.5 pl-3 text-sm text-[#0A192F]"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          ))}
          <Link to="/about" onClick={() => setMobileOpen(false)} className="block py-1.5 font-medium">
            About Us
          </Link>
          <Link to="/contact" onClick={() => setMobileOpen(false)} className="block py-1.5 font-medium">
            Contact
          </Link>
          <Link
            to="/booking"
            onClick={() => setMobileOpen(false)}
            className="block w-full text-center mt-3 py-3 rounded-full bg-[#0B2545] text-white font-semibold"
          >
            Enquire Now
          </Link>
        </div>
      )}
    </header>
  );
};
