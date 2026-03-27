import { useEffect, useRef, useState } from 'react';
import useScrollReveal from '../hooks/useScrollReveal';
import './Certifications.css';

const certs = [
  { name: 'Build Generative AI Apps and Solutions with No-Code Tools', issuer: 'Infosys', date: 'Aug 2025', image: '/certs/infosys-ai.png' },
  { name: 'Computational Theory: Finite Automata', issuer: 'Infosys', date: 'Aug 2025', image: '/certs/infosys-theory.png' },
  { name: 'C/C++ with Data Structures & Algorithms', issuer: 'InternsElite', date: 'Dec 2025', image: '/certs/internselite.png' },
  { name: 'Introduction to Hardware and OS', issuer: 'Coursera (IBM)', date: 'Sep 2024', image: '/certs/coursera-ibm.png' },
  { name: 'The Bits and Bytes of Computer Networking', issuer: 'Coursera (Google)', date: 'Oct 2024', image: '/certs/coursera-google.png' },
];

const achievements = [
  { stat: '50+', text: 'Coding problems solved across GeeksForGeeks, sharpening problem-solving and algorithmic thinking skills.', date: 'Nov 2025' },
  { stat: 'Top 10', text: 'Ranked in top 10 out of 100+ teams in Innovate - a 24-hour hackathon organized by Pentaomnia.', date: 'Mar 2024' },
];

function AnimatedStat({ stat }) {
  const elRef = useRef(null);

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const num = parseInt(stat.match(/\d+/)?.[0]);
        if (!num) return;
        const suffix = stat.replace(/\d+/, '');
        let cur = 0;
        const step = Math.ceil(num / 35);
        const interval = setInterval(() => {
          cur = Math.min(cur + step, num);
          el.textContent = cur + suffix;
          if (cur >= num) clearInterval(interval);
        }, 30);
        observer.unobserve(el);
      });
    }, { threshold: 0.5 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [stat]);

  return <div className="achievement-stat" ref={elRef}>{stat}</div>;
}

export default function Certifications() {
  const ref = useScrollReveal();
  const [selectedImg, setSelectedImg] = useState(null);

  return (
    <section className="certs-section" id="certifications" ref={ref}>
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-number reveal">05</div>
            <h2 className="section-title reveal stagger-1">Certifications & <em>achievements</em></h2>
          </div>
        </div>
        <div className="certs-achievements-grid">
          <div>
            <ul className="cert-list">
              {certs.map((c, i) => (
                <div onClick={(e) => { e.preventDefault(); setSelectedImg(c.image); }} className={`cert-item reveal stagger-${i + 2}`} style={{ cursor: 'pointer' }} key={c.name}>
                  <div className="cert-info-container">
                    <img src={c.image} alt={c.name} className="cert-thumbnail" />
                    <div className="cert-text">
                      <div className="cert-name">{c.name}</div>
                      <div className="cert-issuer">{c.issuer}</div>
                    </div>
                  </div>
                  <span className="cert-date">{c.date}</span>
                </div>
              ))}
            </ul>
          </div>
          <div>
            {achievements.map((a, i) => (
              <div className={`achievement-card reveal stagger-${i + 3}`} key={a.stat}>
                <AnimatedStat stat={a.stat} />
                <div className="achievement-text">{a.text}</div>
                <div className="achievement-date">{a.date}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {selectedImg && (
        <div className="cert-modal" onClick={() => setSelectedImg(null)}>
          <div className="cert-modal-content" onClick={e => e.stopPropagation()}>
            <button className="cert-modal-close" onClick={() => setSelectedImg(null)}>&times;</button>
            <img src={selectedImg} alt="Certificate Full Size" className="cert-modal-img" />
          </div>
        </div>
      )}
    </section>
  );
}
