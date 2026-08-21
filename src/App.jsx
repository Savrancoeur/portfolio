import { useEffect, useState } from 'react'
import './App.css'
import profileImg from './assets/profile.png'
import courseraCertificate from './assets/Coursera Project Management.png'
import nlpCertificate from './assets/NLP Certificate.jpeg'
import pbcaCertificate from './assets/PBCA Certificate.jpeg'

import nameIcon from './assets/name_icon.png'
import nameIconBnw from './assets/name_icon_bnw.png'
import {
  FaLinkedinIn,
  FaTelegram,
  FaFacebookF,
  FaGithub,
  FaEnvelope,
} from 'react-icons/fa'

const identities = [
  {
    number: '01',
    title: 'WRITER',
    description:
      'I turn research, information and ideas into stories people actually want to read.',
  },
  {
    number: '02',
    title: 'STRATEGIST',
    description:
      'I like understanding the bigger picture, finding patterns and turning ideas into direction.',
  },
  {
    number: '03',
    title: 'LEADER',
    description:
      'I enjoy bringing people, ideas and execution together around a common outcome.',
  },
  {
    number: '04',
    title: 'BUILDER',
    description:
      'From websites to projects, I like taking something from an idea in my head to something that actually exists.',
  },
]

const thinkingProcess = [
  'OBSERVE',
  'QUESTION',
  'UNDERSTAND',
  'CONNECT',
  'BUILD',
  'REFINE',
]

function App() {
  const [activeIdentity, setActiveIdentity] = useState(identities[0])
const [cursor, setCursor] = useState({ x: 0, y: 0 })
const [cursorActive, setCursorActive] = useState(false)
const [cursorNavbar, setCursorNavbar] = useState(false)
const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

useEffect(() => {
  const moveCursor = (event) => {
    setCursor({
      x: event.clientX,
      y: event.clientY,
    })
  }

  window.addEventListener('mousemove', moveCursor)

  return () => {
    window.removeEventListener('mousemove', moveCursor)
  }
}, [])

  return (
    <main>
<div
  className={`custom-cursor ${
    cursorNavbar
      ? 'navbar-cursor'
      : cursorActive
        ? 'active'
        : ''
  }`}
  style={{
    left: `${cursor.x}px`,
    top: `${cursor.y}px`,
  }}
>
  <span>TY</span>
</div>

      {/* NAVIGATION */}

<nav className={`navbar ${mobileMenuOpen ? 'menu-open' : ''}`}>

  {/* BRAND */}

  <a
    href="#top"
    className="brand"
    onMouseEnter={() => {
      setCursorNavbar(true)
      setCursorActive(false)
    }}
    onMouseLeave={() => {
      setCursorNavbar(false)
    }}
    onClick={() => setMobileMenuOpen(false)}
  >
     <img
    src={nameIcon}
    alt="Thu Ta Ye Yint"
    className="brand-icon"
  />
  </a>


  {/* DESKTOP NAVIGATION */}

  <div className="navbar-links">

    <a
      href="#top"
      onMouseEnter={() => {
        setCursorNavbar(true)
        setCursorActive(false)
      }}
      onMouseLeave={() => setCursorNavbar(false)}
      onClick={() => setMobileMenuOpen(false)}
    >
      01
      <span>IDENTITY</span>
    </a>

    <a
      href="#about"
      onMouseEnter={() => {
        setCursorNavbar(true)
        setCursorActive(false)
      }}
      onMouseLeave={() => setCursorNavbar(false)}
      onClick={() => setMobileMenuOpen(false)}
    >
      02
      <span>ABOUT</span>
    </a>

    <a
      href="#selves"
      onMouseEnter={() => {
        setCursorNavbar(true)
        setCursorActive(false)
      }}
      onMouseLeave={() => setCursorNavbar(false)}
      onClick={() => setMobileMenuOpen(false)}
    >
      03
      <span>SELVES</span>
    </a>

    <a
      href="#football"
      onMouseEnter={() => {
        setCursorNavbar(true)
        setCursorActive(false)
      }}
      onMouseLeave={() => setCursorNavbar(false)}
      onClick={() => setMobileMenuOpen(false)}
    >
      04
      <span>FOOTBALL</span>
    </a>

    <a
      href="#thinking"
      onMouseEnter={() => {
        setCursorNavbar(true)
        setCursorActive(false)
      }}
      onMouseLeave={() => setCursorNavbar(false)}
      onClick={() => setMobileMenuOpen(false)}
    >
      05
      <span>THINKING</span>
    </a>

    <a
      href="#skillbox"
      onMouseEnter={() => {
        setCursorNavbar(true)
        setCursorActive(false)
      }}
      onMouseLeave={() => setCursorNavbar(false)}
      onClick={() => setMobileMenuOpen(false)}
    >
      06
      <span>SKILLBOX</span>
    </a>

    <a
      href="#contact"
      onMouseEnter={() => {
        setCursorNavbar(true)
        setCursorActive(false)
      }}
      onMouseLeave={() => setCursorNavbar(false)}
      onClick={() => setMobileMenuOpen(false)}
    >
      07
      <span>CONTACT</span>
    </a>

  </div>


  {/* MOBILE TOGGLE */}

  <button
    className="mobile-menu-toggle"
    aria-label="Toggle navigation"
    aria-expanded={mobileMenuOpen}
    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
  >
    <span></span>
    <span></span>
  </button>


  {/* MOBILE MENU */}

  <div className="mobile-menu">

    <a href="#top" onClick={() => setMobileMenuOpen(false)}>
      <span>01</span>
      IDENTITY
      <i>↗</i>
    </a>

    <a href="#about" onClick={() => setMobileMenuOpen(false)}>
      <span>02</span>
      ABOUT
      <i>↗</i>
    </a>

    <a href="#selves" onClick={() => setMobileMenuOpen(false)}>
      <span>03</span>
      SELVES
      <i>↗</i>
    </a>

    <a href="#football" onClick={() => setMobileMenuOpen(false)}>
      <span>04</span>
      FOOTBALL
      <i>↗</i>
    </a>

    <a href="#thinking" onClick={() => setMobileMenuOpen(false)}>
      <span>05</span>
      THINKING
      <i>↗</i>
    </a>

    <a href="#skillbox" onClick={() => setMobileMenuOpen(false)}>
      <span>06</span>
      SKILLBOX
      <i>↗</i>
    </a>

    <a href="#contact" onClick={() => setMobileMenuOpen(false)}>
      <span>07</span>
      CONTACT
      <i>↗</i>
    </a>

  </div>

</nav>

      {/* HERO */}

      <section id="top" className="hero">
        <div className="hero-index">01 / IDENTITY</div>

        <div className="hero-main-row">

          <div className="hero-title">
            <h1 className="hero-name">
              <span className="hero-line hero-solid">
                THU TA
              </span>

              <span className="hero-line hero-outline">
                YE YINT
              </span>
            </h1>

            <div className="hero-name-sub">
              <span>THU TA YE YINT</span>
              <span>01 / IDENTITY</span>
            </div>
          </div>

          <div className="hero-profile">
            <div className="profile-orbit">

              <div className="orbit-label orbit-label-top">
                IDENTITY
              </div>

              <div className="orbit-label orbit-label-right">
                01
              </div>

              <div className="orbit-label orbit-label-bottom">
                TY/26
              </div>

              <div className="profile-ring ring-one"></div>
              <div className="profile-ring ring-two"></div>

              <div className="ty-symbol">
                <img
                  src={profileImg}
                  alt="Thu Ta Ye Yint"
                />

                <div className="profile-overlay">
                  <span>TY</span>
                </div>
              </div>

            </div>
          </div>

        </div>

        <div className="hero-specialties">
          CONTENT / STRATEGY / LEADERSHIP / PROJECTS
        </div>

        {/* <div className="hero-side">
          <div className="profile-orbit">
            <div className="orbit-label orbit-label-top">IDENTITY</div>
            <div className="orbit-label orbit-label-right">01</div>
            <div className="orbit-label orbit-label-bottom">TY/26</div>

            <div className="profile-ring ring-one"></div>
            <div className="profile-ring ring-two"></div>

            <div className="ty-symbol">
              <img src={profileImg} alt="Thu Ta Ye Yint" />

              <div className="profile-overlay">
                <span>TY</span>
              </div>
            </div>
          </div>

          <p>
            CONTENT
            <br />
            STRATEGY
            <br />
            LEADERSHIP
            <br />
            PROJECTS
          </p>
        </div> */}

        <div className="hero-bottom">
          <p>
            I am interested in
            <br />
            <strong>why things work.</strong>
          </p>

          <a
            href="#about"
            onMouseEnter={() => setCursorActive(true)}
            onMouseLeave={() => setCursorActive(false)}
          >
            SCROLL TO EXPLORE ↓
          </a>
        </div>

        <div className="hero-decoration">01</div>
      </section>

      {/* INTRODUCTION */}

      <section className="intro-section" id="about">
        <div className="intro-content">

          {/* LEFT — KINETIC STATEMENT */}

          <div className="intro-statement">

            <div className="statement-line">
              <span>I LIKE</span>
              <span className="statement-number">01</span>
              <span className="statement-arrow">↗</span>
            </div>

            <div className="statement-line">
              <span className="outline-word">TURNING</span>
              <span className="statement-number">02</span>
              <span className="statement-arrow">↗</span>
            </div>

            <div className="statement-line">
              <span>IDEAS</span>
              <span className="statement-number">03</span>
              <span className="statement-arrow">↗</span>
            </div>

            <div className="statement-line">
              <span className="outline-word">INTO</span>
              <span className="statement-number">04</span>
              <span className="statement-arrow">↗</span>
            </div>

            <div className="statement-line">
              <span>SOMETHING</span>
              <span className="statement-number">05</span>
              <span className="statement-arrow">↗</span>
            </div>

            <div className="statement-line final-line">
              <span className="outline-word">REAL.</span>
              <span className="statement-number">06</span>
              <span className="statement-arrow">↗</span>
            </div>

          </div>


          {/* RIGHT — INTRO COPY */}

          <div className="intro-copy">

            <div className="intro-marker">
              <span>02</span>
              <span>ABOUT / PROCESS</span>
            </div>

            <div className="intro-copy-block">
              <span className="copy-index">01</span>

              <p>
                I work where communication, strategy, creativity and execution
                meet.
              </p>
            </div>

            <div className="intro-copy-block">
              <span className="copy-index">02</span>

              <p>
                My experience started with content and football media, but my
                interests have grown far beyond writing. I enjoy understanding
                people, systems, businesses and projects — then figuring out
                how to make them better.
              </p>
            </div>

            <div className="intro-copy-block">
              <span className="copy-index">03</span>

              <p className="small-copy">
                Currently learning.
                <br />
                Currently building.
                <br />
                Still learning.
              </p>
            </div>

            <div className="intro-coordinate">
              <span>TY / 26</span>
              <span>YANGON — MYANMAR</span>
            </div>

          </div>

        </div>
      </section>

      {/* MULTIPLE SELVES */}

      <section className="identities section" id="identities">
        <div className="section-meta">
          <span>03</span>
          <span>MULTIPLE SELVES</span>
        </div>

        <div className="identity-layout">
          <div className="identity-list">
            {identities.map((identity) => (
              <button
                key={identity.number}
                className={
                  activeIdentity.number === identity.number
                    ? 'identity-item active'
                    : 'identity-item'
                }
                onClick={() => setActiveIdentity(identity)}
                onMouseEnter={() => setCursorActive(true)}
                onMouseLeave={() => setCursorActive(false)}
              >
                <span>{identity.number}</span>
                <strong>{identity.title}</strong>
                <span>↗</span>
              </button>
            ))}
          </div>

          <div className="identity-display" data-number={activeIdentity.number}>
            <span className="identity-display-number">
              {activeIdentity.number}
            </span>

            <h2>{activeIdentity.title}</h2>

            <p>{activeIdentity.description}</p>

            <div className="identity-mark">TY</div>
          </div>
        </div>
      </section>

      {/* FOOTBALL CORNER */}

      <section className="football section" id="football">
        <div className="section-meta">
          <span>04</span>
          <span>SELECTED EXPERIENCE</span>
        </div>

        <div className="football-heading">
          <span>FOOTBALL CORNER</span>
          <h2>
            110<span>K+</span>
          </h2>
          <p>ORGANIC FOLLOWERS</p>
        </div>

        <div className="football-grid">
          <div className="football-role">
            <span>ROLE</span>
            <strong>CONTENT WRITER</strong>
          </div>

          <div className="football-role">
            <span>DURATION</span>
            <strong>1 YEAR 10 MONTHS</strong>
          </div>

          <div className="football-role">
            <span>FOCUS</span>
            <strong>
              STORYTELLING
              <br />
              RESEARCH
              <br />
              ANALYSIS
            </strong>
          </div>

          <div className="football-description">
            <p>
              Football Corner was where I learned that good content isn't
              simply about knowing something.
            </p>

            <p>
              It is about understanding what people care about, finding the
              interesting angle and communicating it in a way that makes them
              stop scrolling.
            </p>

            <span className="signature-line">
              WORDS → ATTENTION → AUDIENCE
            </span>
          </div>
        </div>
      </section>

      {/* HOW I THINK */}

      <section className="thinking section" id="thinking">
        <div className="section-meta">
          <span>05</span>
          <span>HOW I THINK</span>
        </div>

        <div className="thinking-intro">
          <h2>
            THERE IS
            <br />
            ALWAYS A
            <br />
            <span>PROCESS.</span>
          </h2>

          <p>
            I don't believe good outcomes come from simply having good ideas.
            There is a process between seeing something and changing it.
          </p>
        </div>

        <div className="thinking-process">
          {thinkingProcess.map((step, index) => (
            <div className="thinking-step" key={step}>
              <span>0{index + 1}</span>
              <strong>{step}</strong>

              {index !== thinkingProcess.length - 1 && <i>→</i>}
            </div>
          ))}
        </div>
      </section>

{/* SKILLBOX */}

<section className="skillbox section" id="skillbox">

  {/* HEADER */}
  <div className="section-meta">
    <span>06</span>
    <span>SKILLBOX</span>
    <span>2026 →</span>
  </div>

  <div className="skillbox-intro">
    <h2>
      WHAT I KNOW.
      <br />
      WHAT I USE.
      <br />
      WHAT I'M STILL LEARNING.
    </h2>

    <span className="skill-index">
      SELF-ASSESSED PROFICIENCY / 10
    </span>
  </div>


  {/* SKILLS */}
  <div className="skillbox-grid">

    {/* CORE SKILLS */}
    <div className="skill-group">

      <div className="skill-group-header">
        <span>01</span>
        <h3>CORE SKILLS</h3>
      </div>

      <div className="skill-list">

        <div className="skill-row">
          <span>COMMUNICATION</span>
          <strong>8.8</strong>
        </div>

        <div className="skill-row">
          <span>LEADERSHIP</span>
          <strong>8.6</strong>
        </div>

        <div className="skill-row">
          <span>CONTENT WRITING</span>
          <strong>9.4</strong>
        </div>

        <div className="skill-row">
          <span>PROJECT MANAGEMENT</span>
          <strong>8.2</strong>
        </div>

        <div className="skill-row">
          <span>PRESENTATION</span>
          <strong>8.7</strong>
        </div>

        <div className="skill-row">
          <span>TEAM COORDINATION</span>
          <strong>9.0</strong>
        </div>

      </div>
    </div>


    {/* SKILLBOX */}
    <div className="skill-group">

      <div className="skill-group-header">
        <span>06</span>
        <h3>SKILLBOX</h3>
      </div>

      <div className="skill-list">

        <div className="skill-row">
          <span>PROBLEM SOLVING</span>
          <strong>9.0</strong>
        </div>

        <div className="skill-row">
          <span>CRITICAL THINKING</span>
          <strong>9.2</strong>
        </div>

        <div className="skill-row">
          <span>RESEARCH</span>
          <strong>8.5</strong>
        </div>

        <div className="skill-row">
          <span>STRATEGIC THINKING</span>
          <strong>8.8</strong>
        </div>

        <div className="skill-row">
          <span>DECISION MAKING</span>
          <strong>8.4</strong>
        </div>

        <div className="skill-row">
          <span>ADAPTABILITY</span>
          <strong>8.6</strong>
        </div>

      </div>
    </div>


    {/* LANGUAGES */}
    <div className="skill-group">

      <div className="skill-group-header">
        <span>03</span>
        <h3>LANGUAGES</h3>
      </div>

      <div className="language-list">

        <div className="language-row">
          <span>MYANMAR</span>
          <strong>NATIVE</strong>
        </div>

        <div className="language-row">
          <span>ENGLISH</span>
          <strong>C1</strong>
        </div>

        <div className="language-row">
          <span>CHINESE</span>
          <strong>HSK 2</strong>
        </div>

      </div>
    </div>


    {/* I DO */}
    <div className="skill-group">

      <div className="skill-group-header">
        <span>04</span>
        <h3>I DO</h3>
      </div>

      <div className="skill-list">

        <div className="skill-row">
          <span>WRITE</span>
          <strong>8.8</strong>
        </div>

        <div className="skill-row">
          <span>LEAD</span>
          <strong>8.8</strong>
        </div>

        <div className="skill-row">
          <span>ANALYZE</span>
          <strong>9.2</strong>
        </div>

        <div className="skill-row">
          <span>ORGANIZE</span>
          <strong>8.6</strong>
        </div>

        <div className="skill-row">
          <span>CREATE</span>
          <strong>9.1</strong>
        </div>

      </div>
    </div>

  </div>


  {/* CURRENTLY LEARNING */}
  <div className="learning-section">

    <div className="skill-group-header">
      <span>05</span>
      <h3>CURRENTLY LEARNING</h3>
    </div>

    <div className="learning-list">

      <div className="learning-item">
        <span>ACCA</span>
        <strong>Foundation + Part 1</strong>
      </div>

      <div className="learning-item">
        <span>CHINESE</span>
        <strong>HSK 3</strong>
      </div>

      <div className="learning-item">
        <span>Coursera</span>
        <strong>Digital Marketer</strong>
      </div>

      <div className="learning-item">
        <span>Coursera</span>
        <strong>Business Intelligence</strong>
      </div>

    </div>

    <div className="learning-footer">
      STILL LEARNING →
    </div>

  </div>

</section>

      {/* CERTIFICATIONS */}

      <section className="certifications section">
        <div className="section-meta">
          <span>07</span>
          <span>CERTIFICATIONS / CREDENTIALS</span>
        </div>

        <div className="certification-intro">
          <div>
            <span className="certification-kicker">
              KNOWLEDGE / PRACTICE / CREDENTIALS
            </span>

            <h2>
              BUILT
              <br />
              THROUGH
              <br />
              <span>LEARNING.</span>
            </h2>
          </div>

          <p>
            I don't see certifications as the destination. They represent
            different areas I've deliberately explored — leadership,
            communication, project management, business and professional
            development.
          </p>
        </div>

        <div className="certification-list">

          {/* =========================
              01 — PBCA
          ========================= */}

          <article className="certificate-card certificate-with-preview">

            <div className="certificate-number">
              01
            </div>

            <div className="certificate-main">
              <span className="certificate-category">
                LEADERSHIP / DEVELOPMENT
              </span>

              <h3>
                BREAKTHROUGH
                <br />
                LEADERSHIP
              </h3>

              <p>
                Leadership development focused on understanding people,
                direction, influence and personal growth.
              </p>
            </div>

            <div className="certificate-meta">
              <span>ISSUED BY</span>
              <strong>U NAING WIN AUNG</strong>

              <span>STATUS</span>
              <strong>COMPLETED</strong>
            </div>

            <div className="certificate-arrow">
              ↗
            </div>

            {/* CERTIFICATE PREVIEW */}

            <div className="certificate-preview">
              <div className="preview-header">
                <span>DOCUMENT / 01</span>
                <span>BREAKTHROUGH LEADERSHIP</span>
              </div>

              <div className="preview-image">
                <img
                  src={pbcaCertificate}
                  alt="PBCA Certificate"
                />
              </div>

              <div className="preview-footer">
                <span>PBCA</span>
                <span>↗ CREDENTIAL</span>
              </div>
            </div>

          </article>


          {/* =========================
              02 — PROJECT MANAGEMENT
          ========================= */}

          <article className="certificate-card certificate-with-preview">

            <div className="certificate-number">
              02
            </div>

            <div className="certificate-main">
              <span className="certificate-category">
                PROJECT MANAGEMENT
              </span>

              <h3>
                PROJECT
                <br />
                MANAGEMENT
              </h3>

              <p>
                Professional project management training covering
                planning, coordination, execution and project delivery.
              </p>
            </div>

            <div className="certificate-meta">
              <span>ISSUED BY</span>
              <strong>COURSERA</strong>

              <span>STATUS</span>
              <strong>COMPLETED</strong>
            </div>

            <div className="certificate-arrow">
              ↗
            </div>

            {/* CERTIFICATE PREVIEW */}

            <div className="certificate-preview">
              <div className="preview-header">
                <span>DOCUMENT / 02</span>
                <span>PROJECT MANAGEMENT</span>
              </div>

              <div className="preview-image">
                <img
                  src={courseraCertificate}
                  alt="Coursera Project Management Certificate"
                />
              </div>

              <div className="preview-footer">
                <span>COURSERA</span>
                <span>↗ CREDENTIAL</span>
              </div>
            </div>

          </article>


          {/* =========================
              03 — NLP
          ========================= */}

          <article className="certificate-card certificate-with-preview">

            <div className="certificate-number">
              03
            </div>

            <div className="certificate-main">
              <span className="certificate-category">
                COMMUNICATION / NLP
              </span>

              <h3>
                NLP
                <br />
                PRACTITIONER
              </h3>

              <p>
                Practitioner-level training exploring communication,
                behavioral patterns, perception and interpersonal influence.
              </p>
            </div>

            <div className="certificate-meta">
              <span>ISSUED BY</span>
              <strong>SEBASTIEN LEBLOND</strong>

              <span>STATUS</span>
              <strong>COMPLETED</strong>
            </div>

            <div className="certificate-arrow">
              ↗
            </div>

            {/* CERTIFICATE PREVIEW */}

            <div className="certificate-preview">
              <div className="preview-header">
                <span>DOCUMENT / 03</span>
                <span>NLP PRACTITIONER</span>
              </div>

              <div className="preview-image">
                <img
                  src={nlpCertificate}
                  alt="NLP Practitioner Certificate"
                />
              </div>

              <div className="preview-footer">
                <span>NLP PRACTITIONER</span>
                <span>↗ CREDENTIAL</span>
              </div>
            </div>

          </article>




        </div>

        <div className="certification-footer">
          <span>LEARNING IS AN ONGOING PROJECT.</span>
          <span>07 / 04</span>
        </div>
      </section>
      
{/* CONTACT */}

<section id="contact" className="contact">
  <div className="contact-index">08 / WHAT'S NEXT?</div>

  <div className="contact-main">
    <div className="contact-kicker">
      <span>LET'S CREATE SOMETHING</span>
      <span>TOGETHER →</span>
    </div>

    <h2 className="contact-title">
      WHAT ARE
      <br />
      WE <span>BUILDING?</span>
    </h2>

    <div className="contact-action">
      <a
        href="mailto:mario.thuta@gmail.com"
        className="contact-button"
        onMouseEnter={() => setCursorActive(true)}
        onMouseLeave={() => setCursorActive(false)}
      >
        <span>LET'S TALK</span>
        <span className="contact-arrow">↗</span>
      </a>

      <p>
        Have an idea, project, opportunity
        <br />
        or simply want to talk?
      </p>
    </div>
  </div>

  <div className="contact-grid">
    <div>
      <span>AVAILABLE FOR</span>
      <strong>PROJECTS · COLLABORATIONS · OPPORTUNITIES</strong>
    </div>

    <div>
      <span>LOCATION</span>
      <strong>YANGON / MYANMAR</strong>
    </div>

    <div>
      <span>EMAIL</span>
      <strong>mario.thuta@gmail.com</strong>
    </div>
  </div>



  <div className="contact-footer">
    <span>THU TA YE YINT</span>
    <span>STILL LEARNING</span>
  </div>
</section>

{/* FOOTER */}

<footer className="site-footer">

  {/* BRAND */}
  <div className="footer-brand">
    <span className="footer-mark">TY/</span>
    <span className="footer-name">THU TA YE YINT</span>
  </div>

  {/* CENTER MESSAGE */}
  <div className="footer-message">
    <span>STILL LEARNING</span>
  </div>

  {/* RIGHT SIDE */}
  <div className="footer-meta">
    <span>© 2026</span>

<div className="footer-socials">

  <a
    href="https://www.linkedin.com/"
    target="_blank"
    rel="noreferrer"
    aria-label="LinkedIn"
  >
    <FaLinkedinIn />
  </a>

  <a
    href="https://t.me/"
    target="_blank"
    rel="noreferrer"
    aria-label="Telegram"
  >
    <FaTelegram />
  </a>

  <a
    href="https://www.facebook.com/"
    target="_blank"
    rel="noreferrer"
    aria-label="Facebook"
  >
    <FaFacebookF />
  </a>

  <a
    href="https://github.com/"
    target="_blank"
    rel="noreferrer"
    aria-label="GitHub"
  >
    <FaGithub />
  </a>

  <a
    href="mailto:your@email.com"
    aria-label="Email"
  >
    <FaEnvelope />
  </a>

</div>
  </div>

</footer>
    </main>
  )
}

export default App