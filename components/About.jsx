"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function About() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const text = "I don't just build websites; I engineer digital legacies. With a deep focus on performance, accessibility, and high-end visual design, I help brands bridge the gap between functionality and emotion. My mission is to deliver software that feels as good as it looks. No compromises. Just excellence.";
  const words = text.split(" ");

  return (
    <section id="about" ref={containerRef} className="about-section">
      <div className="about-container">
        {/* LEFT: IMAGE SIDE */}
        <div className="about-visual">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
            className="portrait-wrapper"
          >
            <img src="/me/portrait.png" alt="Prime Emmanuel" className="portrait-img" />
            <div className="portrait-glow" />
           
          </motion.div>
        </div>

        {/* RIGHT: CONTENT SIDE */}
        <div className="about-content">
          <div className="about-header">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="surtitle"
            >
              - THE PHILOSOPHY -
            </motion.span>
            <h2 className="section-title">
              DIGITAL <span className="accent">SOLUTIONS</span>
            </h2>
          </div>

          <div className="story-container">
            <p className="story-text">
              {words.map((word, i) => (
                <Word key={i} index={i} total={words.length}>{word}</Word>
              ))}
            </p>
          </div>

          <div className="metrics-grid">
            <div className="metric">
              <span className="m-num">05+</span>
              <span className="m-label">Years of Mastery</span>
            </div>
            <div className="metric">
              <span className="m-num">10+</span>
              <span className="m-label">Premium Projects</span>
            </div>
            <div className="metric">
              <span className="m-num">95%</span>
              <span className="m-label">Client Satisfaction</span>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .about-section {
          padding-top: 150px;
          padding-bottom: 200px;
          background: #000;
          overflow: hidden;
          position: relative;
        }

        .about-container {
          width: 90%;
          max-width: 1400px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 100px;
          align-items: center;
        }

        /* VISUAL SIDE */
        .about-visual {
          position: relative;
        }
        .portrait-wrapper {
          position: relative;
          aspect-ratio: 3/4;
          background: #111;
          border-radius: 20px;
          overflow: hidden;
          border: 1px solid var(--glass-border);
          box-shadow: 0 40px 100px rgba(0, 0, 0, 0.5);
        }
        .portrait-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          filter: grayscale(0.2) contrast(1.1);
          transition: filter 0.6s ease;
        }
        .portrait-wrapper:hover .portrait-img {
          filter: grayscale(0) contrast(1);
        }
        .portrait-glow {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 40%);
        }

        /* FLOATING UI ELEMENTS */
        .floating-ui {
          position: absolute;
          padding: 12px 20px;
          background: rgba(204, 255, 0, 0.1);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(204, 255, 0, 0.2);
          border-radius: 8px;
          font-family: monospace;
          font-size: 0.75rem;
          color: var(--accent-primary);
          z-index: 3;
        }
        .f-1 { top: 10%; right: -20px; animation: float 4s infinite ease-in-out; }
        .f-2 { bottom: 15%; left: -20px; animation: float 5s infinite ease-in-out reverse; }

        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }

        /* CONTENT SIDE */
        .about-header {
          margin-bottom: 50px;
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
          font-size: clamp(3rem, 6vw, 5rem);
          font-weight: 900;
          line-height: 1;
          letter-spacing: -0.04em;
        }
        .accent { color: var(--accent-primary); }

        .story-container {
          margin-bottom: 60px;
        }
        .story-text {
          font-size: clamp(1.25rem, 2.5vw, 1.75rem);
          line-height: 1.5;
          color: #fff;
          display: flex;
          flex-wrap: wrap;
          gap: 0.35em;
        }

        .metrics-grid {
          display: flex;
          gap: 60px;
          padding-top: 50px;
          border-top: 1px solid var(--glass-border);
        }
        .metric {
          display: flex;
          flex-direction: column;
        }
        .m-num {
          font-size: 2.5rem;
          font-weight: 900;
          color: var(--accent-primary);
          line-height: 1;
          margin-bottom: 10px;
        }
        .m-label {
          font-size: 0.7rem;
          text-transform: uppercase;
          letter-spacing: 0.2em;
          color: var(--text-secondary);
        }

        @media (max-width: 1024px) {
          .about-container {
            grid-template-columns: 1fr;
            gap: 80px;
          }
          .about-visual {
            max-width: 500px;
            margin: 0 auto;
          }
          .about-header, .story-text, .metrics-grid {
            text-align: center;
            justify-content: center;
          }
          .metrics-grid { gap: 40px; }
        }
      `}</style>
    </section>
  );
}

function Word({ children, index, total }) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.6, 
        delay: index * 0.03,
        ease: [0.16, 1, 0.3, 1] 
      }}
      viewport={{ once: true }}
    >
      {children}
    </motion.span>
  );
}
