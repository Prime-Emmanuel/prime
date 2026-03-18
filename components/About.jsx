"use client";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="about-section section-container">
      <div className="about-grid">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="about-info"
        >
          <h2 className="section-title">HOW I <br /><span className="accent">ARCHITECT?</span></h2>
          <p className="about-text">
            I don't just build websites; I engineer digital legacies. With a deep focus on 
            performance, accessibility, and high-end visual design, I help brands bridge 
            the gap between functionality and emotion.
          </p>
          <div className="metrics">
            <div className="metric-item">
              <span className="metric-num">05+</span>
              <span className="metric-label">Years of Mastery</span>
            </div>
            <div className="metric-item">
              <span className="metric-num">10+</span>
              <span className="metric-label">Premium Projects</span>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="about-quote"
        >
          <blockquote>
            "Elegance is not being noticed, it's being remembered."
          </blockquote>
          <p className="vision">
            My mission is to deliver software that feels as good as it looks. 
            No compromises. Just excellence.
          </p>
        </motion.div>
      </div>

      <style jsx>{`
        .about-section {
          padding-top: 100px;
          padding-bottom: 200px;
        }
        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 100px;
          align-items: center;
        }
        .section-title {
          font-size: clamp(2.5rem, 5vw, 4rem);
          line-height: 1;
          margin-bottom: 40px;
        }
        .accent {
          color: var(--accent-primary);
        }
        .about-text {
          font-size: 1.2rem;
          color: var(--text-secondary);
          margin-bottom: 60px;
          line-height: 1.8;
        }
        .metrics {
          display: flex;
          gap: 40px;
        }
        .metric-num {
          display: block;
          font-size: 2.5rem;
          font-weight: 900;
          font-family: var(--font-heading);
          color: var(--accent-primary);
        }
        .metric-label {
          font-size: 0.8rem;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.1em;
        }
        blockquote {
          font-size: 2.5rem;
          font-family: var(--font-heading);
          font-weight: 300;
          font-style: italic;
          line-height: 1.3;
          margin-bottom: 40px;
          border-left: 2px solid var(--accent-primary);
          padding-left: 30px;
        }
        .vision {
          font-size: 1.1rem;
          color: var(--text-secondary);
        }
        @media (max-width: 968px) {
          .about-grid {
            grid-template-columns: 1fr;
            gap: 60px;
          }
        }
      `}</style>
    </section>
  );
}
