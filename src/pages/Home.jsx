import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import AppIcon from "../components/AppIcon";
import "../styles/Home.css";

const TRACK_DATA = {
  frontend: {
    id: "frontend",
    icon: "code",
    name: "Frontend",
    title: "Frontend Developer",
    skills: "HTML • CSS • React",
    orbit: ["HTML", "CSS", "Git", "JS", "React", "Node", "SQL"],
    bars: [
      { name: "HTML", pct: 100 },
      { name: "CSS", pct: 95 },
      { name: "JavaScript", pct: 80 },
      { name: "React", pct: 55 },
    ],
    current: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    missing: ["React", "Redux", "Git", "REST API"],
    count: "120 Skills",
    desc: "HTML, CSS, JavaScript, React, Tailwind CSS",
  },
  backend: {
    id: "backend",
    icon: "server",
    name: "Backend",
    title: "Backend Developer",
    skills: "Node • Express • SQL",
    orbit: ["Node", "Express", "SQL", "Auth", "Docker", "Redis", "Git"],
    bars: [
      { name: "Node.js", pct: 85 },
      { name: "REST API", pct: 78 },
      { name: "SQL", pct: 65 },
      { name: "Docker", pct: 40 },
    ],
    current: ["JavaScript", "Node.js", "Git", "JSON"],
    missing: ["PostgreSQL", "Redis", "Docker", "JWT Auth"],
    count: "135 Skills",
    desc: "Node.js, Express, PostgreSQL, Redis & Docker",
  },
  aiml: {
    id: "aiml",
    icon: "robot",
    name: "AI / ML",
    title: "AI / ML Engineer",
    skills: "Python • TensorFlow",
    orbit: ["Python", "NumPy", "Pandas", "SQL", "PyTorch", "LLMs", "MLOps"],
    bars: [
      { name: "Python", pct: 90 },
      { name: "Pandas", pct: 72 },
      { name: "PyTorch", pct: 48 },
      { name: "MLOps", pct: 35 },
    ],
    current: ["Python", "Statistics", "Pandas", "Jupyter"],
    missing: ["PyTorch", "Scikit-Learn", "LLMs", "Docker"],
    count: "160 Skills",
    desc: "Python, Machine Learning, Deep Learning & TensorFlow",
  },
  cyber: {
    id: "cyber",
    icon: "shield",
    name: "Cyber",
    title: "Cyber Security",
    skills: "Linux • Security",
    orbit: ["Linux", "TCP/IP", "OWASP", "SIEM", "Python", "IAM", "Cloud"],
    bars: [
      { name: "Linux", pct: 82 },
      { name: "Networking", pct: 76 },
      { name: "OWASP", pct: 58 },
      { name: "SIEM", pct: 42 },
    ],
    current: ["Linux", "TCP/IP", "Firewalls", "Wireshark"],
    missing: ["OWASP Top 10", "SIEM", "Pen Testing", "Cloud IAM"],
    count: "145 Skills",
    desc: "Networking, Linux & Ethical Hacking",
  },
  data: {
    id: "data",
    icon: "chart",
    name: "Data",
    title: "Data Analyst",
    skills: "SQL • Power BI",
    orbit: ["SQL", "Excel", "Python", "PowerBI", "Tableau", "Stats", "ETL"],
    bars: [
      { name: "SQL", pct: 88 },
      { name: "Excel", pct: 92 },
      { name: "Power BI", pct: 60 },
      { name: "Python", pct: 45 },
    ],
    current: ["Excel", "SQL", "Data Cleaning", "KPIs"],
    missing: ["Power BI", "Tableau", "Python", "A/B Testing"],
    count: "95 Skills",
    desc: "SQL, Excel, Power BI & Python",
  },
  fullstack: {
    id: "fullstack",
    icon: "laptop",
    name: "Full Stack",
    title: "Full Stack Developer",
    skills: "React • Node • SQL",
    orbit: ["HTML", "CSS", "React", "Node", "SQL", "Docker", "CI/CD"],
    bars: [
      { name: "React", pct: 76 },
      { name: "Node.js", pct: 68 },
      { name: "SQL", pct: 62 },
      { name: "DevOps", pct: 38 },
    ],
    current: ["HTML", "CSS", "JavaScript", "React"],
    missing: ["Node.js", "PostgreSQL", "Docker", "CI/CD"],
    count: "180 Skills",
    desc: "React, Node.js, Express & MySQL",
  },
};

const POPULAR_IDS = ["frontend", "backend", "aiml", "cyber", "data"];
const FEATURED_CAREER_IDS = ["frontend", "fullstack", "data", "cyber"];

const menuColumns = [
  { id: "frontend", title: "Frontend", links: ["HTML", "CSS", "JavaScript", "React", "Next.js"] },
  { id: "backend", title: "Backend", links: ["Java", "Node.js", "Express", "Spring Boot", "MySQL"] },
  { id: "aiml", title: "AI / ML", links: ["Python", "Machine Learning", "Deep Learning", "Data Science", "TensorFlow"] },
  { id: "cyber", title: "Cyber Security", links: ["Linux", "Networking", "Ethical Hacking", "Pen Testing", "Security Tools"] },
];

const features = [
  {
    id: "readiness",
    icon: "chart",
    title: "Career Readiness Score",
    description: "Know how close you are to becoming job-ready.",
    detail: "Your readiness score dynamically updates as you master missing skills, finish roadmap phases, and complete assessments inside your SkillForge dashboard.",
  },
  {
    id: "skill-gap",
    icon: "brain",
    title: "AI Skill Gap Analysis",
    description: "Find missing technologies instantly.",
    detail: "Compare your current stack against real industry role benchmarks so you know exactly which technologies unlock interviews first.",
  },
  {
    id: "roadmaps",
    icon: "road",
    title: "Learning Roadmaps",
    description: "Learn technologies in the perfect order.",
    detail: "Step-by-step phases turn overwhelming playlists into a clear weekly roadmap with tracked progress and completion milestones.",
  },
  {
    id: "achievements",
    icon: "medal",
    title: "Achievements",
    description: "Earn badges and maintain learning streaks.",
    detail: "Stay motivated with visible progress rings, unlocked milestone badges, and daily consistency streaks.",
  },
  {
    id: "projects",
    icon: "code",
    title: "Project Suggestions",
    description: "Receive portfolio projects based on completed skills.",
    detail: "Build practical projects aligned to your active career path so every skill you learn shows up in your portfolio.",
  },
  {
    id: "guidance",
    icon: "graduate",
    title: "Career Guidance",
    description: "Everything you need to prepare for placements.",
    detail: "Compare career tracks, core stacks, and skill counts before committing your study plan.",
  },
];

const testimonials = [
  {
    text: "SkillForge helped me understand exactly what skills I was missing. I finally had a clear roadmap.",
    initial: "A",
    name: "Akshnoor Kaur",
    role: "Frontend Developer",
  },
  {
    text: "Instead of randomly watching YouTube tutorials, I now follow one structured learning path.",
    initial: "R",
    name: "Rahul Sharma",
    role: "Full Stack Student",
  },
  {
    text: "The dashboard and readiness score kept me motivated throughout my learning journey.",
    initial: "S",
    name: "Simran Kaur",
    role: "Data Analyst",
  },
];

const FAQS = [
  {
    q: "How is the Career Readiness Score calculated?",
    a: "It reflects the ratio of core role skills you already know versus the missing skills left on your selected career track. Click any skill chip in the Skill Gap preview above to see it update live.",
  },
  {
    q: "Is SkillForge free for students?",
    a: "Yes — creating an account, tracking roadmaps, checking your skill gaps, and monitoring achievements are free for students.",
  },
  {
    q: "Can I switch between different career tracks?",
    a: "Yes! Choose from Frontend, Backend, Full Stack, AI / ML, Cyber Security, and Data Analyst tracks at any time.",
  },
  {
    q: "How do I reach the SkillForge team?",
    a: "Use the Contact button in the navigation bar or footer, or email contact@skillforge.com directly.",
  },
];

function Home() {
  const [activeTrackId, setActiveTrackId] = useState("frontend");
  const [ownedMap, setOwnedMap] = useState(() =>
    Object.fromEntries(Object.values(TRACK_DATA).map((t) => [t.id, [...t.current]]))
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeModal, setActiveModal] = useState(null); // { type: 'feature'|'contact'|'faqs'|'about'|'privacy'|'terms', data? }
  const [faqOpen, setFaqOpen] = useState(0);
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });
  const [contactSent, setContactSent] = useState(false);
  const [contactError, setContactError] = useState("");
  const dropdownRef = useRef(null);

  const activeTrack = TRACK_DATA[activeTrackId];
  const allSkills = [...new Set([...activeTrack.current, ...activeTrack.missing])];
  const currentSkills = ownedMap[activeTrackId] || activeTrack.current;
  const missingSkills = allSkills.filter((s) => !currentSkills.includes(s));

  const readiness = Math.min(
    100,
    Math.max(20, Math.round(38 + (currentSkills.length / Math.max(1, allSkills.length)) * 62))
  );

  useEffect(() => {
    const onOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    const onEsc = (e) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setMobileMenuOpen(false);
        setActiveModal(null);
      }
    };
    document.addEventListener("mousedown", onOutside);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("keydown", onEsc);
    };
  }, []);

  const toggleSkill = (skill) => {
    setOwnedMap((prev) => {
      const list = prev[activeTrackId] || [];
      const has = list.includes(skill);
      return {
        ...prev,
        [activeTrackId]: has ? list.filter((s) => s !== skill) : [...list, skill],
      };
    });
  };

  const selectTrackAndScroll = (trackId, sectionId) => {
    setActiveTrackId(trackId);
    setMenuOpen(false);
    setMobileMenuOpen(false);
    if (sectionId) {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const scrollTo = (id) => {
    setMobileMenuOpen(false);
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!contactForm.name.trim() || !contactForm.email.trim() || !contactForm.message.trim()) {
      setContactError("Please complete all fields before sending.");
      return;
    }
    setContactError("");
    setContactSent(true);
    setContactForm({ name: "", email: "", message: "" });
  };

  const orbitClasses = [
    "node-html",
    "node-css",
    "node-git",
    "node-js",
    "node-react",
    "node-nodejs",
    "node-sql",
  ];

  return (
    <div className="home-page">
      {/* Background Glow */}
      <div className="home-blur blur-one"></div>
      <div className="home-blur blur-two"></div>

      {/* Navbar */}
      <header className="home-header">
        <nav className="home-nav" aria-label="Main navigation">
          <Link to="/" className="home-logo">
            <AppIcon name="orbit" size={26} glow animate="spin" className="home-logo-svg" />
            <span>SkillForge</span>
          </Link>

          <ul className="home-nav-links">
            <li className="home-dropdown" ref={dropdownRef}>
              <button
                type="button"
                className={`home-dropdown-btn ${menuOpen ? "open" : ""}`}
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((v) => !v)}
              >
                Career Paths{" "}
                <AppIcon
                  name="chevronDown"
                  size={15}
                  style={{
                    transform: menuOpen ? "rotate(180deg)" : "none",
                    transition: "transform 0.2s ease",
                  }}
                />
              </button>

              {menuOpen && (
                <div className="home-mega-menu home-mega-menu-open" role="menu">
                  {menuColumns.map((column) => (
                    <div className="menu-column" key={column.title}>
                      <button
                        type="button"
                        className="menu-column-title-btn"
                        onClick={() => selectTrackAndScroll(column.id, "careers")}
                      >
                        {column.title}
                      </button>

                      {column.links.map((link) => (
                        <button
                          type="button"
                          className="menu-column-link-btn"
                          key={link}
                          onClick={() => selectTrackAndScroll(column.id, "skill-gap")}
                        >
                          {link}
                        </button>
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </li>

            <li>
              <a href="#roadmaps">Roadmaps</a>
            </li>
            <li>
              <a href="#features">Features</a>
            </li>
            <li>
              <button
                type="button"
                className="home-nav-text-btn"
                onClick={() => {
                  setContactSent(false);
                  setActiveModal({ type: "contact" });
                }}
              >
                Contact
              </button>
            </li>
          </ul>

          <div className="home-nav-buttons">
            <Link to="/login" className="home-login">
              Login
            </Link>
            <Link to="/signup" className="home-signup">
              Get Started
            </Link>
          </div>

          <button
            type="button"
            className="home-mobile-toggle"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((v) => !v)}
          >
            <AppIcon name={mobileMenuOpen ? "close" : "menu"} size={22} />
          </button>
        </nav>

        {mobileMenuOpen && (
          <div className="home-mobile-drawer">
            <button type="button" onClick={() => scrollTo("careers")}>
              Career Paths
            </button>
            <button type="button" onClick={() => scrollTo("roadmaps")}>
              Roadmaps
            </button>
            <button type="button" onClick={() => scrollTo("features")}>
              Features
            </button>
            <button type="button" onClick={() => scrollTo("skill-gap")}>
              Skill Gap Tool
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setContactSent(false);
                setActiveModal({ type: "contact" });
              }}
            >
              Contact
            </button>
            <div className="home-mobile-drawer-actions">
              <Link to="/login" className="home-login" onClick={() => setMobileMenuOpen(false)}>
                Login
              </Link>
              <Link to="/signup" className="home-signup" onClick={() => setMobileMenuOpen(false)}>
                Get Started
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="home-hero" id="top">
        <div className="hero-left">
          <span className="hero-badge">
            <AppIcon name="sparkles" size={15} glow animate="pulse" style={{ color: "#22d3ee" }} />
            AI Powered Career Planning
          </span>

          <h1>
            Forge Your <span>Future</span> With The Smartest Career Roadmap
          </h1>

          <p>
            Discover your skill gaps, track your progress, and receive a personalized learning
            roadmap that guides you from beginner to job-ready.
          </p>

          <div className="hero-buttons">
            <Link to="/signup" className="home-btn-primary">
              Get Started Free
            </Link>

            <a href="#careers" className="home-btn-secondary">
              Explore Careers
            </a>
          </div>

          <div className="popular-tracks">
            <p className="track-heading">Popular Career Tracks (click to preview live)</p>

            <div className="track-container">
              {POPULAR_IDS.map((id) => {
                const track = TRACK_DATA[id];
                const isActive = activeTrackId === id;
                return (
                  <button
                    type="button"
                    className={`track-card ${isActive ? "active" : ""}`}
                    key={track.id}
                    aria-pressed={isActive}
                    onClick={() => setActiveTrackId(track.id)}
                  >
                    <AppIcon name={track.icon} size={22} className="track-card-svg" />
                    <h4>{track.name}</h4>
                    <p>{track.skills}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Orbit Animation */}
        <div className="hero-right">
          <div className="orbit">
            <div className="orbit-center">
              <h2>{readiness}%</h2>
              <p>{activeTrack.name} Ready</p>
            </div>

            <div className="orbit-ring ring-one"></div>
            <div className="orbit-ring ring-two"></div>
            <div className="orbit-ring ring-three"></div>

            {activeTrack.orbit.slice(0, 7).map((label, idx) => (
              <button
                type="button"
                key={`${activeTrack.id}-${label}`}
                className={`orbit-node ${orbitClasses[idx]}`}
                onClick={() => scrollTo("skill-gap")}
                title={`View ${label} in ${activeTrack.title} skill gap`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="home-stats">
        {[
          ["15K+", "Students", () => scrollTo("features")],
          ["120+", "Career Roadmaps", () => scrollTo("roadmaps")],
          ["900+", "Skills", () => scrollTo("skill-gap")],
          ["500+", "Projects", () => scrollTo("careers")],
        ].map(([number, label, action]) => (
          <button type="button" className="stat-card" key={label} onClick={action}>
            <h2>{number}</h2>
            <p>{label}</p>
          </button>
        ))}
      </section>

      {/* Dashboard Preview */}
      <section className="home-dashboard-preview" id="roadmaps">
        <div className="dashboard-description">
          <span className="section-tag">Dashboard Preview</span>

          <h2>
            Everything You Need To Become <span>Job Ready</span>
          </h2>

          <p>
            SkillForge analyzes your current skills, identifies what&apos;s missing, and creates a
            personalized roadmap with projects, certifications and progress tracking.
          </p>

          <Link to="/signup" className="home-btn-primary">
            Explore Dashboard
          </Link>
        </div>

        <div className="preview-card">
          <div className="preview-header">
            <h3>Career Dashboard · {activeTrack.name}</h3>
            <span className="online-dot"></span>
          </div>

          <div className="preview-progress">
            <div>
              <p>Career Readiness</p>
              <h2>{readiness}%</h2>
            </div>

            <div className="progress-circle">
              <span>{readiness}%</span>
            </div>
          </div>

          <div className="preview-skills">
            {activeTrack.bars.map((bar) => (
              <div className="preview-skill" key={bar.name}>
                <div className="skill-label">
                  <span>{bar.name}</span>
                  <span>{bar.pct}%</span>
                </div>

                <div className="skill-bar">
                  <div style={{ width: `${bar.pct}%`, transition: "width 0.4s ease" }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="home-features" id="features">
        <h5>WHY SKILLFORGE?</h5>
        <h2>Powerful Features Designed For Students</h2>

        <div className="feature-grid">
          {features.map((feat) => (
            <button
              type="button"
              className="feature-card"
              key={feat.id}
              onClick={() => setActiveModal({ type: "feature", data: feat })}
            >
              <AppIcon name={feat.icon} size={34} className="feature-card-svg" />
              <h3>{feat.title}</h3>
              <p>{feat.description}</p>
            </button>
          ))}
        </div>
      </section>

      {/* Skill Gap Analysis */}
      <section className="home-gap" id="skill-gap">
        <div className="gap-description">
          <h5>SKILL GAP ANALYSIS</h5>

          <h2>See Exactly What You Need To Learn Next</h2>

          <p>
            Click any skill chip to toggle between Current Skills and Missing Skills — your
            readiness score updates live across the entire page.
          </p>
        </div>

        <div className="gap-preview-card">
          <h3>
            {activeTrack.title} · {readiness}% Ready
          </h3>

          <div className="gap-lists">
            <div>
              <h4>Current Skills</h4>
              <ul>
                {currentSkills.length === 0 ? (
                  <li style={{ color: "#94a3b8" }}>Click a missing skill to add it</li>
                ) : (
                  currentSkills.map((skill) => (
                    <li key={skill}>
                      <button
                        type="button"
                        className="gap-skill-btn current"
                        onClick={() => toggleSkill(skill)}
                      >
                        <AppIcon name="check" size={14} /> {skill}
                      </button>
                    </li>
                  ))
                )}
              </ul>
            </div>

            <div>
              <h4>Missing Skills</h4>
              <ul>
                {missingSkills.length === 0 ? (
                  <li style={{ color: "#4ade80" }}>All core skills covered!</li>
                ) : (
                  missingSkills.map((skill) => (
                    <li key={skill}>
                      <button
                        type="button"
                        className="gap-skill-btn missing"
                        onClick={() => toggleSkill(skill)}
                      >
                        <AppIcon name="plus" size={14} /> {skill}
                      </button>
                    </li>
                  ))
                )}
              </ul>
            </div>
          </div>

          <Link to="/signup" className="gap-button">
            Generate Roadmap
          </Link>
        </div>
      </section>

      {/* Career Paths */}
      <section className="home-careers" id="careers">
        <div className="section-heading">
          <h5>CAREER PATHS</h5>
          <h2>Choose Your Dream Career</h2>
          <p>Click any career path to preview its personalized skill gap and roadmap.</p>
        </div>

        <div className="career-grid">
          {FEATURED_CAREER_IDS.map((id) => {
            const career = TRACK_DATA[id];
            return (
              <button
                type="button"
                className={`career-card ${activeTrackId === id ? "active" : ""}`}
                key={career.id}
                onClick={() => selectTrackAndScroll(career.id, "skill-gap")}
              >
                <AppIcon name={career.icon} size={34} className="career-card-svg" />
                <h3>{career.title}</h3>
                <p>{career.desc}</p>
                <span>{career.count}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Testimonials */}
      <section className="home-testimonials">
        <div className="section-heading">
          <h5>SUCCESS STORIES</h5>
          <h2>Students Love SkillForge</h2>
        </div>

        <div className="testimonial-grid">
          {testimonials.map((item) => (
            <div className="testimonial-card" key={item.name}>
              <p>&ldquo;{item.text}&rdquo;</p>

              <div className="testimonial-user">
                <div className="testimonial-avatar">{item.initial}</div>

                <div>
                  <h4>{item.name}</h4>
                  <span>{item.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="home-cta">
        <h2>Ready To Build Your Dream Career?</h2>
        <p>Join students using SkillForge to become placement ready.</p>
        <Link to="/signup" className="cta-button">
          Start For Free
        </Link>
      </section>

      {/* Footer */}
      <footer className="home-footer" id="contact">
        <div className="footer-container">
          <div className="footer-brand">
            <h2 style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <AppIcon name="orbit" size={26} glow animate="spin" style={{ color: "#22d3ee" }} /> SkillForge
            </h2>

            <p>
              AI-powered career planning platform helping students become industry-ready.
            </p>
          </div>

          <div className="footer-links">
            <h3>Product</h3>
            <a href="#features">Features</a>
            <a href="#roadmaps">Roadmaps</a>
            <a href="#careers">Career Paths</a>
            <Link to="/dashboard">Dashboard</Link>
          </div>

          <div className="footer-links">
            <h3>Resources</h3>
            <button
              type="button"
              className="footer-link-btn"
              onClick={() => scrollTo("careers")}
            >
              Projects
            </button>
            <Link to="/learning">Learning</Link>
            <button
              type="button"
              className="footer-link-btn"
              onClick={() => setActiveModal({ type: "faqs" })}
            >
              FAQs
            </button>
          </div>

          <div className="footer-links">
            <h3>Company</h3>
            <button
              type="button"
              className="footer-link-btn"
              onClick={() => setActiveModal({ type: "about" })}
            >
              About
            </button>
            <button
              type="button"
              className="footer-link-btn"
              onClick={() => {
                setContactSent(false);
                setActiveModal({ type: "contact" });
              }}
            >
              Contact
            </button>
            <button
              type="button"
              className="footer-link-btn"
              onClick={() => setActiveModal({ type: "privacy" })}
            >
              Privacy
            </button>
            <button
              type="button"
              className="footer-link-btn"
              onClick={() => setActiveModal({ type: "terms" })}
            >
              Terms
            </button>
          </div>
        </div>

        <hr />

        <p className="copyright">© 2026 SkillForge. All Rights Reserved.</p>
      </footer>

      {/* Interactive Modals */}
      {activeModal && (
        <div
          className="home-modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveModal(null)}
        >
          <div className="home-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="home-modal-head">
              <h3>
                {activeModal.type === "feature" && activeModal.data.title}
                {activeModal.type === "contact" && "Contact SkillForge"}
                {activeModal.type === "faqs" && "Frequently Asked Questions"}
                {activeModal.type === "about" && "About SkillForge"}
                {activeModal.type === "privacy" && "Privacy Policy"}
                {activeModal.type === "terms" && "Terms of Use"}
              </h3>
              <button
                type="button"
                className="home-modal-close"
                aria-label="Close dialog"
                onClick={() => setActiveModal(null)}
              >
                <AppIcon name="close" size={18} />
              </button>
            </div>

            {activeModal.type === "feature" && (
              <div>
                <p className="home-modal-text">{activeModal.data.detail}</p>
                <div className="home-modal-actions">
                  <button
                    type="button"
                    className="home-btn-secondary"
                    onClick={() => setActiveModal(null)}
                  >
                    Close
                  </button>
                  <Link
                    to="/signup"
                    className="home-btn-primary"
                    onClick={() => setActiveModal(null)}
                  >
                    Try It Free
                  </Link>
                </div>
              </div>
            )}

            {activeModal.type === "contact" && (
              <div>
                {contactSent ? (
                  <div>
                    <p className="home-modal-text" style={{ color: "#bbf7d0" }}>
                      Thanks for reaching out! Your message has been received. You can also email{" "}
                      <a href="mailto:contact@skillforge.com" style={{ color: "#c4b5fd" }}>
                        contact@skillforge.com
                      </a>
                      .
                    </p>
                    <div className="home-modal-actions">
                      <button
                        type="button"
                        className="home-btn-primary"
                        onClick={() => setActiveModal(null)}
                      >
                        Done
                      </button>
                    </div>
                  </div>
                ) : (
                  <form className="home-contact-form" onSubmit={handleContactSubmit}>
                    {contactError && <p className="home-form-error">{contactError}</p>}
                    <input
                      type="text"
                      placeholder="Your Name"
                      value={contactForm.name}
                      onChange={(e) => setContactForm((f) => ({ ...f, name: e.target.value }))}
                    />
                    <input
                      type="email"
                      placeholder="Your Email"
                      value={contactForm.email}
                      onChange={(e) => setContactForm((f) => ({ ...f, email: e.target.value }))}
                    />
                    <textarea
                      rows={4}
                      placeholder="How can we help you?"
                      value={contactForm.message}
                      onChange={(e) => setContactForm((f) => ({ ...f, message: e.target.value }))}
                    />
                    <div className="home-modal-actions">
                      <button
                        type="button"
                        className="home-btn-secondary"
                        onClick={() => setActiveModal(null)}
                      >
                        Cancel
                      </button>
                      <button type="submit" className="home-btn-primary">
                        Send Message
                      </button>
                    </div>
                  </form>
                )}
              </div>
            )}

            {activeModal.type === "faqs" && (
              <div className="home-faq-list">
                {FAQS.map((item, idx) => (
                  <div className="home-faq-item" key={item.q}>
                    <button
                      type="button"
                      className="home-faq-q"
                      aria-expanded={faqOpen === idx}
                      onClick={() => setFaqOpen(faqOpen === idx ? -1 : idx)}
                    >
                      <span>{item.q}</span>
                      <AppIcon
                        name="chevronDown"
                        size={16}
                        style={{
                          transform: faqOpen === idx ? "rotate(180deg)" : "none",
                          transition: "transform 0.2s ease",
                        }}
                      />
                    </button>
                    {faqOpen === idx && <p className="home-faq-a">{item.a}</p>}
                  </div>
                ))}
              </div>
            )}

            {activeModal.type === "about" && (
              <div>
                <p className="home-modal-text">
                  SkillForge helps students turn scattered tutorials into clear, structured career
                  roadmaps with live readiness tracking, skill gap insights, and portfolio-ready
                  projects.
                </p>
                <div className="home-modal-actions">
                  <Link
                    to="/signup"
                    className="home-btn-primary"
                    onClick={() => setActiveModal(null)}
                  >
                    Get Started Free
                  </Link>
                </div>
              </div>
            )}

            {activeModal.type === "privacy" && (
              <p className="home-modal-text">
                We only store the profile and progress data needed to power your SkillForge
                dashboard and personalized roadmaps. We never sell student information to third
                parties. Questions? Email{" "}
                <a href="mailto:contact@skillforge.com" style={{ color: "#c4b5fd" }}>
                  contact@skillforge.com
                </a>
                .
              </p>
            )}

            {activeModal.type === "terms" && (
              <p className="home-modal-text">
                SkillForge roadmaps, readiness scores, and project guides are provided for
                educational planning and career preparation. Please keep your login credentials
                secure and use SkillForge respectfully.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;
