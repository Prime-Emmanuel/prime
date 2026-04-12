"use client";
import React from "react";
import { motion } from "framer-motion";
import { Check, Zap, Crown, Rocket } from "lucide-react";

const PACKS = [
  {
    name: "BASIC",
    price: "Custom",
    icon: <Zap size={40} />,
    desc: "Perfect for startups and local businesses needing a professional landing page.",
    features: [
      "High-End Landing Page",
      "Mobile Responsive Design",
      "Contact Form Integration",
      "Social Media Links",
      "Basic SEO Setup",
      "1 Week Support"
    ],
    highlight: false
  },
  {
    name: "PRO",
    price: "Custom",
    icon: <Rocket size={40} />,
    desc: "Fully-featured business website with CMS and marketing optimization.",
    features: [
      "Up to 5 Premium Pages",
      "Custom CMS (Admin Panel)",
      "Advanced SEO Optimization",
      "WhatsApp Chat Integration",
      "Google Analytics Setup",
      "Speed Optimization",
      "1 Month Security & Updates"
    ],
    highlight: true
  },
  {
    name: "LUXE",
    price: "Custom",
    icon: <Crown size={40} />,
    desc: "Tailored enterprise-grade solutions with complex feature additions.",
    features: [
      "Full Web Application/E-Commerce",
      "Custom Complex Animations",
      "Database Integration",
      "Marketing Ad Strategy",
      "Priority Maintenance",
      "Lifetime Security Support",
      "Custom Branding Assets"
    ],
    highlight: false
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className="pricing-section section-container">
      <div className="section-head text-center">
        <span className="surtitle">- SOLUTIONS FOR EVERY STAGE -</span>
        <h2 className="section-title">CHOOSE YOUR <span className="accent">PACK</span></h2>
        <p className="section-sub">Premium digital architecture tailored to your business goals.</p>
      </div>

      <div className="pricing-grid">
        {PACKS.map((pack, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
            className={`pricing-card ${pack.highlight ? 'highlighted' : ''}`}
            style={{ position: 'relative' }}
          >
            {pack.highlight && <div className="popular-badge">MOST POPULAR</div>}
            
            <div className="card-top">
              <div className="pack-icon">{pack.icon}</div>
              <h3 className="pack-name">{pack.name}</h3>
              <p className="pack-desc">{pack.desc}</p>
            </div>

            <div className="features-list">
              {pack.features.map((feature, i) => (
                <div key={i} className="feature-item">
                  <Check size={18} className="check-icon" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            <div className="card-bottom">
              <a href="#contact" className={`btn-plan ${pack.highlight ? 'btn-glow' : ''}`}>
                GET STARTED
              </a>
            </div>
          </motion.div>
        ))}
      </div>

      <style jsx>{`
        .pricing-section {
          padding-top: 150px;
          padding-bottom: 250px;
          background: #000;
          position: relative;
        }
        .section-head { margin-bottom: 100px; text-align: center; }
        .surtitle {
          display: block;
          font-size: 0.8rem;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.4em;
          margin-bottom: 16px;
        }
        .section-title {
          font-size: clamp(3rem, 7vw, 5rem);
          font-weight: 900;
          letter-spacing: -0.05em;
        }
        .accent { color: var(--accent-primary); }
        .section-sub { color: var(--text-secondary); max-width: 600px; margin: 24px auto 0; font-size: 1.1rem; }

        .pricing-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
          max-width: 1200px;
          margin: 0 auto;
        }

        .pricing-card {
          background: #0d0d0d;
          border: 1px solid var(--glass-border);
          border-radius: 24px;
          padding: 60px 40px;
          position: relative;
          display: flex;
          flex-direction: column;
          transition: 0.4s;
        }

        .pricing-card.highlighted {
          background: linear-gradient(145deg, #111 0%, #0d0d0d 100%);
          border-color: rgba(204, 255, 0, 0.4);
          transform: scale(1.05);
          box-shadow: 0 40px 100px rgba(0, 0, 0, 0.5);
          z-index: 2;
        }

        .popular-badge {
          position: absolute;
          top: 0;
          left: 50%;
          transform: translate(-50%, -50%);
          background: var(--accent-primary);
          color: #000;
          padding: 8px 16px;
          border-radius: 4px;
          font-size: 0.75rem;
          font-weight: 800;
          letter-spacing: 0.1em;
        }

        .card-top { margin-bottom: 40px; text-align: center; }
        .pack-icon { color: var(--accent-primary); margin-bottom: 20px; display: flex; justify-content: center; }
        .pack-name { font-size: 1.5rem; font-weight: 900; letter-spacing: 0.1em; margin-bottom: 16px; }
        .pack-desc { color: var(--text-secondary); font-size: 0.95rem; line-height: 1.5; }

        .features-list { flex: 1; margin-bottom: 50px; }
        .feature-item {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 16px;
          color: var(--text-primary);
          font-size: 0.95rem;
        }
        .check-icon { color: var(--accent-primary); flex-shrink: 0; }

        .btn-plan {
          display: block;
          width: 100%;
          padding: 20px;
          text-align: center;
          background: transparent;
          border: 1px solid var(--glass-border);
          color: #fff;
          border-radius: 8px;
          font-weight: 800;
          letter-spacing: 0.05em;
          transition: 0.3s;
          text-decoration: none;
        }
        .pricing-card.highlighted .btn-plan {
          background: var(--accent-primary);
          color: #000;
          border: none;
        }
        .btn-plan:hover { border-color: var(--accent-primary); box-shadow: 0 10px 20px rgba(204, 255, 0, 0.1); }
        .btn-glow:hover { box-shadow: 0 10px 20px rgba(204, 255, 0, 0.4); }

        @media (max-width: 1024px) {
          .pricing-grid { grid-template-columns: 1fr; gap: 60px; }
          .pricing-card.highlighted { transform: scale(1); }
          .pricing-card { max-width: 450px; margin: 0 auto; }
        }
      `}</style>
    </section>
  );
}
