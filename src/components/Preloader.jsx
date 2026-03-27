import { useState, useEffect } from 'react';
import './Preloader.css';

export default function Preloader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setDone(true), 30000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`preloader ${done ? 'done' : ''}`} onClick={() => setDone(true)}>
      <img src="/mridulika.png" alt="Mridulika Sharma" className="preloader-img" />
      <span className="preloader-text">Mridulika Sharma</span>
      <span className="preloader-sub">Developer Portfolio</span>
    </div>
  );
}
