"use client";

import { useState } from "react";

export default function Home() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Replace with your form submission logic
    setSubmitted(true);
  };

  return (
    <main style={{ background: "#1e2023", minHeight: "100vh", color: "#f0f0f0", fontFamily: "'Syne', sans-serif" }}>

      {/* ── Google Font Import ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        :root {
          --charcoal: #1e2023;
          --charcoal-light: #26292d;
          --charcoal-mid: #2f3338;
          --neon-blue: #00b4ff;
          --neon-blue-dim: rgba(0, 180, 255, 0.12);
          --neon-blue-border: rgba(0, 180, 255, 0.3);
          --fluorescent-white: #e8f4ff;
          --body-white: #c8cdd4;
          --muted: #7a8390;
          --border: rgba(255,255,255,0.07);
        }

        html { scroll-behavior: smooth; }

        .nav-bar {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 100;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1.25rem 4rem;
          background: rgba(30, 32, 35, 0.85);
          backdrop-filter: blur(12px);
          border-bottom: 0.5px solid var(--border);
        }

        .nav-logo {
          font-size: 1rem;
          font-weight: 700;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: var(--fluorescent-white);
        }

        .nav-logo span {
          color: var(--neon-blue);
        }

        .nav-cta {
          font-size: 0.78rem;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--neon-blue);
          border: 1px solid var(--neon-blue-border);
          padding: 0.5rem 1.4rem;
          background: var(--neon-blue-dim);
          cursor: pointer;
          transition: background 0.2s, border-color 0.2s;
          text-decoration: none;
        }

        .nav-cta:hover {
          background: rgba(0, 180, 255, 0.2);
          border-color: var(--neon-blue);
        }

        /* ── HERO ── */
        .hero {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: flex-start;
          padding: 0 4rem;
          position: relative;
          overflow: hidden;
        }

        .hero-grid-overlay {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(0,180,255,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,180,255,0.04) 1px, transparent 1px);
          background-size: 64px 64px;
          pointer-events: none;
        }

        .hero-glow {
          position: absolute;
          top: -10%;
          right: -5%;
          width: 55vw;
          height: 60vh;
          background: radial-gradient(ellipse at center, rgba(0,180,255,0.07) 0%, transparent 70%);
          pointer-events: none;
        }

        .hero-eyebrow {
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: var(--neon-blue);
          margin-bottom: 1.5rem;
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .hero-eyebrow::before {
          content: '';
          display: block;
          width: 2rem;
          height: 1px;
          background: var(--neon-blue);
        }

        .hero-heading {
          font-size: clamp(2.8rem, 6vw, 5.5rem);
          font-weight: 800;
          line-height: 1.06;
          letter-spacing: -0.02em;
          color: var(--fluorescent-white);
          max-width: 820px;
          margin-bottom: 1.75rem;
        }

        .hero-heading .accent {
          color: var(--neon-blue);
        }

        .hero-sub {
          font-size: 1.05rem;
          font-weight: 400;
          line-height: 1.75;
          color: var(--body-white);
          max-width: 520px;
          margin-bottom: 2.75rem;
          opacity: 0.85;
        }

        .hero-actions {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .btn-primary {
          font-family: 'Syne', sans-serif;
          font-size: 0.8rem;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #000;
          background: var(--neon-blue);
          border: none;
          padding: 0.85rem 2.2rem;
          cursor: pointer;
          transition: opacity 0.2s, transform 0.15s;
          text-decoration: none;
          display: inline-block;
        }

        .btn-primary:hover { opacity: 0.88; transform: translateY(-1px); }

        .btn-secondary {
          font-family: 'Syne', sans-serif;
          font-size: 0.8rem;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--fluorescent-white);
          background: transparent;
          border: 1px solid var(--border);
          padding: 0.85rem 2.2rem;
          cursor: pointer;
          transition: border-color 0.2s, background 0.2s;
          text-decoration: none;
          display: inline-block;
        }

        .btn-secondary:hover {
          border-color: rgba(255,255,255,0.25);
          background: rgba(255,255,255,0.04);
        }

        .hero-scroll-hint {
          position: absolute;
          bottom: 2.5rem;
          left: 4rem;
          font-size: 0.68rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--muted);
          display: flex;
          align-items: center;
          gap: 0.6rem;
        }

        .hero-scroll-hint::after {
          content: '';
          display: block;
          width: 1px;
          height: 2.5rem;
          background: linear-gradient(to bottom, var(--muted), transparent);
        }

        /* ── DIVIDER ── */
        .section-divider {
          height: 1px;
          background: linear-gradient(90deg, transparent, var(--neon-blue-border), transparent);
          margin: 0 4rem;
        }

        /* ── STATS STRIP ── */
        .stats-strip {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 0;
          padding: 3rem 4rem;
          background: var(--charcoal-light);
          border-top: 1px solid var(--border);
          border-bottom: 1px solid var(--border);
        }

        .stat-item {
          padding: 1.5rem 2rem;
          border-right: 1px solid var(--border);
        }

        .stat-item:last-child { border-right: none; }

        .stat-number {
          font-size: 2.4rem;
          font-weight: 800;
          color: var(--neon-blue);
          line-height: 1;
          margin-bottom: 0.4rem;
        }

        .stat-label {
          font-size: 0.75rem;
          font-weight: 500;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--muted);
        }

        /* ── CONTACT ── */
        .contact-section {
          padding: 7rem 4rem;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 6rem;
          align-items: start;
        }

        .contact-left h2 {
          font-size: clamp(1.8rem, 3.5vw, 2.8rem);
          font-weight: 800;
          color: var(--fluorescent-white);
          line-height: 1.15;
          margin-bottom: 1.25rem;
          letter-spacing: -0.02em;
        }

        .contact-left h2 span {
          color: var(--neon-blue);
        }

        .contact-left p {
          font-size: 0.95rem;
          line-height: 1.8;
          color: var(--body-white);
          margin-bottom: 2.5rem;
          opacity: 0.8;
        }

        .contact-detail {
          display: flex;
          align-items: flex-start;
          gap: 1rem;
          margin-bottom: 1.25rem;
        }

        .contact-detail-icon {
          width: 2rem;
          height: 2rem;
          border: 1px solid var(--neon-blue-border);
          background: var(--neon-blue-dim);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          margin-top: 0.1rem;
        }

        .contact-detail-icon svg {
          width: 14px;
          height: 14px;
          stroke: var(--neon-blue);
          fill: none;
          stroke-width: 2;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .contact-detail-label {
          font-size: 0.68rem;
          font-weight: 600;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--muted);
          margin-bottom: 0.2rem;
        }

        .contact-detail-value {
          font-size: 0.9rem;
          color: var(--fluorescent-white);
        }

        /* ── FORM ── */
        .contact-form {
          background: var(--charcoal-light);
          border: 1px solid var(--border);
          padding: 2.5rem;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
          margin-bottom: 1rem;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
          margin-bottom: 1rem;
        }

        .form-group:last-of-type { margin-bottom: 1.5rem; }

        .form-group label {
          font-size: 0.68rem;
          font-weight: 600;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--muted);
        }

        .form-group input,
        .form-group textarea {
          font-family: 'Syne', sans-serif;
          font-size: 0.88rem;
          color: var(--fluorescent-white);
          background: var(--charcoal);
          border: 1px solid var(--border);
          padding: 0.75rem 1rem;
          outline: none;
          transition: border-color 0.2s;
          resize: none;
          width: 100%;
        }

        .form-group input::placeholder,
        .form-group textarea::placeholder {
          color: var(--muted);
        }

        .form-group input:focus,
        .form-group textarea:focus {
          border-color: var(--neon-blue-border);
        }

        .form-group textarea { height: 130px; }

        .success-message {
          text-align: center;
          padding: 2rem 0;
        }

        .success-message .checkmark {
          width: 3rem;
          height: 3rem;
          border: 1px solid var(--neon-blue);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1.25rem;
        }

        .success-message .checkmark svg {
          width: 16px;
          height: 16px;
          stroke: var(--neon-blue);
          fill: none;
          stroke-width: 2.5;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .success-message h3 {
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--fluorescent-white);
          margin-bottom: 0.5rem;
        }

        .success-message p {
          font-size: 0.88rem;
          color: var(--muted);
        }

        /* ── FOOTER ── */
        .footer {
          border-top: 1px solid var(--border);
          padding: 2rem 4rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .footer-logo {
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: var(--muted);
        }

        .footer-logo span { color: var(--neon-blue); }

        .footer-copy {
          font-size: 0.72rem;
          color: var(--muted);
          letter-spacing: 0.04em;
        }

        /* ── RESPONSIVE ── */
        @media (max-width: 900px) {
          .nav-bar { padding: 1.25rem 2rem; }
          .hero { padding: 6rem 2rem 5rem; }
          .hero-scroll-hint { left: 2rem; }
          .section-divider { margin: 0 2rem; }
          .stats-strip { padding: 2rem; }
          .stat-item { border-right: none; border-bottom: 1px solid var(--border); }
          .stat-item:last-child { border-bottom: none; }
          .contact-section { grid-template-columns: 1fr; gap: 3rem; padding: 5rem 2rem; }
          .form-row { grid-template-columns: 1fr; }
          .footer { padding: 2rem; }
        }
      `}</style>

      {/* ── NAV ── */}
      <nav className="nav-bar">
        <div className="nav-logo">
          <span>Emmaus</span> Consulting Services
        </div>
        <a href="#contact" className="nav-cta">Get in Touch</a>
      </nav>

      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-grid-overlay" />
        <div className="hero-glow" />

        <p className="hero-eyebrow">Emmaus Consulting Services</p>

        <h1 className="hero-heading">
          Clarity. Strategy.<br />
          <span className="accent">Decisive Results.</span>
        </h1>

        <p className="hero-sub">
          We partner with organisations to navigate complexity, unlock growth, and build the operational foundations that sustain long-term success.
        </p>

        <div className="hero-actions">
          <a href="#contact" className="btn-primary">Work With Us</a>
          <a href="#contact" className="btn-secondary">Learn More</a>
        </div>

        <div className="hero-scroll-hint">Scroll</div>
      </section>

      {/* ── STATS ── */}
      <div className="stats-strip">
        {[
          { number: "15+", label: "Years of Experience" },
          { number: "200+", label: "Engagements Delivered" },
          { number: "98%", label: "Client Retention Rate" },
          { number: "40+", label: "Industries Served" },
        ].map((s) => (
          <div className="stat-item" key={s.label}>
            <div className="stat-number">{s.number}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* ── CONTACT ── */}
      <section id="contact" className="contact-section">
        <div className="contact-left">
          <h2>
            Let's Start a<br />
            <span>Conversation</span>
          </h2>
          <p>
            Whether you're facing a strategic challenge, planning a transformation, or simply exploring what's possible — we'd like to hear from you. Our team responds within one business day.
          </p>

          {[
            {
              label: "Email",
              value: "hello@emmaus.com.au",
              icon: (
                <svg viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="2,4 12,13 22,4"/></svg>
              ),
            },
            {
              label: "Phone",
              value: "+61 (0)7 0000 0000",
              icon: (
                <svg viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8 19.79 19.79 0 01.09 1.2a2 2 0 012-2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11l-1.27 1.27a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/></svg>
              ),
            },
            {
              label: "Location",
              value: "Brisbane, Queensland, AU",
              icon: (
                <svg viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 1118 0z"/><circle cx="12" cy="10" r="3"/></svg>
              ),
            },
          ].map((d) => (
            <div className="contact-detail" key={d.label}>
              <div className="contact-detail-icon">{d.icon}</div>
              <div>
                <div className="contact-detail-label">{d.label}</div>
                <div className="contact-detail-value">{d.value}</div>
              </div>
            </div>
          ))}
        </div>

        <div>
          <div className="contact-form">
            {submitted ? (
              <div className="success-message">
                <div className="checkmark">
                  <svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
                <h3>Message Received</h3>
                <p>Thank you — we'll be in touch within one business day.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Full Name</label>
                    <input
                      id="name"
                      type="text"
                      placeholder="Jane Smith"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="company">Company</label>
                    <input
                      id="company"
                      type="text"
                      placeholder="Acme Corp"
                      value={formState.company}
                      onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    id="email"
                    type="email"
                    placeholder="jane@acme.com"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">How Can We Help?</label>
                  <textarea
                    id="message"
                    placeholder="Tell us about your challenge or goal…"
                    required
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  />
                </div>

                <button type="submit" className="btn-primary" style={{ width: "100%", textAlign: "center" }}>
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="footer">
        <div className="footer-logo">
          <span>Emmaus</span> Consulting Services
        </div>
        <div className="footer-copy">
          © {new Date().getFullYear()} Emmaus Consulting Services. All rights reserved.
        </div>
      </footer>
    </main>
  );
}