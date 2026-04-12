"use client";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Home, User, Briefcase, Zap, MessageSquare } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#", icon: <Home size={22} /> },
  { name: "About", href: "#about", icon: <User size={22} /> },
  { name: "Projects", href: "#projects", icon: <Briefcase size={22} /> },
  { name: "Skills", href: "#skills", icon: <Zap size={22} /> },
  { name: "Contact", href: "#contact", icon: <MessageSquare size={22} /> },
];

export default function FloatingNavbar() {
  const [active, setActive] = useState("Home");
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* DESKTOP NAVBAR */}
      <nav className={`nav-desktop ${isScrolled ? "scrolled" : ""}`}>
        <div className="nav-inner">
          <div className="nav-logo">PRIME<span className="dot">.</span></div>
          
          <div className="nav-links">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`link-item ${active === link.name ? "active" : ""}`}
                onClick={() => setActive(link.name)}
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="nav-action">
            <a href="#contact" className="btn-hire">Upgrade Your Business ?</a>
          </div>
        </div>
      </nav>

      {/* MOBILE NAVBAR */}
      <nav className="nav-mobile">
        <div className="mobile-pill">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`mobile-icon-link ${active === link.name ? "active" : ""}`}
              onClick={() => setActive(link.name)}
            >
              {link.icon}
              {active === link.name && (
                <motion.div layoutId="mob-dot" className="active-dot" />
              )}
            </a>
          ))}
        </div>
      </nav>

      <style jsx>{`
        /* UNIVERSAL TOKENS */
        .dot { color: var(--accent-primary); }

        /* DESKTOP NAVIGATION */
        .nav-desktop {
          position: fixed;
          top: 30px;
          left: 50%;
          transform: translateX(-50%);
          width: 90%;
          max-width: 1000px;
          z-index: 9999;
          transition: all 0.5s var(--transition-smooth);
          display: block;
        }
        .nav-desktop.scrolled {
          top: 20px;
          max-width: 850px;
        }
        .nav-inner {
          background: rgba(18, 18, 18, 0.75);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 100px;
          padding: 10px 30px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);
        }
        .nav-logo {
          font-weight: 900;
          font-size: 1.2rem;
          color: #fff;
          flex: 0 0 auto;
        }
        .nav-links {
          display: flex;
          gap: 32px;
          justify-content: center;
          flex: 1;
        }
        .link-item {
          color: #888;
          font-size: 0.9rem;
          font-weight: 500;
          transition: 0.3s;
          position: relative;
        }
        .link-item:hover, .link-item.active {
          color: #fff;
        }
        .link-item.active::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 100%;
          height: 2px;
          background: var(--accent-primary);
          border-radius: 2px;
        }
        .nav-action {
          flex: 0 0 auto;
        }
        .btn-hire {
          background: var(--accent-primary);
          color: #000;
          padding: 8px 22px;
          border-radius: 100px;
          font-weight: 700;
          font-size: 0.85rem;
          transition: 0.3s;
        }
        .btn-hire:hover { transform: scale(1.05); }

        /* MOBILE NAVIGATION */
        .nav-mobile {
          display: none;
          position: fixed;
          bottom: 30px;
          left: 50%;
          transform: translateX(-50%);
          width: 90%;
          max-width: 450px;
          z-index: 9999;
        }
        .mobile-pill {
          background: rgba(20, 20, 20, 0.85);
          backdrop-filter: blur(25px);
          -webkit-backdrop-filter: blur(25px);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 100px;
          padding: 10px 15px;
          display: flex;
          justify-content: space-around;
          align-items: center;
          box-shadow: 0 15px 50px rgba(0, 0, 0, 0.6);
        }
        .mobile-icon-link {
          color: #666;
          padding: 10px;
          position: relative;
        }
        .mobile-icon-link.active {
          color: var(--accent-primary);
        }
        .active-dot {
          position: absolute;
          bottom: -2px;
          left: 50%;
          transform: translateX(-50%);
          width: 4px;
          height: 4px;
          background: var(--accent-primary);
          border-radius: 50%;
        }

        /* RESPONSIBILITY */
        @media (max-width: 850px) {
          .nav-desktop {
            display: none !important;
          }
          .nav-mobile {
            display: block !important;
          }
        }
      `}</style>
    </>
  );
}
