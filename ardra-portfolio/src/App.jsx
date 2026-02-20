import React, { useEffect, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import {
  heroData,
  aboutData,
  educationData,
  skillsData,
  projectsData,
  contactData
} from './data';
import { FaGithub, FaEnvelope, FaCode, FaDatabase, FaUsers, FaLaptopCode, FaArrowUp } from 'react-icons/fa';

// Typing animation hook
function useTypingEffect(texts, typingSpeed = 100, deletingSpeed = 50, pauseTime = 2000) {
  const [displayText, setDisplayText] = useState('');
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentText = texts[textIndex];
    let timeout;

    if (!isDeleting && charIndex < currentText.length) {
      timeout = setTimeout(() => {
        setDisplayText(currentText.substring(0, charIndex + 1));
        setCharIndex(charIndex + 1);
      }, typingSpeed);
    } else if (!isDeleting && charIndex === currentText.length) {
      timeout = setTimeout(() => setIsDeleting(true), pauseTime);
    } else if (isDeleting && charIndex > 0) {
      timeout = setTimeout(() => {
        setDisplayText(currentText.substring(0, charIndex - 1));
        setCharIndex(charIndex - 1);
      }, deletingSpeed);
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setTextIndex((textIndex + 1) % texts.length);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, textIndex, texts, typingSpeed, deletingSpeed, pauseTime]);

  return displayText;
}

// Section divider component
function SectionDivider() {
  return (
    <div className="section-divider">
      <span className="line"></span>
      <span className="diamond"></span>
      <span className="line"></span>
    </div>
  );
}

function App() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  const typingText = useTypingEffect([
    'CS Student',
    'AI Enthusiast',
    'Problem Solver',
    'Tech Explorer'
  ], 120, 60, 2000);

  useEffect(() => {
    AOS.init({
      duration: 700,
      easing: 'ease-out-cubic',
      once: true,
    });

    const handleScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  const allSkills = skillsData.flatMap(g => g.items);

  return (
    <div className="app-container">
      {/* Ambient Glow */}
      <div className="glow-orb glow-orb--gold"></div>
      <div className="glow-orb glow-orb--purple"></div>

      {/* Navbar */}
      <nav className="navbar">
        <div className="nav-brand" onClick={scrollToTop}>{heroData.name}</div>
        <div className="nav-links">
          <a href="#about" className="nav-link">About</a>
          <a href="#education" className="nav-link">Education</a>
          <a href="#skills" className="nav-link">Skills</a>
          <a href="#projects" className="nav-link">Projects</a>
          <a href="#contact" className="nav-link">Contact</a>
        </div>
      </nav>

      {/* Hero */}
      <section id="home" className="hero">
        <div className="hero-content" data-aos="fade-up" data-aos-duration="1000">
          <div className="hero-photo">
            <img src="/assets/ardra-photo.jpeg" alt="Ardra" />
          </div>
          <p className="hero-greeting">Hello, I'm</p>
          <h1>{heroData.name}</h1>
          <h2 className="typing-wrapper">
            <span className="typing-text">{typingText}</span>
            <span className="cursor">|</span>
          </h2>
          <p className="hero-desc">{heroData.description}</p>

          <div className="hero-buttons">
            <a href="#contact" className="btn-filled">{heroData.cta}</a>
            <a href="/assets/Ardra_Resume.pdf" target="_blank" rel="noreferrer" className="btn-outlined">Resume</a>
          </div>

          <div className="social-icons">
            <a href={contactData.github} target="_blank" rel="noreferrer" className="social-link"><FaGithub /></a>
            <a href={`mailto:${contactData.email}`} className="social-link"><FaEnvelope /></a>
          </div>
        </div>

        <div className="scroll-indicator">
          <div className="scroll-line"></div>
        </div>
      </section>

      {/* Skills Marquee */}
      <div className="skills-marquee">
        <div className="marquee-content">
          {[...allSkills, ...allSkills].map((skill, i) => (
            <span key={i}>{skill}</span>
          ))}
        </div>
      </div>

      {/* About */}
      <section id="about" className="section-wrapper">
        <h2 className="section-title" data-aos="fade-up">{aboutData.title}</h2>
        <SectionDivider />
        <div className="about-centered" data-aos="fade-up" data-aos-delay="100">
          <p>{aboutData.description}</p>
        </div>
      </section>

      {/* Education */}
      <section id="education" className="section-wrapper">
        <h2 className="section-title" data-aos="fade-up">Education</h2>
        <SectionDivider />
        <div className="timeline">
          {educationData.map((item, index) => (
            <div className="timeline-item" key={index} data-aos="fade-up" data-aos-delay={index * 120}>
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <span className="timeline-year">{item.year}</span>
                <h3 className="timeline-title">{item.degree}</h3>
                <h4 className="timeline-subtitle">{item.institution}</h4>
                <p className="timeline-desc">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="section-wrapper">
        <h2 className="section-title" data-aos="fade-up">Skills</h2>
        <SectionDivider />
        <div className="card-grid">
          {skillsData.map((group, index) => (
            <div className="skill-card" key={index} data-aos="fade-up" data-aos-delay={index * 80}>
              <div className="card-icon">
                {group.category.includes("Programming") ? <FaCode /> :
                  group.category.includes("Web") ? <FaLaptopCode /> :
                    group.category.includes("Database") ? <FaDatabase /> : <FaUsers />}
              </div>
              <h3 className="card-title">{group.category}</h3>
              <div className="skill-tags">
                {group.items.map((item, i) => (
                  <span className="skill-tag" key={i}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="section-wrapper">
        <h2 className="section-title" data-aos="fade-up">Projects</h2>
        <SectionDivider />
        <div className="projects-grid">
          {projectsData.map((project, index) => (
            <div className="project-card" key={index} data-aos="fade-up" data-aos-delay={index * 120}>
              <div className="project-header">
                <FaCode className="project-icon" />
              </div>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-subtitle">{project.subtitle}</p>
              <p className="project-desc">{project.description}</p>
              {project.tech && (
                <div className="project-tech">
                  {project.tech.map((t, i) => (
                    <span className="tech-badge" key={i}>{t}</span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section-wrapper">
        <h2 className="section-title" data-aos="fade-up">Get In Touch</h2>
        <SectionDivider />
        <div className="contact-container" data-aos="fade-up" data-aos-delay="100">
          <p className="contact-text">
            I'm open to new opportunities and collaborations.
            Feel free to reach out if you have a project in mind or just want to say hi!
          </p>
          <a href={`mailto:${contactData.email}`} className="btn-filled">Say Hello</a>
          <div className="social-icons" style={{ marginTop: '2rem' }}>
            <a href={contactData.github} target="_blank" rel="noreferrer" className="social-link"><FaGithub /></a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="footer-content">
          <p className="footer-brand">{heroData.name}</p>
          <p>&copy; {new Date().getFullYear()} All Rights Reserved.</p>
        </div>
      </footer>

      {/* Scroll to Top */}
      <button
        className={`scroll-top-btn ${showScrollTop ? 'visible' : ''}`}
        onClick={scrollToTop}
        aria-label="Scroll to top"
      >
        <FaArrowUp />
      </button>
    </div>
  );
}

export default App;
