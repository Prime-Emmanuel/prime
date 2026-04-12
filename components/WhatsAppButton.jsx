"use client";
import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  const whatsappNumber = "237656335789";
  const message = encodeURIComponent("Hello! I'm interested in starting a website project with you.");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;

  return (
    <div className="whatsapp-container">
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="whatsapp-float"
      >
        <div className="whatsapp-label">Chat with Prime</div>
        <div className="whatsapp-inner">
          <MessageCircle size={32} />
          <div className="status-dot" />
        </div>
        <div className="glow-effect" />
      </motion.a>

      <style jsx>{`
        .whatsapp-container {
          position: fixed;
          bottom: 40px;
          right: 40px;
          z-index: 9999;
        }

        .whatsapp-float {
          position: relative;
          display: flex;
          align-items: center;
          gap: 15px;
          text-decoration: none;
        }

        .whatsapp-label {
          background: rgba(0, 0, 0, 0.8);
          backdrop-filter: blur(10px);
          color: white;
          padding: 10px 20px;
          border-radius: 100px;
          font-size: 0.85rem;
          font-weight: 700;
          border: 1px solid rgba(255, 255, 255, 0.1);
          opacity: 0;
          transform: translateX(20px);
          transition: 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          white-space: nowrap;
          pointer-events: none;
        }

        .whatsapp-float:hover .whatsapp-label {
          opacity: 1;
          transform: translateX(0);
        }

        .whatsapp-inner {
          width: 70px;
          height: 70px;
          background: linear-gradient(145deg, #25D366, #128C7E);
          color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          z-index: 2;
          box-shadow: 0 15px 35px rgba(37, 211, 102, 0.3);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .status-dot {
          position: absolute;
          top: 15px;
          right: 15px;
          width: 12px;
          height: 12px;
          background: #CCFF00;
          border-radius: 50%;
          border: 2px solid #128C7E;
          animation: status-pulse 2s infinite;
        }

        @keyframes status-pulse {
          0%, 100% { transform: scale(1); box-shadow: 0 0 0 rgba(204, 255, 0, 0); }
          50% { transform: scale(1.1); box-shadow: 0 0 10px rgba(204, 255, 0, 0.5); }
        }

        .glow-effect {
          position: absolute;
          inset: -10px;
          background: radial-gradient(circle, rgba(37, 211, 102, 0.4), transparent 70%);
          border-radius: 50%;
          z-index: 1;
          animation: glow-pulse 3s infinite;
        }

        @keyframes glow-pulse {
          0%, 100% { transform: scale(1); opacity: 0.4; }
          50% { transform: scale(1.2); opacity: 0.6; }
        }

        @media (max-width: 768px) {
          .whatsapp-container {
            bottom: 25px;
            right: 25px;
          }
          .whatsapp-inner { width: 60px; height: 60px; }
          .whatsapp-label { display: none; }
        }
      `}</style>
    </div>
  );
}
