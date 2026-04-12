"use client";
import React from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ExternalLink, Github, Layers, Target, Zap } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";

const PROJECT_DATA = {
  "genezi-pmc-sarl": {
    title: "Geneziz Pmc SARL",
    category: "Product Design / Fintech",
    image: "/projects/geneziz.png",
    description: "A high-performance financial dashboard for crypto-native hedge funds.",
    challenge: "The primary challenge was visualizing complex real-time market data without compromising performance or clarity.",
    solution: "I implemented a custom WebGL-based visualization layer using Three.js, integrated with a multi-threaded data processing engine.",
    results: ["30% increase in data processing efficiency", "99.9% uptime for real-time tickers", "Winner of the 'Fintech Design of the Year' award"],
    tags: ["Next.js", "Three.js", "Tailwind", "Socket.io"],
  },
  "nexgen-agency": {
    title: "NexGen Agency",
    category: "Creative Branding",
    image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1374&auto=format&fit=crop",
    description: "A full-service creative agency website with immersive 3D interactions.",
    challenge: "Creating a site that feels alive and interactive while maintaining accessibility and SEO standards.",
    solution: "Used Framer Motion for complex scroll-triggered animations and GSAP for micro-interactions.",
    results: ["50% higher user engagement", "Fastest loading creative site in its niche", "Featured on Awwwards"],
    tags: ["React", "GSAP", "Framer Motion", "SEO"],
  },
  "vortex-hub": {
    title: "Vortex Hub",
    category: "Complex Web App",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1470&auto=format&fit=crop",
    description: "A collaborative project management tool for large-scale engineering teams.",
    challenge: "Scaling real-time collaboration features to handle hundreds of concurrent users on a single canvas.",
    solution: "Architected a distributed websocket system with CRDT-based conflict resolution.",
    results: ["Handles 500+ concurrent users per canvas", "Sub-50ms latency for all users", "Used by 10+ Fortune 500 companies"],
    tags: ["Node.js", "Redis", "React", "WebRTC"],
  },
  "aura-mobile": {
    title: "Aura Mobile",
    category: "iOS Development",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1470&auto=format&fit=crop",
    description: "An augmented reality meditation app that transforms your environment into a zen garden.",
    challenge: "Optimizing AR scene rendering for mobile devices WITHOUT draining the battery abnormally.",
    solution: "Custom Metal shaders and careful asset management using RealityKit.",
    results: ["4.9 star rating on App Store", "1M+ downloads within 6 months", "Apple Design Award nominee"],
    tags: ["Swift", "ARKit", "Metal", "RealityKit"],
  }
};

export default function ProjectDetail() {
  const params = useParams();
  const slug = params.slug;
  const project = PROJECT_DATA[slug];

  if (!project) {
    return (
      <div className="not-found-container">
        <h1>Project Not Found</h1>
        <Link href="/" className="back-home">Back to Home</Link>
        <style jsx>{`
          .not-found-container {
            height: 100vh;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            background: #000;
            color: #fff;
          }
          .back-home { color: var(--accent-primary); margin-top: 20px; }
        `}</style>
      </div>
    );
  }

  return (
    <main className="project-page">
      {/* HEADER / NAVIGATION */}
      <nav className="project-nav">
        <Link href="/" className="back-link">
          <ArrowLeft size={20} /> Back to Portfolio
        </Link>
      </nav>

      {/* HERO SECTION */}
      <section className="project-hero">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="hero-content"
        >
          <span className="p-cat">{project.category}</span>
          <h1 className="p-title">{project.title}</h1>
          <p className="p-desc">{project.description}</p>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="p-main-image-container"
        >
          <img src={project.image} alt={project.title} className="p-main-image" />
          <div className="vignette" />
        </motion.div>
      </section>

      {/* DETAILS GRID */}
      <section className="project-details">
        <div className="details-grid">
          {/* CHALLENGE */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="detail-card"
          >
            <div className="detail-icon"><Target size={32} /></div>
            <h3>The Challenge</h3>
            <p>{project.challenge}</p>
          </motion.div>

          {/* SOLUTION */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="detail-card highlight"
          >
            <div className="detail-icon"><Zap size={32} /></div>
            <h3>The Solution</h3>
            <p>{project.solution}</p>
          </motion.div>
        </div>

        {/* RESULTS SECTION */}
        <div className="results-section">
          <h3>Results & Impact</h3>
          <ul className="results-list">
            {project.results.map((res, i) => (
              <motion.li 
                key={i}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                {res}
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      {/* FOOTER ACTIONS */}
      <footer className="project-footer">
        <div className="footer-content">
          <div className="tags-row">
            {project.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
          </div>
          <div className="action-row">
            <a href="#" className="btn-main"><ExternalLink size={20} /> LIVE DEMO</a>
            <a href="#" className="btn-alt"><Github size={20} /> SOURCE CODE</a>
          </div>
        </div>
      </footer>

      <style jsx>{`
        .project-page {
          background: #080808;
          color: #fff;
          min-height: 100vh;
          padding-bottom: 100px;
        }

        .project-nav {
          padding: 40px;
          display: flex;
          justify-content: flex-start;
          position: fixed;
          top: 0;
          left: 0;
          z-index: 100;
          width: 100%;
          background: linear-gradient(to bottom, #080808 0%, transparent 100%);
        }
        .back-link {
          display: flex;
          align-items: center;
          gap: 10px;
          font-weight: 700;
          font-size: 0.9rem;
          color: var(--text-secondary);
          transition: 0.3s;
        }
        .back-link:hover { color: var(--accent-primary); transform: translateX(-5px); }

        .project-hero {
          padding-top: 150px;
          width: 90%;
          max-width: 1200px;
          margin: 0 auto;
          text-align: center;
        }
        .p-cat {
          font-size: 0.8rem;
          color: var(--accent-primary);
          text-transform: uppercase;
          letter-spacing: 0.3em;
          margin-bottom: 20px;
          display: block;
        }
        .p-title {
          font-size: clamp(3rem, 8vw, 6rem);
          font-weight: 900;
          line-height: 0.9;
          margin-bottom: 30px;
          letter-spacing: -0.04em;
        }
        .p-desc {
          font-size: 1.25rem;
          color: var(--text-secondary);
          max-width: 800px;
          margin: 0 auto 80px;
        }

        .p-main-image-container {
          position: relative;
          width: 100%;
          aspect-ratio: 16/9;
          border-radius: 20px;
          overflow: hidden;
          border: 1px solid var(--glass-border);
          box-shadow: 0 40px 100px rgba(0, 0, 0, 0.5);
        }
        .p-main-image { width: 100%; height: 100%; object-fit: cover; }
        .vignette {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at center, transparent 0%, rgba(8, 8, 8, 0.4) 100%);
        }

        .project-details {
          width: 90%;
          max-width: 1200px;
          margin: 100px auto;
        }
        .details-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
          margin-bottom: 100px;
        }
        .detail-card {
          padding: 60px 40px;
          background: #111;
          border: 1px solid var(--glass-border);
          border-radius: 20px;
        }
        .detail-card.highlight { border-color: rgba(204, 255, 0, 0.2); background: rgba(204, 255, 0, 0.02); }
        .detail-icon { color: var(--accent-primary); margin-bottom: 30px; }
        .detail-card h3 { font-size: 1.75rem; margin-bottom: 20px; font-weight: 800; }
        .detail-card p { color: var(--text-secondary); line-height: 1.7; font-size: 1.05rem; }

        .results-section { text-align: center; }
        .results-section h3 { font-size: 2.5rem; font-weight: 900; margin-bottom: 50px; }
        .results-list { list-style: none; padding: 0; max-width: 600px; margin: 0 auto; }
        .results-list li {
          padding: 20px;
          border-bottom: 1px solid var(--glass-border);
          color: var(--text-primary);
          font-weight: 600;
          font-size: 1.1rem;
        }

        .project-footer {
          width: 90%;
          max-width: 1200px;
          margin: 100px auto 0;
          padding-top: 100px;
          border-top: 1px solid var(--glass-border);
        }
        .footer-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 40px;
        }
        .tags-row { display: flex; gap: 12px; flex-wrap: wrap; }
        .tag {
          padding: 8px 16px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--glass-border);
          border-radius: 4px;
          font-size: 0.8rem;
          color: var(--text-secondary);
        }
        .action-row { display: flex; gap: 20px; }
        .btn-main {
          background: var(--accent-primary);
          color: #000;
          padding: 18px 36px;
          border-radius: 4px;
          font-weight: 800;
          display: flex;
          align-items: center;
          gap: 10px;
          transition: 0.3s;
        }
        .btn-alt {
          border: 1px solid var(--glass-border);
          color: #fff;
          padding: 18px 36px;
          border-radius: 4px;
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 10px;
          transition: 0.3s;
        }
        .btn-main:hover { transform: translateY(-5px); box-shadow: 0 15px 30px rgba(204, 255, 0, 0.2); }

        @media (max-width:768px) {
          .details-grid { grid-template-columns: 1fr; }
          .footer-content { flex-direction: column; text-align: center; }
          .action-row { flex-direction: column; width: 100%; }
          .btn-main, .btn-alt { width: 100%; justify-content: center; }
        }
      `}</style>
    </main>
  );
}
