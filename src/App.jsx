import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, NavLink, Link, useLocation } from 'react-router-dom';
import { Phone, MapPin, ArrowRight, Menu, X, Leaf } from 'lucide-react';
import { ORG_INFO } from './data/ngoData';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import MembersPage from './pages/MembersPage';
import EventsPage from './pages/EventsPage';
import GalleryPage from './pages/GalleryPage';
import ContactPage from './pages/ContactPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [joinModalOpen, setJoinModalOpen] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const navLinks = [
    { label: 'Home', to: '/' },
    { label: 'About', to: '/about' },
    { label: 'Members', to: '/members' },
    { label: 'Events', to: '/events' },
    { label: 'Gallery', to: '/gallery' },
    { label: 'Contact', to: '/contact' },
  ];

  const handleJoinSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setJoinModalOpen(false);
    }, 2200);
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
        {/* Top Info Bar */}
        <div className="bg-[#0B2C6B] text-white text-xs sm:text-sm py-2 px-4">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-orange-400 shrink-0" />
              <span>{ORG_INFO.addressEn}</span>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-3">
                <a
                  href={`tel:${ORG_INFO.phones[0]}`}
                  className="flex items-center gap-1 hover:text-orange-300 transition"
                >
                  <Phone className="w-3.5 h-3.5 text-orange-400" />
                  <span>Official: {ORG_INFO.phones[0]}</span>
                </a>
                <span className="text-white/40">|</span>
                <a
                  href={`tel:${ORG_INFO.phones[1]}`}
                  className="hover:text-orange-300 transition"
                >
                  {ORG_INFO.phones[1]}
                </a>
              </div>
              <button
                onClick={() => setJoinModalOpen(true)}
                className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-3 py-1 rounded-full text-xs flex items-center gap-1 transition cursor-pointer"
              >
                Join Now <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>

        {/* Main Navbar */}
        <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3">
              <img
                src="/images/logo.jpg"
                alt="Association Logo"
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover border-2 border-orange-500 shadow-sm"
              />
              <div>
                <h1 className="text-sm sm:text-base font-bold text-[#0B2C6B] leading-tight">
                  {ORG_INFO.nameBn}
                </h1>
                <p className="text-[11px] sm:text-xs text-slate-500 font-medium">
                  ESTD. 2021 | REGD. {ORG_INFO.regNo} | DARPAN: {ORG_INFO.darpanId}
                </p>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-7 font-medium text-slate-700">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `text-sm transition ${
                      isActive ? 'text-orange-600 font-bold' : 'hover:text-orange-600'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <a
                href={`tel:${ORG_INFO.phones[0]}`}
                className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2.5 rounded-lg font-semibold text-sm flex items-center gap-2 shadow-sm transition"
              >
                <Phone className="w-4 h-4" />
                {ORG_INFO.phones[0]}
              </a>
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Nav Drawer */}
          {mobileMenuOpen && (
            <div className="lg:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-3">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `block py-2 font-medium ${
                      isActive ? 'text-orange-600 font-bold' : 'text-slate-700 hover:text-orange-600'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setJoinModalOpen(true);
                }}
                className="w-full bg-orange-500 text-white py-2.5 rounded-lg font-semibold"
              >
                সদস্য হোন (Join Now)
              </button>
            </div>
          )}
        </header>

        {/* Page Content */}
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage onOpenJoin={() => setJoinModalOpen(true)} />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/members" element={<MembersPage onOpenJoin={() => setJoinModalOpen(true)} />} />
            <Route path="/events" element={<EventsPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="bg-[#081F4D] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 border-b border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-sm sm:text-base font-semibold text-emerald-300">
              <Leaf className="w-5 h-5 shrink-0" />
              <span>{ORG_INFO.pollutionSlogan}</span>
            </div>
            <div className="text-xs text-blue-200">
              Regd: {ORG_INFO.regNo} | DARPAN ID: {ORG_INFO.darpanId}
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-blue-200/80">
            <p>© {new Date().getFullYear()} {ORG_INFO.nameEn}. All Rights Reserved.</p>
            <p>
              Developed by{' '}
              <a
                href="https://globeforge.co.in"
                target="_blank"
                rel="noopener noreferrer"
                className="text-orange-400 hover:text-orange-300 font-semibold underline underline-offset-2"
              >
                Globeforge
              </a>
            </p>
          </div>
        </footer>

        {/* Join Modal */}
        {joinModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-md w-full p-6 relative shadow-2xl">
              <button
                onClick={() => setJoinModalOpen(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
              <h3 className="text-xl font-bold text-[#0B2C6B] mb-1">সদস্য হোন (Join Association)</h3>
              <p className="text-xs text-slate-500 mb-4">
                অফিসিয়াল নম্বর: {ORG_INFO.phones[0]} / {ORG_INFO.phones[1]}
              </p>
              <form onSubmit={handleJoinSubmit} className="space-y-3">
                <input
                  type="text"
                  required
                  placeholder="আপনার পূর্ণ নাম"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
                <input
                  type="tel"
                  required
                  placeholder="ফোন নম্বর"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
                <input
                  type="text"
                  placeholder="সাউন্ড / লাইট প্রতিষ্ঠানের নাম"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
                <button
                  type="submit"
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded-xl transition cursor-pointer"
                >
                  {formSubmitted ? 'ধন্যবাদ! আবেদন গৃহীত হয়েছে ✓' : 'আবেদন পাঠান'}
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </BrowserRouter>
  );
}
