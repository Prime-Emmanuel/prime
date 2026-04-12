"use client";
import { color, motion } from "framer-motion";

/**
 * STEP 1: ADD YOUR IMAGE HERE
 */
const HERO_IMAGE_URL = "/portrait.jpg"; 

export default function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-container">
        <div className="hero-grid">
          <div className="hero-text-side">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="status-indicator">
                <span className="pulse-dot"></span>
                ACTIVE FOR YOUR PROJECTS
              </div>

              <h1 className="hero-display">
                DEVELOPING <br />
                <span className="outline-text">DIGITAL</span> <br />
              SOLUTIONS
              </h1>

              <p className="hero-sub">
                I build websites that help local and foreign businesses get more customers and sales as well as optimizing their activities.
              </p>

              <div className="hero-actions">
                <a href="#projects" className="btn-primary">VIEW MY WORK</a>
                <a href="#contact" className="btn-secondary">LET'S CONNECT</a>
              </div>
            </motion.div>
          </div>

          <div className="hero-visual-side">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.2 }}
              className="immersive-image-layer"
            >
              <div className="image-frame">
                {HERO_IMAGE_URL && (
                  <img src={HERO_IMAGE_URL} alt="Prime Emmanuel" className="main-portrait" />
                )}
                <div className="vignette-overlay" />
                
                {/* SCRIPT OVERLAY */}
                <motion.div 
                  initial={{ opacity: 0, rotate: -5, y: 20 }}
                  animate={{ opacity: 1, rotate: -15, y: 0 }}
                  transition={{ delay: 1, duration: 1 }}
                  className="script-overlay"
                >
                  Premium <br /> Crafted
                </motion.div>

                {/* COORDINATES DECOR */}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@200..800&family=La+Belle+Aurore&display=swap');

        .hero-section {
          min-height: 100vh;
          position: relative;
          display: flex;
          align-items: center;
          padding-top: 100px;
          overflow: hidden;
          background: #080808;
        }

        .hero-container {
          width: 90%;
          max-width: 1400px;
          margin: 0 auto;
        }

        .hero-grid {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 60px;
          align-items: center;
        }

        /* TEXT SIDE */
        .status-indicator {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 0.7rem;
          letter-spacing: 0.2em;
          color: var(--text-secondary);
          margin-bottom: 30px;
        }
        .pulse-dot {
          width: 6px;
          height: 6px;
          background: var(--accent-primary);
          border-radius: 50%;
          animation: pulse 2s infinite;
        }
        @keyframes pulse {
          0% { box-shadow: 0 0 0 0 rgba(204, 255, 0, 0.4); }
          70% { box-shadow: 0 0 0 10px rgba(204, 255, 0, 0); }
          100% { box-shadow: 0 0 0 0 rgba(204, 255, 0, 0); }
        }

        .hero-display {
          font-size: clamp(3rem, 10vw, 7.5rem);
          line-height: 0.9;
          font-weight: 900;
          letter-spacing: -0.05em;
          text-transform: uppercase;
          margin-bottom: 30px;
          font-family: 'Plus Jakarta Sans', sans-serif;
        }
        .outline-text {
          color: transparent;
          -webkit-text-stroke: 1.5px var(--accent-primary);
        }

        .hero-sub {
          font-size: 1.1rem;
          color: var(--text-secondary);
          max-width: 500px;
          line-height: 1.6;
          margin-bottom: 50px;
        }

        .hero-actions {
          display: flex;
          gap: 16px;
        }
        .btn-primary {
          background: var(--accent-primary);
          color: #000;
          padding: 20px 40px;
          font-weight: 800;
          font-size: 0.85rem;
          letter-spacing: 0.1em;
          border-radius: 4px;
          transition: 0.3s;
        }
        .btn-secondary {
          border: 1px solid var(--glass-border);
          color: #fff;
          padding: 20px 40px;
          font-weight: 700;
          font-size: 0.85rem;
          letter-spacing: 0.1em;
          border-radius: 4px;
          transition: 0.3s;
        }
        .btn-primary:hover { transform: translateY(-5px); box-shadow: 0 15px 30px rgba(204, 255, 0, 0.25); }
        .btn-secondary:hover { background: rgba(255, 255, 255, 0.05); }

        /* VISUAL SIDE */
        .immersive-image-layer {
          position: relative;
        }
        .image-frame {
          position: relative;
          width: 100%;
          aspect-ratio: 0.8 / 1;
          background: #111;
          border-radius: 20px;
          overflow: hidden;
          border: 1px solid var(--glass-border);
        }
        .main-portrait {
          width: 100%;
          height: 100%;
          object-fit: cover;
          filter: grayscale(20%);
          transition: 0.6s var(--transition-smooth);
        }
        .image-frame:hover .main-portrait {
          filter: grayscale(0%);
          transform: scale(1.05);
        }
        
        .vignette-overlay {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at center, transparent 30%, rgba(8, 8, 8, 0.8) 100%);
          pointer-events: none;
        }

        /* SCRIPT OVERLAY */
        .script-overlay {
          position: absolute;
          top: 15%;
          right: -10%;
          font-family: 'La Belle Aurore', cursive;
          font-size: clamp(2rem, 5vw, 4rem);
          color: var(--accent-primary);
          line-height: 1;
          text-shadow: 0 0 20px rgba(204, 255, 0, 0.4);
          transform: rotate(-15deg);
          pointer-events: none;
          z-index: 5;
        }

        .decor-coords {
          position: absolute;
          bottom: 30px;
          right: 30px;
          font-size: 0.6rem;
          color: rgba(255, 255, 255, 0.3);
          letter-spacing: 0.1em;
          font-weight: 500;
        }

        /* RESPONSIVENESS */
        @media (max-width: 1100px) {
          .hero-grid { grid-template-columns: 1fr; gap: 80px; text-align: center; }
          .hero-sub { margin: 0 auto 50px; }
          .hero-actions { justify-content: center; }
          .hero-visual-side { max-width: 500px; margin: 0 auto; }
          .script-overlay { right: 5%; }
        }
        @media (max-width: 480px) {
          .hero-display { font-size: 3.5rem; }
          .hero-actions { flex-direction: column; width: 100%; }
          .btn-primary, .btn-secondary { width: 100%; text-align: center; }
        }
      `}</style>
    </section>
  );
}
