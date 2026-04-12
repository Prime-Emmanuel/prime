"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    slug: "genezi-pmc-sarl",
    title: "Geneziz Pmc SARL",
    category: "Website design / Branding",
    image: "/projects/geneziz.png",
    tags: ["Html", "Css", "Js"]
  },
  {
    slug: "nexgen-agency",
    title: "NexGen Agency",
    category: "Creative Branding",
    image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1374&auto=format&fit=crop",
    tags: ["React", "Motion", "UX"]
  },
  {
    slug: "vortex-hub",
    title: "Vortex Hub",
    category: "Complex Web App",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1470&auto=format&fit=crop",
    tags: ["Node", "Socket.io", "UI"]
  },
  {
    slug: "aura-mobile",
    title: "Aura Mobile",
    category: "iOS Development",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1470&auto=format&fit=crop",
    tags: ["Swift", "CoreData", "XR"]
  }
];

export default function Projects() {
  return (
    <section id="projects" className="projects-section section-container">
      <div className="section-head">
        <motion.span 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="surtitle"
        >
          - RECENT PRODUCTIONS -
        </motion.span>
        <h2 className="section-title">
          MY FEATURED <span className="accent">PROJECTS</span>
        </h2>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} />
        ))}
      </div>

      <style jsx>{`
        .projects-section {
          padding-top: 100px;
          padding-bottom: 150px;
        }
        .section-head {
          margin-bottom: 100px;
          text-align: center;
        }
        .surtitle {
          display: block;
          font-size: 0.9rem;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.3em;
          margin-bottom: 16px;
        }
        .section-title {
          font-size: clamp(2.5rem, 6vw, 4.5rem);
          font-weight: 900;
          letter-spacing: -0.04em;
        }
        .accent { color: var(--accent-primary); }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 60px;
        }

        @media (max-width: 1024px) {
          .projects-grid {
            gap: 40px;
          }
        }
        @media (max-width: 768px) {
          .projects-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}

function ProjectCard({ project, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.15 }}
      className="project-card-wrapper"
    >
      <Link href={`/projects/${project.slug}`} className="project-card">
        <div className="img-holder">
          <img src={project.image} alt={project.title} className="p-img" />
          <div className="p-overlay">
            <div className="p-tags">
              {project.tags.map(tag => (
                <span key={tag} className="tag">{tag}</span>
              ))}
            </div>
            <div className="p-view">
              <span>View Case Study</span>
              <ArrowUpRight size={20} />
            </div>
          </div>
        </div>
        
        <div className="p-details">
          <span className="p-cat">{project.category}</span>
          <div className="p-title-row">
            <h3 className="p-title">{project.title}</h3>
            <div className="p-line"></div>
          </div>
        </div>
      </Link>

      <style jsx>{`
        .project-card-wrapper {
          position: relative;
        }
        .project-card {
          display: block;
          text-decoration: none;
          cursor: pointer;
        }
        .img-holder {
          position: relative;
          width: 100%;
          aspect-ratio: 16/11;
          background: #111;
          border-radius: 12px;
          overflow: hidden;
          border: 1px solid var(--glass-border);
        }
        .p-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .project-card:hover .p-img {
          transform: scale(1.1) rotate(1deg);
        }
        
        .p-overlay {
          position: absolute;
          inset: 0;
          background: rgba(8, 8, 8, 0.6);
          backdrop-filter: blur(4px);
          opacity: 0;
          transition: opacity 0.4s ease;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 30px;
        }
        .project-card:hover .p-overlay {
          opacity: 1;
        }
        
        .p-tags {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }
        .tag {
          font-size: 0.7rem;
          padding: 6px 12px;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 4px;
          color: #fff;
          backdrop-filter: blur(10px);
        }
        
        .p-view {
          display: flex;
          align-items: center;
          gap: 10px;
          color: var(--accent-primary);
          font-weight: 700;
          font-size: 0.9rem;
          transform: translateY(20px);
          transition: transform 0.4s var(--transition-smooth);
        }
        .project-card:hover .p-view {
          transform: translateY(0);
        }

        .p-details {
          margin-top: 30px;
        }
        .p-cat {
          font-size: 0.75rem;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.15em;
          margin-bottom: 12px;
          display: block;
        }
        .p-title-row {
          display: flex;
          align-items: center;
          gap: 20px;
        }
        .p-title {
          font-size: 2rem;
          font-weight: 800;
          color: #fff;
          white-space: nowrap;
        }
        .p-line {
          height: 1px;
          flex: 1;
          background: var(--glass-border);
          transition: background 0.4s ease;
        }
        .project-card:hover .p-line {
          background: var(--accent-primary);
        }

        @media (max-width: 480px) {
          .p-title { font-size: 1.5rem; }
          .img-holder { aspect-ratio: 16/12; }
        }
      `}</style>
    </motion.div>
  );
}
