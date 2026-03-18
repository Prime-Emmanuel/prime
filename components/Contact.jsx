"use client";
import { motion } from "framer-motion";
import { Github, Twitter, Linkedin, Mail, Phone, MessageCircle, ArrowUpRight } from "lucide-react";

const CONTACT_INFO = {
  email: "malongueprime@gmail.com",
  phone: "+237 653 189 052",
  whatsapp: "+237 656 335 789",
  whatsappLink: "https://wa.me/237656335789"
};

export default function Contact() {
  return (
    <section id="contact" className="contact-section section-container">
      <div className="contact-wrapper">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="contact-header"
        >
          <h2 className="big-title">
            READY TO START <br />
            <span className="accent">YOUR NEXT PROJECT?</span>
          </h2>
          <p className="contact-sub">
            Let's collaborate to build something exceptional. Reach out through any of the channels below.
          </p>
        </motion.div>

        <div className="contact-grid">
          <ContactCard 
            icon={<Mail className="icon-lime" size={24} />}
            label="Email Me"
            value={CONTACT_INFO.email}
            link={`mailto:${CONTACT_INFO.email}`}
            delay={0.1}
          />
          <ContactCard 
            icon={<MessageCircle className="icon-lime" size={24} />}
            label="WhatsApp"
            value="Chat on WhatsApp"
            link={CONTACT_INFO.whatsappLink}
            delay={0.2}
          />
          <ContactCard 
            icon={<Phone className="icon-lime" size={24} />}
            label="Direct Call"
            value={CONTACT_INFO.phone}
            link={`tel:${CONTACT_INFO.phone.replace(/\s/g, '')}`}
            delay={0.3}
          />
        </div>

        <div className="contact-footer-new">
          <div className="social-row">
            <a href="#" className="social-pill"><Github size={20} /> Github</a>
            <a href="#" className="social-pill"><Linkedin size={20} /> LinkedIn</a>
            <a href="#" className="social-pill"><Twitter size={20} /> Twitter</a>
          </div>
          <div className="legal-row">
            <p>© 2026 PRIME EMMANUEL. CRAFTED WITH PRECISION.</p>
          </div>
        </div>
      </div>

      <style jsx>{`
        .contact-section {
          padding-top: 150px;
          padding-bottom: 80px;
        }
        .contact-wrapper {
          max-width: 1200px;
          margin: 0 auto;
        }
        .contact-header {
          margin-bottom: 80px;
          text-align: center;
        }
        .big-title {
          font-size: clamp(2.5rem, 8vw, 5rem);
          line-height: 1;
          font-weight: 900;
          letter-spacing: -0.04em;
          margin-bottom: 24px;
        }
        .accent { color: var(--accent-primary); }
        .contact-sub {
          color: var(--text-secondary);
          font-size: 1.2rem;
          max-width: 600px;
          margin: 0 auto;
        }

        .contact-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 24px;
          margin-bottom: 100px;
        }

        .contact-footer-new {
          border-top: 1px solid var(--glass-border);
          padding-top: 60px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 40px;
        }
        .social-row {
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
          justify-content: center;
        }
        .social-pill {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 24px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--glass-border);
          border-radius: 100px;
          font-size: 0.9rem;
          font-weight: 500;
          color: var(--text-secondary);
          transition: all 0.3s ease;
        }
        .social-pill:hover {
          background: rgba(255, 255, 255, 0.08);
          border-color: var(--accent-primary);
          color: white;
          transform: translateY(-3px);
        }
        .legal-row p {
          font-size: 0.75rem;
          color: var(--text-secondary);
          letter-spacing: 0.2em;
          text-transform: uppercase;
        }

        @media (max-width: 768px) {
          .contact-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}

function ContactCard({ icon, label, value, link, delay }) {
  return (
    <motion.a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      className="contact-card"
    >
      <div className="card-top">
        <div className="icon-box">{icon}</div>
        <ArrowUpRight size={20} className="arrow" />
      </div>
      <div className="card-bottom">
        <span className="label">{label}</span>
        <h3 className="value">{value}</h3>
      </div>

      <style jsx>{`
        .contact-card {
          display: block;
          padding: 40px;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--glass-border);
          border-radius: 12px;
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          position: relative;
          overflow: hidden;
        }
        .contact-card:hover {
          background: rgba(255, 255, 255, 0.05);
          border-color: rgba(204, 255, 0, 0.3);
          transform: translateY(-8px);
        }
        .card-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 40px;
        }
        .icon-box {
          width: 50px;
          height: 50px;
          background: rgba(204, 255, 0, 0.05);
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--accent-primary);
        }
        .arrow {
          color: var(--text-secondary);
          transition: transform 0.3s ease, color 0.3s ease;
        }
        .contact-card:hover .arrow {
          transform: translate(3px, -3px);
          color: var(--accent-primary);
        }
        .label {
          display: block;
          font-size: 0.8rem;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.1em;
          margin-bottom: 8px;
        }
        .value {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--text-primary);
        }
      `}</style>
    </motion.a>
  );
}
