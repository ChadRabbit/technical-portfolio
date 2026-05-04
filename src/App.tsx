/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";
import { AnimatePresence } from "motion/react";
import { ArrowUp, Menu } from "lucide-react";
import React, { useState, useEffect } from "react";

// Views
import { Home } from "./views/Home";
import { Work } from "./views/Work";
import { Stack } from "./views/Stack";
import { Experience } from "./views/Experience";
import { Contact } from "./views/Contact";

// Data
import { NAV_LINKS } from "./data/constants";

const resumePdfUrl = new URL("./data/Saransh_Resume.pdf", import.meta.url).href;

const Layout = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // Close menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);
  
  return (
    <div className="relative min-h-screen bg-background overflow-x-hidden selection:bg-accent selection:text-background font-sans antialiased">
      {/* Grid Background */}
      <div className="fixed inset-0 grid-overlay pointer-events-none z-0"></div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 md:px-12 h-20 glass-panel border-b border-neutral-800/50">
        <Link to="/" className="font-mono font-bold text-accent tracking-tighter text-lg z-50">
          SARANSH / DEV
        </Link>
        
        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className={`text-technical-xs transition-colors duration-300 relative group ${
                location.pathname === link.href ? "text-accent" : "text-neutral-400 hover:text-accent"
              }`}
            >
              {link.name}
              <span className={`absolute -bottom-1 left-0 h-px bg-accent transition-all duration-300 ${
                location.pathname === link.href ? "w-full" : "w-0 group-hover:w-full"
              }`}></span>
            </Link>
          ))}
        </div>

        {/* Mobile Nav Toggle */}
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden text-primary z-50 p-2"
        >
          <Menu className={`w-6 h-6 transition-transform ${isMenuOpen ? 'rotate-90' : ''}`} />
        </button>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMenuOpen && (
            <div className="fixed inset-0 bg-background/95 backdrop-blur-xl z-40 md:hidden flex flex-col items-center justify-center gap-8">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className={`text-headline-md font-bold uppercase tracking-widest ${
                    location.pathname === link.href ? "text-accent" : "text-neutral-400 hover:text-accent"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          )}
        </AnimatePresence>
      </nav>

      <div className="relative z-10 pt-20">
        <AnimatePresence mode="wait">
          {children}
        </AnimatePresence>
      </div>

      <footer className="w-full py-16 px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-10 bg-neutral-950 border-t border-neutral-800/50 relative z-20">
        <div className="text-accent font-bold font-mono tracking-tighter text-xl">
          SARANSH / DEV
        </div>
        <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 text-center">
          © 2026 SARANSH MEHRA — TAILORED WITH PRECISION
        </div>
        <div className="flex gap-8 items-center">
        <a
          href={resumePdfUrl}
          download="Saransh_Resume.pdf"
          className="font-mono text-[10px] text-accent animate-[pulse_1.2s_ease-in-out_infinite] drop-shadow-[0_0_8px_rgba(0,255,214,0.75)] hover:text-white hover:drop-shadow-[0_0_14px_rgba(255,255,255,0.95)] hover:scale-105 transition-all duration-300 uppercase tracking-widest underline underline-offset-4"
        >
          Resume.pdf
        </a>
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="p-2 technical-border text-neutral-500 hover:text-accent hover:border-accent transition-all"
            aria-label="Back to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </footer>
    </div>
  );
};

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work" element={<Work />} />
          <Route path="/stack" element={<Stack />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Layout>
    </Router>
  );
}
