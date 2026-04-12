"use client";
import React from "react";
import { motion } from "framer-motion";
import { Clock, Smartphone, TrendingUp, MessageCircle } from "lucide-react";

const TRUST_POINTS = [
  {
    icon: <Clock size={40} />,
    title: "Fast Delivery",
    desc: "Get your website delivered under 2-6 days and ready to launch without compromising quality."
  },
  {
    icon: <Smartphone size={40} />,
    title: "Mobile Friendly",
    desc: "Your website will work perfectly on mobile phones, tablets, and all desktop devices."
  },
  {
    icon: <TrendingUp size={40} />,
    title: "Building for Sales",
    desc: "I don't just design; I engineer platforms optimized for conversions and customer acquisition."
  },
  {
    icon: <MessageCircle size={40} />,
    title: "Clear Communication",
    desc: "No technical jargon. Just clear, honest communication throughout the entire project lifecycle."
  }
];

export default function Trust() {
  return (
    <section id="trust" className="trust-section section-container">
      <div className="trust-grid">
        <div className="trust-content">
          <span className="surtitle">WHY ME?</span>
          <h2 className="section-title">WHY YOU SHOULD <span className="accent">TRUST ME</span></h2>
          <p className="section-sub">
            Choosing the right partner for your digital journey is critical. 
            I combine speed, strategy, and soul to deliver results that matter.
          </p>
          
          <div className="trust-cta">
            <a href="#contact" className="btn-primary">START A PROJECT</a>
          </div>
        </div>

        <div className="points-grid">
          {TRUST_POINTS.map((point, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="trust-card"
            >
              <div className="point-icon">{point.icon}</div>
              <div className="point-info">
                <h3>{point.title}</h3>
                <p>{point.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .trust-section {
          padding-top: 150px;
          padding-bottom: 150px;
          background: #080808;
        }
        .trust-grid {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 100px;
          align-items: center;
        }

        .surtitle {
          display: block;
          font-size: 0.8rem;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.4em;
          margin-bottom: 24px;
        }
        .section-title {
          font-size: clamp(2.5rem, 5vw, 4rem);
          font-weight: 900;
          line-height: 1.1;
          margin-bottom: 30px;
          letter-spacing: -0.04em;
        }
        .accent { color: var(--accent-primary); }
        .section-sub {
          color: var(--text-secondary);
          font-size: 1.2rem;
          line-height: 1.7;
          margin-bottom: 50px;
          max-width: 500px;
        }

        .points-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 30px;
        }

        .trust-card {
          display: flex;
          gap: 24px;
          padding: 30px;
          background: #111;
          border: 1px solid var(--glass-border);
          border-radius: 16px;
          transition: 0.3s;
        }
        .trust-card:hover {
          border-color: var(--accent-primary);
          background: #151515;
          transform: translateX(10px);
        }

        .point-icon {
          color: var(--accent-primary);
          flex-shrink: 0;
          margin-top: 4px;
        }

        .point-info h3 { font-size: 1.4rem; font-weight: 800; margin-bottom: 10px; color: #fff; }
        .point-info p { color: var(--text-secondary); line-height: 1.6; font-size: 0.95rem; }

        @media (max-width: 1024px) {
          .trust-grid {
            grid-template-columns: 1fr;
            gap: 60px;
          }
          .trust-content { text-align: center; }
          .section-sub { margin-left: auto; margin-right: auto; }
        }
      `}</style>
    </section>
  );
}
