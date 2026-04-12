"use client";
import React from "react";
import { motion } from "framer-motion";
import { Monitor, Smartphone, Layout, Search, Megaphone, Layers } from "lucide-react";

const SERVICES = [
  {
    icon: <Monitor size={48} strokeWidth={1.5} />,
    title: "Web Development",
    desc: "Building E-Commerce websites that allow customers to order and pay easily."
  },
  {
    icon: <Smartphone size={48} strokeWidth={1.5} />,
    title: "Mobile Solutions",
    desc: "Seamless cross-platform mobile experiences for iOS and Android."
  },
  {
    icon: <Layout size={48} strokeWidth={1.5} />,
    title: "UI/UX Design",
    desc: "Modern, intuitive interfaces designed to wow your users and improve conversion."
  },
  {
    icon: <Search size={48} strokeWidth={1.5} />,
    title: "SEO Optimization",
    desc: "To boost your business visibility and search rankings on Google so people can easily find your business."
  },
  {
    icon: <Megaphone size={48} strokeWidth={1.5} />,
    title: "Digital Marketing",
    desc: "Results-driven digital strategies to grow your brand and reach new audiences."
  },
  {
    icon: <Layers size={48} strokeWidth={1.5} />,
    title: "SaaS Platforms",
    desc: "Robust architecture for complex software-as-a-service digital ecosystems."
  }
];

export default function Services() {
  return (
    <section id="services" className="services-section section-container">
      <div className="section-head">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span className="surtitle">WHAT I OFFER</span>
          <h2 className="section-title">
            PREMIUM <span className="accent">SERVICES</span>
          </h2>
          <p className="section-sub">
            Tailored digital solutions to elevate your brand and business.
          </p>
        </motion.div>
      </div>

      <div className="services-grid">
        {SERVICES.map((service, index) => (
          <ServiceCard key={service.title} service={service} index={index} />
        ))}
      </div>

      <style jsx>{`
        .services-section {
          padding-top: 150px;
          padding-bottom: 150px;
          background: #000;
        }
        .section-head {
          margin-bottom: 100px;
          text-align: center;
        }
        .surtitle {
          display: block;
          font-size: 0.8rem;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.4em;
          margin-bottom: 20px;
        }
        .section-title {
          font-size: clamp(2.5rem, 6vw, 4.5rem);
          font-weight: 900;
          letter-spacing: -0.04em;
          margin-bottom: 24px;
        }
        .accent { color: var(--accent-primary); }
        .section-sub {
          color: var(--text-secondary);
          max-width: 500px;
          margin: 0 auto;
          font-size: 1.1rem;
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 30px;
        }

        @media (max-width: 768px) {
          .services-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}

function ServiceCard({ service, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="service-card"
    >
      <div className="card-inner">
        <div className="icon-wrapper">{service.icon}</div>
        <h3 className="card-title">{service.title}</h3>
        <p className="card-desc">{service.desc}</p>
        <div className="card-glow" />
      </div>

      <style jsx>{`
        .service-card {
          position: relative;
          background: #121212;
          border: 1px solid var(--glass-border);
          border-radius: 24px;
          padding: 60px 40px;
          text-align: center;
          transition: all 0.4s var(--transition-smooth);
          overflow: hidden;
          cursor: default;
        }
        .service-card:hover {
          transform: translateY(-10px);
          border-color: var(--accent-primary);
          background: #151515;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
        }
        
        .icon-wrapper {
          color: var(--accent-primary);
          margin-bottom: 40px;
          display: flex;
          justify-content: center;
          transition: transform 0.4s ease;
        }
        .service-card:hover .icon-wrapper {
          transform: scale(1.1);
        }

        .card-title {
          font-size: 1.5rem;
          font-weight: 700;
          margin-bottom: 20px;
          color: #fff;
        }
        .card-desc {
          color: var(--text-secondary);
          font-size: 0.95rem;
          line-height: 1.6;
          margin: 0 auto;
        }

        .card-glow {
          position: absolute;
          width: 200px;
          height: 200px;
          background: radial-gradient(circle, rgba(204, 255, 0, 0.08), transparent 70%);
          top: -100px;
          right: -100px;
          opacity: 0;
          transition: opacity 0.4s ease;
          pointer-events: none;
        }
        .service-card:hover .card-glow {
          opacity: 1;
        }
      `}</style>
    </motion.div>
  );
}
