"use client";
import React from "react";
import { motion } from "framer-motion";
import { MessageSquare, Layout, CheckCircle2, Rocket, ShieldCheck, UserCheck } from "lucide-react";

const PROCESS_STEPS = [
  {
    icon: <MessageSquare size={32} />,
    title: "Discovery",
    desc: "You tell me about your business or project goals and specific needs."
  },
  {
    icon: <Layout size={32} />,
    title: "Free Mockup",
    desc: "I provide a comprehensive mockup for free and present it to you for feedback."
  },
  {
    icon: <CheckCircle2 size={32} />,
    title: "Validation & Design",
    desc: "After validation, I design the complete website with problem-solving additions."
  },
  {
    icon: <Rocket size={32} />,
    title: "Review & Launch",
    desc: "You review the final product, we make adjustments, and then we launch it."
  },
  {
    icon: <ShieldCheck size={32} />,
    title: "Maintenance & Ads",
    desc: "I handle advertisement, ongoing maintenance, and security updates."
  },
  {
    icon: <UserCheck size={32} />,
    title: "Relax & Grow",
    desc: "Sit back and relax while your website attracts frequent customers and scales sales."
  }
];

export default function Process() {
  return (
    <section id="process" className="process-section section-container">
      <div className="section-head text-center">
        <span className="surtitle">- HOW IT WORKS -</span>
        <h2 className="section-title">MY <span className="accent">PROCESS</span></h2>
        <p className="section-sub">A streamlined approach from idea to high-performing digital platform.</p>
      </div>

      <div className="process-grid">
        {PROCESS_STEPS.map((step, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="process-card"
            style={{ position: 'relative' }}
          >
            <div className="step-num">0{index + 1}</div>
            <div className="icon-box">{step.icon}</div>
            <h3>{step.title}</h3>
            <p>{step.desc}</p>
          </motion.div>
        ))}
      </div>

      <style jsx>{`
        .process-section {
          padding-top: 150px;
          padding-bottom: 150px;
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

        .process-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 40px;
        }

        .process-card {
          padding: 50px 40px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--glass-border);
          border-radius: 20px;
          position: relative;
          transition: 0.4s;
          overflow: hidden;
        }
        .process-card:hover {
          background: rgba(255, 255, 255, 0.07);
          border-color: var(--accent-primary);
          transform: translateY(-5px);
        }

        .step-num {
          position: absolute;
          top: 30px;
          right: 30px;
          font-size: 4rem;
          font-weight: 900;
          color: rgba(204, 255, 0, 0.05);
          line-height: 1;
        }

        .icon-box {
          width: 70px;
          height: 70px;
          background: rgba(204, 255, 0, 0.1);
          color: var(--accent-primary);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 30px;
          border: 1px solid rgba(204, 255, 0, 0.2);
        }

        .process-card h3 { font-size: 1.5rem; font-weight: 800; margin-bottom: 16px; color: #fff; }
        .process-card p { color: var(--text-secondary); line-height: 1.6; font-size: 1rem; }

        @media (max-width: 1024px) {
          .process-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 640px) {
          .process-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}
