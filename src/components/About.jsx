import React from 'react';
import './About.css';

export default function About() {
  return (
    <section id="about" className="about-section container">
      <div className="section-header">
        <h2 className="section-title">About Me</h2>
        <p className="section-subtitle">Get to know me better</p>
      </div>

      <div className="about-bento-grid">
        {/* Main Bio Card */}
        <div className="bento-item bento-bio">
          <div className="bento-bio-content">
            <h3 className="bento-bio-title">Hello, I'm Mridulika</h3>
            <p className="bento-bio-text">
              I am a Cloud Computing student at Lovely Professional University with a strong interest in cloud technologies and application development. I have experience in Java, Cloud Platforms (AWS), HTML, CSS, and JavaScript and enjoy creating scalable, real-world projects that solve practical problems. With a focus on continuous learning and growth, I am passionate about building efficient, cloud-driven software solutions.
            </p>
          </div>
          <div className="bento-profile-pic">
            <img src="/mridulika.png" alt="Mridulika Sharma" />
          </div>
        </div>

        {/* Feature Cards */}
        <div className="bento-item bento-feature bento-feature-1">
          <div className="bento-icon-wrapper blue">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.5 19C19.833 19 22 17.333 22 14.5C22 11.667 19.833 10 17.5 10C17.2588 10 17.0275 10.0246 16.8082 10.0718C15.8293 6.54141 12.8368 4 9 4C4.58172 4 1 7.58172 1 12C1 16.2758 4.35186 19 9 19H17.5Z"/></svg>
          </div>
          <h4>Cloud Enthusiast</h4>
          <p>Exploring cloud platforms like AWS and building scalable cloud-based solutions.</p>
        </div>

        <div className="bento-item bento-feature bento-feature-2">
           <div className="bento-icon-wrapper orange">
             <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5V4.5C4 4.5 9 1 12 4.5C15 1 20 4.5 20 4.5V19.5C20 19.5 15 16 12 19.5C9 16 4 19.5 4 19.5Z"/></svg>
           </div>
           <h4>Learner</h4>
           <p>B.Tech CSE (Cloud Computing) student constantly expanding knowledge in cloud & software development.</p>
        </div>

        <div className="bento-item bento-feature bento-feature-3">
           <div className="bento-icon-wrapper green">
             <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18V19C9 20.6569 10.3431 22 12 22C13.6569 22 15 20.6569 15 19V18M12 2C8.68629 2 6 4.68629 6 8C6 9.87895 6.86591 11.5544 8 12.636V15C8 16.1046 8.89543 17 10 17H14C15.1046 17 16 16.1046 16 15V12.636C17.1341 11.5544 18 9.87895 18 8C18 4.68629 15.3137 2 12 2Z"/></svg>
           </div>
           <h4>Problem Solver</h4>
           <p>100+ coding problems solved, hackathon competitor, analytical thinker.</p>
        </div>

        <div className="bento-item bento-feature bento-feature-4">
           <div className="bento-icon-wrapper purple">
             <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
           </div>
           <h4>Passionate</h4>
           <p>Driven by curiosity and a desire to create impactful technology solutions.</p>
        </div>

        {/* Action Card */}
        <div className="bento-item bento-action">
          <button className="status-btn glow-effect">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
            Open to Opportunities
          </button>
        </div>
      </div>
    </section>
  );
}
