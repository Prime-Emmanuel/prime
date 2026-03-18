"use client";
import { motion } from "framer-motion";

/**
 * STEP 1: ADD YOUR IMAGE HERE
 * Replace the empty string below with the path to your portrait image.
 * You can put your image in the 'public' folder and use '/your-image.jpg'
 */
const HERO_IMAGE_URL = "/portrait.jpg"; 

export default function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <div className="hero-main-layout">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="hero-text-container"
          >
            <div className="status-badge">
              <span className="dot"></span>
              Available for Professional Projects
            </div>
            
            <h1 className="hero-title">
              ARCHITECTING <br />
              <span className="accent-text">DIGITAL</span> <br />
              SOLUTIONS
            </h1>
            
            <p className="hero-description">
              Autodidact Web Developer & UI Designer focusing on high-performance, 
              visually stunning digital ecosystems for modern brands, businesses and more...
            </p>
            
            <div className="hero-cta-group">
              <a href="#projects" className="cta-primary">View Portfolio</a>
              <a href="#contact" className="cta-secondary">Let's Connect</a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="hero-image-container"
          >
            <div className="immersive-frame">
              {HERO_IMAGE_URL ? (
                <img src={HERO_IMAGE_URL} alt="Hero Portrait" className="hero-img" onError={(e) => e.target.style.display = 'none'} />
              ) : null}
              <div className="img-overlay-blend"></div>
              <div className="hero-vignette"></div>
            </div>
          </motion.div>
        </div>
      </div>

      <style jsx>{`
        .hero-section {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 120px 20px;
          position: relative;
          overflow: hidden;
        }
        .hero-content {
          width: 100%;
          max-width: 1440px;
          margin: 0 auto;
        }
        .hero-main-layout {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 60px;
          align-items: center;
        }
        
        .status-badge {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 8px 16px;
          background: rgba(204, 255, 0, 0.05);
          border: 1px solid rgba(204, 255, 0, 0.2);
          border-radius: 100px;
          font-size: 11px;
          font-weight: 600;
          color: var(--accent-primary);
          text-transform: uppercase;
          letter-spacing: 0.1em;
          margin-bottom: 24px;
        }
        .status-badge .dot {
          width: 6px;
          height: 6px;
          background: var(--accent-primary);
          border-radius: 50%;
          box-shadow: 0 0 10px var(--accent-primary);
        }
        
        .hero-title {
          font-size: clamp(2.2rem, 9vw, 6.5rem);
          line-height: 0.95;
          font-weight: 900;
          letter-spacing: -0.05em;
          margin-bottom: 24px;
        }
        .accent-text {
          color: var(--accent-primary);
        }
        
        .hero-description {
          font-size: clamp(1rem, 2vw, 1.25rem);
          color: var(--text-secondary);
          line-height: 1.6;
          max-width: 550px;
          margin-bottom: 40px;
        }
        
        .hero-cta-group {
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
        }
        .cta-primary {
          background: var(--accent-primary);
          color: #000;
          padding: 16px 32px;
          font-weight: 700;
          border-radius: 4px;
          transition: 0.3s var(--transition-smooth);
        }
        .cta-secondary {
          border: 1px solid var(--glass-border);
          color: var(--text-primary);
          padding: 16px 32px;
          font-weight: 600;
          border-radius: 4px;
          transition: 0.3s;
        }
        .cta-primary:hover { transform: translateY(-5px); box-shadow: 0 10px 20px rgba(204, 255, 0, 0.2); }
        .cta-secondary:hover { background: var(--glass-bg); }
        
        .hero-image-container {
          position: relative;
          z-index: 1;
        }
        .immersive-frame {
          position: relative;
          width: 100%;
          aspect-ratio: 4/5;
          background: #0a0a0a;
          border-radius: 8px;
          overflow: hidden;
        }
        .hero-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          position: relative;
          z-index: 1;
        }
        .img-overlay-blend {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, var(--bg-primary) 0%, transparent 40%),
                      linear-gradient(to right, var(--bg-primary) 0%, transparent 20%),
                      linear-gradient(to left, var(--bg-primary) 0%, transparent 20%);
          z-index: 2;
        }
        .hero-vignette {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at center, transparent 40%, var(--bg-primary) 100%);
          z-index: 3;
          pointer-events: none;
        }
        
        @media (max-width: 1024px) {
          .hero-main-layout {
            grid-template-columns: 1fr;
            text-align: center;
            gap: 40px;
          }
          .hero-description { margin: 0 auto 40px; }
          .hero-cta-group { justify-content: center; }
          .hero-image-container { max-width: 450px; margin: 0 auto; }
        }
        @media (max-width: 480px) {
          .hero-section { padding: 100px 15px; }
          .hero-title { font-size: 2.8rem; }
          .hero-description { font-size: 0.95rem; }
          .cta-primary, .cta-secondary { width: 100%; text-align: center; }
        }
      `}</style>
    </section>
  );
}
