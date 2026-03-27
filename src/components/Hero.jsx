import { useRef, useState, useEffect } from 'react';
import useScrollReveal from '../hooks/useScrollReveal';
import useMagneticHover from '../hooks/useMagneticHover';
import './Hero.css';

const textArray = ["Cloud Student", "Java Developer", "Problem Solver", "CSE Student"];

export default function Hero() {
  const sectionRef = useRef(null);
  const revealRef = useScrollReveal();
  const magnetic = useMagneticHover();
  const [textIndex, setTextIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const typeSpeed = isDeleting ? 40 : 100;

    const handleTyping = () => {
      const fullText = textArray[textIndex];

      if (!isDeleting && currentText.length < fullText.length) {
        setCurrentText(fullText.substring(0, currentText.length + 1));
      } else if (isDeleting && currentText.length > 0) {
        setCurrentText(fullText.substring(0, currentText.length - 1));
      } else if (!isDeleting && currentText.length === fullText.length) {
        setTimeout(() => setIsDeleting(true), 1200);
        return;
      } else if (isDeleting && currentText.length === 0) {
        setIsDeleting(false);
        setTextIndex((prev) => (prev + 1) % textArray.length);
        return;
      }
    };

    const typingTimer = setTimeout(handleTyping, typeSpeed);
    return () => clearTimeout(typingTimer);
  }, [currentText, isDeleting, textIndex]);

  const scrollTo = (e, id) => {
    e.preventDefault();
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="hero" id="heroSection" ref={sectionRef}>
      <div className="hero-sticky" ref={revealRef}>
        <video className="hero-video" autoPlay muted loop playsInline preload="auto">
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
        <div className="hero-overlay" />
        <div className="hero-content" style={{ marginTop: '2rem' }}>
          <div className="hero-profile reveal stagger-1">
            <div className="hero-profile-glow"></div>
            <img src="/profile.jpg" alt="Mridulika Sharma" className="hero-profile-image" onError={(e) => {e.target.style.display = 'none'}} />
          </div>
          
          <h1 className="hero-title reveal stagger-2" style={{ marginTop: '1.5rem', marginBottom: '0.5rem' }}>
            Mridulika Sharma
          </h1>
          
          <div className="hero-subtitle reveal stagger-3" style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', fontFamily: 'var(--font-mono)' }}>
            {currentText}<span className="cursor-blink">|</span>
          </div>

          <p className="hero-description reveal stagger-4">
            Passionate Cloud Computing student with strong foundations in Java, Cloud Technologies, and core CS concepts. I enjoy building scalable applications and solving real-world problems through cloud-driven technology.
          </p>

          <div className="hero-actions reveal stagger-5">
            <a href="#projects" className="btn-primary" onClick={(e) => scrollTo(e, '#projects')} {...magnetic}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
              View Projects
            </a>
            <a href="/Mridulika_Sharma_Resume.pdf" target="_blank" rel="noopener noreferrer" className="btn-outline" {...magnetic}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>
              Download Resume
            </a>
            <a href="#contact" onClick={(e) => scrollTo(e, '#contact')} className="btn-outline" {...magnetic}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
              Contact Me
            </a>
          </div>
        </div>
        <div className="hero-scroll-hint">
          Scroll to explore
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14" /><path d="m19 12-7 7-7-7" /></svg>
        </div>
      </div>
    </section>
  );
}
