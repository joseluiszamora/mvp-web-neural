import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { CreditCard, Pause, Play, Plus, SlidersHorizontal, Smartphone, X } from 'lucide-react';
import { motion, MotionConfig, useReducedMotion } from 'motion/react';
import './styles.css';

const EASE = [0.16, 1, 0.3, 1];
const contactEmail = import.meta.env.VITE_CONTACT_EMAIL?.trim();
const navigation = [
  { id: 'top', label: 'Home' },
  { id: 'features', label: 'Features' },
  { id: 'how-it-works', label: 'How It Works' },
  { id: 'about', label: 'About' },
  { id: 'faq', label: 'FAQ' },
];

if (contactEmail) {
  navigation.push({ id: 'contact', label: 'Contact' });
}

function BrandMark() {
  return (
    <svg
      className="brand-mark"
      width="26"
      height="26"
      viewBox="0 0 26 26"
      fill="none"
      aria-hidden="true"
    >
      <rect x="5.1" y="1.3" width="8.1" height="23.4" rx="4.05" transform="rotate(-35 5.1 1.3)" fill="currentColor" />
      <rect x="13.7" y="7.1" width="8.1" height="17.8" rx="4.05" transform="rotate(-35 13.7 7.1)" fill="currentColor" />
    </svg>
  );
}

function GridMark() {
  return (
    <svg className="grid-mark" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <circle cx="4" cy="4" r="1.55" />
      <circle cx="12" cy="4" r="1.55" />
      <circle cx="4" cy="12" r="1.55" />
      <circle cx="12" cy="12" r="1.55" />
    </svg>
  );
}

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    function closeOnOutsideClick(event) {
      if (!menuRef.current.contains(event.target)) setIsOpen(false);
    }

    document.addEventListener('pointerdown', closeOnOutsideClick);
    return () => document.removeEventListener('pointerdown', closeOnOutsideClick);
  }, [isOpen]);

  return (
    <motion.nav
      className="navbar"
      aria-label="Main navigation"
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: EASE }}
    >
      <div className="nav-left">
        <a className="brand" href="#top" aria-label="NeuralKinetics home">
          <BrandMark />
          <span className="brand-name">NeuralKinetics</span>
        </a>

        <div
          className="menu"
          ref={menuRef}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setIsOpen(false);
          }}
          onKeyDown={(event) => {
            if (event.key === 'Escape' && isOpen) {
              setIsOpen(false);
              buttonRef.current.focus();
            }
          }}
        >
          <button
            className="menu-button"
            type="button"
            ref={buttonRef}
            aria-controls="site-menu"
            aria-expanded={isOpen}
            onClick={() => setIsOpen((open) => !open)}
          >
            <span className="menu-icon" aria-hidden="true">
              {isOpen ? <X size={14} /> : <Plus size={14} />}
            </span>
            <span>Menu</span>
          </button>
          <ul className="menu-panel" id="site-menu" hidden={!isOpen}>
            {navigation.map(({ id, label }) => (
              <li key={id}>
                <a href={'#' + id} onClick={() => setIsOpen(false)}>{label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="nav-tags" aria-label="Areas of focus">
          <span>Advanced Bionics</span>
          <span>Cognitive AI</span>
        </div>
      </div>

      <div className="nav-right">
        <div className="adaptive-pill">
          <span className="adaptive-icon"><GridMark /></span>
          <span className="adaptive-label">Adaptive Systems</span>
        </div>
      </div>
    </motion.nav>
  );
}

function BackgroundVideo() {
  const reduceMotion = useReducedMotion();
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [available, setAvailable] = useState(true);

  return (
    <>
      <motion.div
        className="video-stage"
        initial={reduceMotion ? false : { opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.8, ease: EASE }}
        aria-hidden="true"
      >
        <div className="video-frame">
          {!reduceMotion && available && (
            <video
              className="background-video"
              ref={videoRef}
              src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260508_215831_c6a8989c-d716-4d8d-8745-e972a2eec711.mp4"
              autoPlay
              muted
              playsInline
              loop
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onError={() => setAvailable(false)}
            />
          )}
        </div>
      </motion.div>
      {!reduceMotion && available && (
        <button
          className="video-toggle"
          type="button"
          aria-label={playing ? 'Pause background video' : 'Play background video'}
          onClick={() => {
            const video = videoRef.current;
            if (video.paused) {
              video.play().catch(() => setPlaying(false));
            } else {
              video.pause();
            }
          }}
        >
          {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
        </button>
      )}
    </>
  );
}

const footerTags = ['Neuromorphic', 'AGI', 'Cybernetics'];

function HeroContent() {
  return (
    <motion.div
      className="hero-footer"
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.5, duration: 1, ease: EASE }}
    >
      <div className="footer-layout">
        <div className="footer-copy">
          <motion.div
            className="eyebrow"
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8, ease: EASE }}
          >
            <span className="eyebrow-dot" />
            <span>Digital card concept</span>
          </motion.div>

          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8, ease: EASE }}
          >
            One Card, Zero<br />
            Limits.
          </motion.h1>

          <motion.div
            className="hero-actions"
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1, duration: 0.8, ease: EASE }}
          >
            <a className="action-primary" href="#features">See Features</a>
            <a className="action-secondary" href="#how-it-works">How It Works</a>
          </motion.div>
        </div>

        <div className="footer-tags" aria-label="Technology areas">
          {footerTags.map((tag) => <span className="footer-tag" key={tag}>{tag}</span>)}
        </div>
      </div>
    </motion.div>
  );
}

const features = [
  {
    icon: CreditCard,
    title: 'One digital card',
    description: 'Keep your card details and recent activity together so you can find both in one place.',
  },
  {
    icon: Smartphone,
    title: 'Activity at a glance',
    description: 'Review purchases by merchant, amount and date to see where your money went.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Controls within reach',
    description: 'Find card settings alongside your activity, including the option to pause your card.',
  },
];

const steps = [
  { title: 'Set up your card', description: 'Open the app and follow the setup prompts to get started.' },
  { title: 'Make a purchase', description: 'Use your card details at an online checkout.' },
  { title: 'Review your activity', description: 'Check the purchase in your activity feed and manage your card from the same screen.' },
];

const questions = [
  {
    question: 'Can I get a NeuralKinetics card today?',
    answer: 'The card is currently a concept, and applications are unavailable.',
  },
  {
    question: 'Is there a physical card?',
    answer: 'The concept shown here is designed around a digital card.',
  },
  {
    question: 'Where could I use the card?',
    answer: 'The concept focuses on online purchases. Supported merchants, countries and currencies would depend on the final card program.',
  },
];

function App() {
  useEffect(() => {
    const sectionId = window.location.hash.slice(1);
    if (sectionId) document.getElementById(sectionId)?.scrollIntoView({ behavior: 'instant' });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#top">Skip to content</a>
      <Navbar />
      <main id="top" tabIndex={-1}>
        <section className="hero" aria-label="NeuralKinetics digital card">
          <BackgroundVideo />
          <HeroContent />
        </section>

        <section className="section-shell content-section" id="features" tabIndex={-1}>
          <header className="section-heading">
            <h2>Features</h2>
            <p>A digital card that puts your purchases and card controls in one place.</p>
          </header>
          <ul className="feature-grid">
            {features.map(({ icon: Icon, title, description }) => (
              <li className="feature-card" key={title}>
                <span className="feature-icon"><Icon size={24} aria-hidden="true" /></span>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="content-section workflow" id="how-it-works" tabIndex={-1}>
          <div className="section-shell section-split">
            <header className="section-heading">
              <h2>How it works</h2>
              <p>From card setup to checking your first purchase.</p>
            </header>
            <ol className="step-list">
              {steps.map(({ title, description }) => (
                <li key={title}><h3>{title}</h3><p>{description}</p></li>
              ))}
            </ol>
          </div>
        </section>

        <section className="content-section about" id="about" tabIndex={-1}>
          <div className="section-shell section-split">
            <h2>About NeuralKinetics</h2>
            <p className="about-copy">NeuralKinetics explores adaptive technology for everyday life. This concept applies that idea to payments, bringing the information you need to review purchases and manage your card into one simple interface.</p>
          </div>
        </section>

        <section className="section-shell section-split content-section" id="faq" tabIndex={-1}>
          <h2>Frequently asked questions</h2>
          <div className="faq-list">
            {questions.map(({ question, answer }) => (
              <details key={question}>
                <summary>{question}<Plus size={20} aria-hidden="true" /></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>

        {contactEmail && (
          <section className="content-section about" id="contact" tabIndex={-1}>
            <div className="section-shell section-split">
              <h2>Contact</h2>
              <div>
                <p>Have a question about the digital card concept?</p>
                <a className="action-primary contact-link" href={'mailto:' + contactEmail}>Email NeuralKinetics</a>
              </div>
            </div>
          </section>
        )}
      </main>

      <footer className="site-footer">
        <div className="section-shell site-footer-inner">
          <a className="brand footer-brand" href="#top" aria-label="NeuralKinetics home">
            <BrandMark />
            <span>NeuralKinetics</span>
          </a>
          <nav aria-label="Footer navigation">
            <ul>
              {navigation.map(({ id, label }) => (
                <li key={id}><a href={'#' + id}>{label}</a></li>
              ))}
            </ul>
          </nav>
        </div>
      </footer>
    </MotionConfig>
  );
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
