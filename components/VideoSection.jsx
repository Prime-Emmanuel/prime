"use client";
import React from "react";
import { motion } from "framer-motion";
import { Globe, ShieldCheck, Zap, UserPlus } from "lucide-react";

const VALUE_POINTS = [
  {
    icon: <Globe size={40} />,
    title: "Global 24/7 Presence",
    desc: "Your business never sleeps. A website allows customers to find you and learn about your services anytime, anywhere."
  },
  {
    icon: <ShieldCheck size={40} />,
    title: "Build Instant Trust",
    desc: "A professional website acts as a digital storefront that establishes credibility and authority in your industry."
  },
  {
    icon: <Zap size={40} />,
    title: "Automate Your Sales",
    desc: "From bookings to payments, your website can handle repetitive tasks so you can focus on growing your business."
  },
  {
    icon: <UserPlus size={40} />,
    title: "Get More Customers",
    desc: "SEO optimized platforms ensure you appear in front of people searching for exactly what you offer."
  }
];

export default function VideoSection() {
  return (
    <section id="why-website" className="value-section section-container">
      <div className="section-head text-center">
        <span className="surtitle">- THE DIGITAL EDGE -</span>
        <h2 className="section-title">WHY YOUR BUSINESS <span className="accent">NEEDS A WEBSITE</span></h2>
        <p className="section-sub">Transform your business into a high-performing digital powerhouse that works for you.</p>
      </div>

      <div className="value-grid">
        {VALUE_POINTS.map((point, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="value-card"
          >
            <div className="v-icon">{point.icon}</div>
            <h3>{point.title}</h3>
            <p>{point.desc}</p>
            <div className="v-decor" />
          </motion.div>
        ))}
      </div>

      <style jsx>{`
        .value-section {
          padding-top: 150px;
          padding-bottom: 150px;
          background: #000;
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
          font-size: clamp(2.5rem, 6vw, 4rem);
          font-weight: 900;
          letter-spacing: -0.04em;
        }
        .accent { color: var(--accent-primary); }
        .section-sub { color: var(--text-secondary); max-width: 600px; margin: 24px auto 0; font-size: 1rem; }

        .value-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 30px;
        }

        .value-card {
          background: #0d0d0d;
          border: 1px solid var(--glass-border);
          border-radius: 20px;
          padding: 50px 35px;
          position: relative;
          overflow: hidden;
          transition: 0.4s;
        }
        .value-card:hover {
          border-color: var(--accent-primary);
          background: #111;
          transform: translateY(-10px);
        }

        .v-icon {
          color: var(--accent-primary);
          margin-bottom: 30px;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 80px;
          height: 80px;
          background: rgba(204, 255, 0, 0.05);
          border-radius: 50%;
          border: 1px solid rgba(204, 255, 0, 0.1);
        }

        .value-card h3 { font-size: 1.5rem; font-weight: 800; margin-bottom: 16px; color: #fff; }
        .value-card p { color: var(--text-secondary); line-height: 1.6; font-size: 0.95rem; }

        .v-decor {
          position: absolute;
          width: 150px;
          height: 150px;
          background: radial-gradient(circle, rgba(204, 255, 0, 0.05), transparent 70%);
          bottom: -75px;
          right: -75px;
          opacity: 0;
          transition: 0.4s;
        }
        .value-card:hover .v-decor { opacity: 1; }

        @media (max-width: 768px) {
          .value-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}
