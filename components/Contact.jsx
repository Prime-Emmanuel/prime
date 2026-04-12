"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Github, Twitter, Linkedin, Mail, Phone, MessageCircle, ArrowUpRight, Send, CheckCircle2, Mic } from "lucide-react";

const CONTACT_INFO = {
  email: "malongueprime@gmail.com",
  phone: "+237 656 335 789",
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
            LET'S START <br />
            <span className="accent">YOUR  PROJECT</span>
          </h2>
        </motion.div>

        <div className="contact-layout">
          <div className="contact-form-container">
            <ContactForm />
          </div>

          <div className="contact-info-side">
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
                <a href="https://github.com/Prime-Emmanuel" className="social-pill"><Github size={20} /> Github</a>
                <a href="https://www.linkedin.com/in/prime-emmanuel" className="social-pill"><Linkedin size={20} /> LinkedIn</a>
                <a href="#" className="social-pill"><Twitter size={20} /> Twitter</a>
              </div>
              <div className="legal-row">
                <p>© 2026 PRIME EMMANUEL. CRAFTED WITH EXCELENCE.</p>
              </div>
            </div>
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

        .contact-layout {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 60px;
          align-items: start;
        }

        .contact-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 20px;
          margin-bottom: 60px;
        }

        .contact-footer-new {
          border-top: 1px solid var(--glass-border);
          padding-top: 40px;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 30px;
        }
        .social-row {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }
        .social-pill {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 20px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--glass-border);
          border-radius: 100px;
          font-size: 0.85rem;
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
          font-size: 0.7rem;
          color: var(--text-secondary);
          letter-spacing: 0.2em;
          text-transform: uppercase;
        }

        @media (max-width: 1024px) {
          .contact-layout {
            grid-template-columns: 1fr;
            gap: 80px;
          }
        }
      `}</style>
    </section>
  );
}

function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  
  // Voice Recording State
  const [isRecording, setIsRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState(null);
  const [audioBlob, setAudioBlob] = useState(null);
  const [mediaRecorder, setMediaRecorder] = useState(null);
  const [isTooQuiet, setIsTooQuiet] = useState(false);
  const [stream, setStream] = useState(null);

  const startRecording = async () => {
    try {
      const audioStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      setStream(audioStream);
      const recorder = new MediaRecorder(audioStream);
      const chunks = [];

      // Volume monitoring
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const analyser = audioContext.createAnalyser();
      const source = audioContext.createMediaStreamSource(audioStream);
      source.connect(analyser);
      analyser.fftSize = 256;
      const dataArray = new Uint8Array(analyser.frequencyBinCount);

      const checkVolume = () => {
        if (!recorder) return;
        analyser.getByteFrequencyData(dataArray);
        const average = dataArray.reduce((a, b) => a + b) / dataArray.length;
        setIsTooQuiet(average < 10); // Threshold for "too quiet"
        if (recorder.state === "recording") {
          requestAnimationFrame(checkVolume);
        }
      };

      recorder.ondataavailable = (e) => chunks.push(e.data);
      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: "audio/ogg; codecs=opus" });
        setAudioBlob(blob);
        setAudioUrl(URL.createObjectURL(blob));
        audioStream.getTracks().forEach(track => track.stop());
        audioContext.close();
      };

      recorder.start();
      setMediaRecorder(recorder);
      setIsRecording(true);
      checkVolume();
    } catch (err) {
      console.error("Error accessing microphone:", err);
      alert("Microphone access denied or not available.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorder && mediaRecorder.state === "recording") {
      mediaRecorder.stop();
      setIsRecording(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  if (submitted) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="success-state"
      >
        <CheckCircle2 size={60} className="icon-lime" />
        <h3>Proposal Sent!</h3>
        <p>I'll review your project details and get back to you shortly.</p>
        <button onClick={() => setSubmitted(false)} className="btn-reset">Send another request</button>
        <style jsx>{`
          .success-state {
            padding: 60px;
            background: rgba(204, 255, 0, 0.02);
            border: 1px solid var(--accent-primary);
            border-radius: 20px;
            text-align: center;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 20px;
          }
          .icon-lime { color: var(--accent-primary); }
          h3 { font-size: 2rem; font-weight: 800; }
          p { color: var(--text-secondary); }
          .btn-reset {
            margin-top: 10px;
            color: var(--accent-primary);
            font-weight: 600;
            text-decoration: underline;
          }
        `}</style>
      </motion.div>
    );
  }

  return (
    <form className="professional-form" onSubmit={handleSubmit}>
      <div className="form-group-row">
        <div className="input-box">
          <label>Full Name</label>
          <input type="text" placeholder="John Doe" required name="name" />
        </div>
        <div className="input-box">
          <label>Email Address</label>
          <input type="email" placeholder="john@example.com" required name="email" />
        </div>
      </div>

      <div className="form-group-row">
        <div className="input-box">
          <label>Select Your Pack</label>
          <select required className="custom-select" name="pack">
            <option value="">Choose a Pack</option>
            <option value="basic">BASIC PACK (Landing Page)</option>
            <option value="pro">PRO PACK (Business Website + CMS)</option>
            <option value="luxe">LUXE PACK (E-commerce / Custom App)</option>
          </select>
        </div>
        <div className="input-box">
          <label>Service Type</label>
          <select required className="custom-select" name="service">
            <option value="">Select a service</option>
            <option value="web-dev">Web Development</option>
            <option value="uiux">UI/UX Design</option>
            <option value="saas">SaaS Solution</option>
            <option value="mobile">Mobile App Development</option>
            <option value="marketing">Digital Marketing / Ads</option>
          </select>
        </div>
      </div>

      <div className="form-group-row">
        <div className="input-box">
          <label>Your Industry</label>
          <input type="text" placeholder="e.g. Real Estate, E-commerce, Tech" required name="industry" />
        </div>
        <div className="input-box">
          <label>Target Audience</label>
          <select required className="custom-select" name="audience">
            <option value="">Who are we reaching?</option>
            <option value="local">Local Customers (Cameroon/Africa)</option>
            <option value="international">Foreign/International Clients</option>
            <option value="b2b">Business to Business (B2B)</option>
            <option value="individual">Direct Consumers (B2C)</option>
          </select>
        </div>
      </div>

      <div className="form-group-row">
        <div className="input-box">
          <label>Primary Goal</label>
          <select required className="custom-select" name="goal">
            <option value="">What is the main goal?</option>
            <option value="leads">Generate More Leads</option>
            <option value="sales">Direct Sales / Conversions</option>
            <option value="brand">Brand Awareness & Authority</option>
            <option value="automate">Automate Business Processes</option>
          </select>
        </div>
        <div className="input-box">
          <label>Project Duration</label>
          <select required className="custom-select" name="duration">
            <option value="">Expected Duration</option>
            <option value="2-4 Days">2-4 Days (Express)</option>
            <option value="1 week">1 Week</option>
            <option value="2 weeks">2 Weeks</option>
            <option value="1 month">1 Month +</option>
          </select>
        </div>
      </div>

      <div className="input-box">
        <label>Latest Deadline</label>
        <input type="date" required className="date-input" name="deadline" />
      </div>

      <div className="input-box relative">
        <label>Project Description & Vision</label>
        <div className="textarea-wrapper">
          <textarea 
            placeholder="Tell me about your vision, goals, and specific requirements..." 
            rows={5} 
            required
          ></textarea>
          
          {/* VOICE RECORDER ICON */}
          <button 
            type="button" 
            className={`mic-btn ${isRecording ? "recording" : ""}`}
            onClick={isRecording ? stopRecording : startRecording}
            title={isRecording ? "Stop Recording" : "Record Voice Note"}
          >
            {isRecording ? <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity }}><MessageCircle size={20} /></motion.div> : <Mic size={20} />}
          </button>
        </div>

        {isTooQuiet && isRecording && (
          <motion.p 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            className="quiet-warning"
          >
            ⚠️ Please speak louder or move to a quieter environment.
          </motion.p>
        )}

        {audioUrl && (
          <div className="audio-preview">
            <span className="attachment-label">Voice Note Attachment:</span>
            <audio src={audioUrl} controls className="mini-player" />
            <button type="button" onClick={() => setAudioUrl(null)} className="delete-audio">Remove</button>
          </div>
        )}
      </div>

      <button type="submit" className="submit-btn" disabled={loading}>
        {loading ? "Processing..." : (
          <>
            SEND PROJECT IDEA <Send size={18} />
          </>
        )}
      </button>

      <style jsx>{`
        .professional-form {
          display: flex;
          flex-direction: column;
          gap: 24px;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--glass-border);
          padding: 40px;
          border-radius: 20px;
          backdrop-filter: blur(10px);
        }
        .form-group-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }
        .input-box {
          display: flex;
          flex-direction: column;
          gap: 10px;
          position: relative;
        }
        label {
          font-size: 0.8rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--text-secondary);
          font-weight: 600;
        }
        input, .custom-select, textarea {
          background: #000;
          border: 1px solid var(--glass-border);
          border-radius: 8px;
          padding: 14px 20px;
          color: white;
          font-size: 1rem;
          transition: all 0.3s ease;
          outline: none;
          appearance: none;
        }
        .custom-select {
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 15px center;
          background-size: 18px;
        }
        input:focus, .custom-select:focus, textarea:focus {
          border-color: var(--accent-primary);
        }
        
        .textarea-wrapper {
          position: relative;
        }
        textarea {
          width: 100%;
          padding-right: 60px;
        }
        
        .mic-btn {
          position: absolute;
          right: 15px;
          bottom: 15px;
          width: 44px;
          height: 44px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--glass-border);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #888;
          transition: 0.3s;
        }
        .mic-btn:hover {
          background: rgba(204, 255, 0, 0.1);
          color: var(--accent-primary);
          border-color: var(--accent-primary);
        }
        .mic-btn.recording {
          background: var(--accent-primary);
          color: #000;
          box-shadow: 0 0 15px var(--accent-primary);
        }

        .quiet-warning {
          font-size: 0.75rem;
          color: #ffcc00;
          margin-top: 5px;
        }

        .audio-preview {
          margin-top: 15px;
          padding: 15px;
          background: rgba(255, 255, 255, 0.03);
          border-radius: 8px;
          display: flex;
          align-items: center;
          gap: 15px;
          flex-wrap: wrap;
        }
        .attachment-label {
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--accent-primary);
        }
        .mini-player {
          height: 35px;
          filter: invert(1);
        }
        .delete-audio {
          font-size: 0.7rem;
          color: #ff4444;
          text-decoration: underline;
        }

        .submit-btn {
          margin-top: 10px;
          background: var(--accent-primary);
          color: #000;
          padding: 18px;
          border-radius: 8px;
          font-weight: 800;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .submit-btn:hover:not(:disabled) {
          transform: translateY(-3px);
          box-shadow: 0 10px 30px rgba(204, 255, 0, 0.2);
        }
        .submit-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        @media (max-width: 640px) {
          .form-group-row { grid-template-columns: 1fr; }
          .professional-form { padding: 25px; }
        }
      `}</style>
    </form>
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
          padding: 30px;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--glass-border);
          border-radius: 12px;
          transition: all 0.4s var(--transition-smooth);
        }
        .contact-card:hover {
          background: rgba(255, 255, 255, 0.05);
          border-color: rgba(204, 255, 0, 0.3);
          transform: translateX(10px);
        }
        .card-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 24px;
        }
        .icon-box {
          width: 44px;
          height: 44px;
          background: rgba(204, 255, 0, 0.05);
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--accent-primary);
        }
        .arrow {
          color: var(--text-secondary);
        }
        .label {
          display: block;
          font-size: 0.75rem;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.1em;
          margin-bottom: 4px;
        }
        .value {
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--text-primary);
        }
      `}</style>
    </motion.a>
  );
}
