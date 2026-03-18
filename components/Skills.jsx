"use client";
import { motion } from "framer-motion";
import { Code2, Palette, Cpu, Globe, Rocket, Zap } from "lucide-react";

const skillSets = [
  { icon: <Code2 size={40} />, title: "Full-stack Development", desc: "Building scalable, high-performance systems with Next.js and Node." },
  { icon: <Palette size={40} />, title: "UI/UX Engineering", desc: "Creating world-class, pixel-perfect interfaces with advanced CSS." },
  { icon: <Cpu size={40} />, title: "Architecture Design", desc: "Designing robust, decoupled system architectures for complex apps." },
  { icon: <Globe size={40} />, title: "Performance Scaling", desc: "Optimizing Web Vitals and server-side complexity to the extreme." },
  { icon: <Rocket size={40} />, title: "Deployment Specialist", desc: "Elite CI/CD and cloud infrastructure management." },
  { icon: <Zap size={40} />, title: "Rapid Prototyping", desc: "Turning high-level concepts into functional MVPs in record time." },
];

export default function Skills() {
  return (
    <section id="skills" className="skills-section section-container">
      <div className="section-head">
        <h2 className="section-title">Core <span className="accent">Expertise</span></h2>
        <p className="section-sub">Where elite engineering meets creative intuition.</p>
      </div>

      <div className="skills-grid">
        {skillSets.map((skill, index) => (
          <motion.div
            key={skill.title}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="skill-card"
          >
            <div className="skill-icon">{skill.icon}</div>
            <h3 className="skill-title">{skill.title}</h3>
            <p className="skill-desc">{skill.desc}</p>
          </motion.div>
        ))}
      </div>

      <style jsx>{`
        .skills-section {
          padding-bottom: 200px;
        }
        .section-head {
          margin-bottom: 80px;
        }
        .accent {
          color: var(--accent-primary);
        }
        .section-sub {
          color: var(--text-secondary);
          font-size: 1.1rem;
          margin-top: 10px;
        }
        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 30px;
        }
        .skill-card {
          padding: 50px 40px;
          background: var(--bg-secondary);
          border: 1px solid var(--glass-border);
          border-radius: 4px;
          transition: all 0.4s var(--transition-smooth);
          position: relative;
          overflow: hidden;
        }
        .skill-card::after {
          content: "";
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at top right, rgba(204, 255, 0, 0.05), transparent 70%);
          opacity: 0;
          transition: opacity 0.4s ease;
        }
        .skill-card:hover {
          border-color: var(--accent-primary);
          transform: translateY(-5px);
        }
        .skill-card:hover::after {
          opacity: 1;
        }
        .skill-icon {
          color: var(--accent-primary);
          margin-bottom: 30px;
        }
        .skill-title {
          font-size: 1.5rem;
          margin-bottom: 15px;
          font-weight: 700;
        }
        .skill-desc {
          font-size: 1rem;
          color: var(--text-secondary);
          line-height: 1.6;
        }
        @media (max-width: 768px) {
          .skills-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
