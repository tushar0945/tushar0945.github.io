import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { ArrowUpRight, Github, Linkedin, Mail, Menu, X, Code2 } from "lucide-react";
import "./styles.css";

const projects = [
  { title: "Cravita-HUB", type: "Enterprise business platform", stack: "CRM · HRMS · WhatsApp · RBAC" },
  { title: "QuickBid", type: "Real-time auction platform", stack: "MERN · WebSockets · Redis" },
  { title: "BreezeBnB", type: "Property booking platform", stack: "MERN · Maps · Cloudinary" },
  { title: "FormaFit", type: "Fitness management product", stack: "Next.js · Prisma · PostgreSQL" },
];

const nav = ["Work", "Experience", "About", "Contact"];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKey = (event) => event.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const go = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="site">
      <header className="nav">
        <button className="brand" onClick={() => go("home")} aria-label="Go home">
          <span className="brand-mark">TP<span>/</span></span>
        </button>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {nav.map((item) => (
            <button key={item} onClick={() => go(item.toLowerCase())}>{item}</button>
          ))}
        </nav>

        <button className="talk-btn" onClick={() => go("contact")}>
          Let's Talk <ArrowUpRight size={16} />
        </button>

        <button className="menu-btn" onClick={() => setMenuOpen((value) => !value)} aria-label="Toggle menu">
          {menuOpen ? <X size={26} /> : <Menu size={28} />}
        </button>
      </header>

      {menuOpen && (
        <div className="mobile-menu">
          {nav.map((item) => (
            <button key={item} onClick={() => go(item.toLowerCase())}>
              {item}<ArrowUpRight size={17} />
            </button>
          ))}
        </div>
      )}

      <main>
        <section id="home" className="hero">
          <div className="hero-inner">
            <div className="hero-topline">
              <span><i /> FULL-STACK DEVELOPER</span>
            </div>

            <div className="hero-main">
              <div className="hero-copy">
                <p className="eyebrow">SOFTWARE ENGINEER / PRODUCT BUILDER</p>

                <h1>
                  <span>Tushar</span>
                  <strong>Patil<span>.</span></strong>
                </h1>

                <p className="intro">
                  I build reliable web products, APIs and production systems — from the first screen to the backend that keeps everything running.
                </p>

                <div className="hero-actions">
                  <button className="primary" onClick={() => go("work")}>
                    View Work <ArrowUpRight size={18} />
                  </button>
                  <a className="secondary" href="https://github.com/tushar0945" target="_blank" rel="noreferrer">
                    <Github size={19} /> GitHub
                  </a>
                </div>
              </div>

              <div className="hero-visual">
                <div className="portrait-composition">
                  <img
                    className="portrait-bg"
                    src="/images/file_000000003c088208bfa471d1ff080dae.png"
                    alt=""
                    aria-hidden="true"
                  />
                  <div className="portrait-photo">
                    <img src="https://github.com/tushar0945.png" alt="Tushar Patil" />
                  </div>
                </div>
                <div className="hero-card">
                  <div className="hero-card-icon"><Code2 size={21} /></div>
                  <div>
                    <strong>Tushar Patil</strong>
                    <span>Software Engineer</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="tech-stack">
              <div className="tech-heading">
                <span>TECH STACK</span>
                <div />
              </div>
              <div className="tech-items">
                <b>React</b>
                <b>Node.js</b>
                <b>PostgreSQL</b>
                <b>TypeScript</b>
                <b>+3</b>
              </div>
            </div>

            <div className="hero-footer">
              <span>BASED IN INDIA</span>
              <span>SCROLL ↓</span>
            </div>
          </div>
        </section>

        <section id="work" className="section work">
          <div className="section-head">
            <span>01 / SELECTED WORK</span>
            <h2>Real Products.<br /><em>Real Impact.</em></h2>
          </div>
          <div className="project-grid">
            {projects.map((project, index) => (
              <article className="project-card" key={project.title}>
                <div className="project-visual">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{project.title}</strong>
                </div>
                <div className="project-info">
                  <div>
                    <h3>{project.title}</h3>
                    <p>{project.type}</p>
                    <small>{project.stack}</small>
                  </div>
                  <ArrowUpRight size={22} />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="section experience">
          <div className="section-head dark-head">
            <span>02 / EXPERIENCE</span>
            <h2>From building<br />features to<br /><em>owning systems.</em></h2>
          </div>
          <div className="timeline">
            <article>
              <time>APR 2026 — NOW</time>
              <div>
                <h3>Full-Stack Developer</h3>
                <b>Cravita Technologies India Pvt Ltd</b>
                <p>Building and maintaining Cravita-HUB across CRM, HRMS, WhatsApp, billing and platform infrastructure.</p>
              </div>
            </article>
            <article>
              <time>JUN 2025 — MAR 2026</time>
              <div>
                <h3>Software Development Intern</h3>
                <b>Cravita Technologies India Pvt Ltd</b>
                <p>Worked on production web applications, full-stack features, APIs, debugging and real product delivery.</p>
              </div>
            </article>
          </div>
        </section>

        <section className="section proof">
          <div className="section-label">03 / ENGINEERING PROOF</div>
          <h2>Performance, permissions, integrations and production reliability.</h2>
          <div className="stats">
            <div><strong>15ms</strong><span>Average API latency</span></div>
            <div><strong>49ms</strong><span>p95 latency</span></div>
            <div><strong>RBAC v2</strong><span>Permission presets + overrides</span></div>
            <div><strong>WhatsApp</strong><span>Meta integrations + credits</span></div>
          </div>
        </section>

        <section id="about" className="section about">
          <div className="about-photo">
            <img src="https://github.com/tushar0945.png" alt="Tushar Patil" />
          </div>
          <div>
            <div className="section-label">04 / ABOUT</div>
            <h2>A builder who cares about the <em>whole system.</em></h2>
          </div>
          <p>I’m Tushar Patil, a Full-Stack Developer who likes taking ideas from 0 → production. I focus on scalable, maintainable and business-impacting systems.</p>
        </section>

        <section id="contact" className="section contact">
          <div>
            <div className="section-label">05 / CONTACT</div>
            <h2>LET’S BUILD<br />SOMETHING<br /><em>WORTH SHIPPING.</em></h2>
          </div>
          <div>
            <p>Open to full-stack engineering opportunities, product work and technology-driven collaborations.</p>
            <a className="primary" href="mailto:tusharpatil.dev@gmail.com">Let's Talk <ArrowUpRight size={18} /></a>
            <div className="socials">
              <a href="https://github.com/tushar0945" target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
              <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
              <a href="mailto:tusharpatil.dev@gmail.com" aria-label="Email"><Mail /></a>
            </div>
          </div>
        </section>
      </main>

      <footer>FULL-STACK DEVELOPER / TUSHAR PATIL <span>2026</span></footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
