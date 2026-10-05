import certDeeppebble from "@/assets/cert-deeppebble.png.asset.json";
import certEaswari from "@/assets/cert-easwari.png.asset.json";
import certIei from "@/assets/cert-iei.png.asset.json";
import certIste from "@/assets/cert-iste.png.asset.json";
import certNptel from "@/assets/cert-nptel.png.asset.json";
import certRmdexpo from "@/assets/cert-rmdexpo.png.asset.json";
import certSrm from "@/assets/cert-srm.png.asset.json";
import certToptech from "@/assets/cert-toptech.png.asset.json";
import introduction from "@/assets/suriya-introduction.png.asset.json";
import { ContactForm } from "@/components/ContactForm";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  Award,
  BookOpen,
  BrainCircuit,
  BriefcaseBusiness,
  Camera,
  ChevronRight,
  Code2,
  Dumbbell,
  ExternalLink,
  Lightbulb,
  Linkedin,
  Mail,
  Menu,
  MessageCircle,
  Mic2,
  Rocket,
  Sparkles,
  Trophy,
  X,
} from "lucide-react";

const navItems = ["About", "Experience", "Projects", "Skills", "Certificates", "Achievements", "Contact"];
const sectionHref = (item: string) => item === "Certificates" ? "#certifications" : `#${item.toLowerCase()}`;
const linkedInUrl = "https://www.linkedin.com/in/suriya-prakash-9123a1361/";

const projects = [
  {
    number: "01",
    title: "Smart Accident Detection & Alert System",
    category: "College Project",
    description: "A technology-driven solution focused on detecting road accidents and triggering timely alerts to help improve emergency response.",
    tags: ["AI", "Automation", "Safety", "Real-world problem solving"],
    visual: "signal",
  },
  {
    number: "02",
    title: "Student–Company Collaboration Portal",
    category: "College Project",
    description: "A platform concept designed to bridge the gap between students and companies through collaboration, projects, and industry interaction.",
    tags: ["Software", "Platform", "Student–industry collaboration"],
    visual: "bridge",
  },
  {
    number: "03",
    title: "Vaayu",
    category: "Startup Project",
    description: "A startup-oriented project that helped me explore an idea beyond the classroom and think about practical implementation.",
    tags: ["Innovation", "Technology", "Product thinking"],
    visual: "orbit",
  },
];

const experience = [
  {
    role: "Co-Founder",
    company: "Thinkable Media",
    type: "Freelancing Agency",
    date: "2026 — Present",
    description: "Building a growing freelance agency focused on helping businesses establish and improve their digital presence.",
    areas: ["Cold Calling", "Client Acquisition", "SEO & GEO", "Meta Ads", "AI Automation", "Business Development"],
  },
  {
    role: "Team Member",
    company: "Deep Pebble Tech",
    type: "Startup",
    date: "2026 — Present",
    description: "Working in a startup environment and gaining practical exposure to AI and technology-driven products.",
    areas: ["AI & Emerging Tech", "Product Development", "Digital Marketing", "Content", "Startup Workflows"],
  },
  {
    role: "Intern",
    company: "Top Tech Developers",
    type: "Technology",
    date: "Jun — Jul 2026",
    description: "Completed an internship gaining practical exposure to working in a technology-focused environment.",
    areas: [],
  },
  {
    role: "Intern",
    company: "Deep Pebble Tech",
    type: "Startup",
    date: "Jun — Jul 2026",
    description: "Gained hands-on exposure to startup workflows and AI-focused technology projects.",
    areas: [],
  },
];

const skillGroups = [
  { index: "01", title: "Technology", items: ["HTML / CSS", "AI Tools", "AI Automation — Learning"] },
  { index: "02", title: "Digital & Marketing", items: ["SEO", "GEO", "Meta Ads", "Canva", "Digital Marketing"] },
  { index: "03", title: "Business & Communication", items: ["Cold Calling", "Client Outreach", "Communication", "Freelancing", "Lead Generation"] },
];

const certificates = [
  {
    src: certEaswari.url,
    title: "Paper Presentation — SteganoS'25",
    issuer: "Easwari Engineering College · National Level Technical Symposium",
    date: "Nov 2025",
  },
  {
    src: certSrm.url,
    title: "Paper Presentation — AI-SDSC'25",
    issuer: "SRM Institute of Science & Technology, Ramapuram · National Conference on AI for Sustainable Development & Smart Cities",
    date: "Dec 2025",
  },
  {
    src: certIste.url,
    title: "Srinivasa Ramanujan Mathematical Competition",
    issuer: "ISTE Tamilnadu Section · National Level, Chapter Level",
    date: "Jan 2026",
  },
  {
    src: certNptel.url,
    title: "NPTEL Elite — Soft Skill Development",
    issuer: "IIT Kharagpur · SWAYAM · 8-week course, consolidated score 70%",
    date: "Jan — Mar 2026",
  },
  {
    src: certRmdexpo.url,
    title: "Project Expo 2026 — Appreciation",
    issuer: "R.M.D. Engineering College · National Science Day Celebrations",
    date: "Mar 2026",
  },
  {
    src: certDeeppebble.url,
    title: "Frontend Developer Internship",
    issuer: "DeepPebbleTech · 1-month internship program",
    date: "Jun 2026",
  },
  {
    src: certToptech.url,
    title: "Fullstack / Java Internship",
    issuer: "Top Tech Developers · Internship training program",
    date: "Jun — Jul 2026",
  },
  {
    src: certIei.url,
    title: "Students' Chapter Membership",
    issuer: "The Institution of Engineers (India) · R.M.D. Engineering College",
    date: "Valid up to 2029",
  },
];

const achievements = [
  { title: "1st Prize — Paper Presentation", text: "Presented a technical topic and secured 1st place.", icon: Trophy },
  { title: "1st Prize — Mind Flare", text: "Secured 1st place in a college speaking competition involving topic-based public speaking.", icon: Mic2 },
  { title: "MSME Competition", text: "Selected for the next round of an MSME-related project and competition.", icon: Rocket },
  { title: "Public Speaking", text: "Regularly participate in speaking activities that challenge me to communicate ideas clearly.", icon: MessageCircle },
];

const interests = [
  { title: "Hackathons", icon: Code2 },
  { title: "AI & Emerging Tech", icon: BrainCircuit },
  { title: "Entrepreneurship", icon: Lightbulb },
  { title: "Public Speaking", icon: Mic2 },
  { title: "Content Creation", icon: Sparkles },
  { title: "Photography", icon: Camera },
  { title: "Reading", icon: BookOpen },
  { title: "Calisthenics", icon: Dumbbell },
];

function IconButton({ children, className = "", ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { children: ReactNode }) {
  return <button className={`icon-button ${className}`} {...props}>{children}</button>;
}

function SectionLabel({ index, children, inverse = false }: { index: string; children: ReactNode; inverse?: boolean }) {
  return (
    <div className={`section-label ${inverse ? "section-label-inverse" : ""}`}>
      <span>{index}</span><span>{children}</span>
    </div>
  );
}

function ProjectVisual({ type }: { type: string }) {
  return (
    <div className={`project-visual project-visual-${type}`} aria-hidden="true">
      <div className="visual-grid" />
      <div className="visual-core"><span /></div>
      <div className="visual-ring visual-ring-one" />
      <div className="visual-ring visual-ring-two" />
      <div className="visual-data visual-data-a">01</div>
      <div className="visual-data visual-data-b">AI</div>
      <div className="visual-scan" />
    </div>
  );
}

export default function Portfolio() {
  return (
    <main className="portfolio-shell">
      <section className="introduction-section" id="top" aria-labelledby="introduction-title">
        <h1 id="introduction-title" className="sr-only">Hi, I’m Suriya — Suriya Prakash S</h1>
        <img className="introduction-image" src={introduction.url} alt="Suriya Prakash S. I’m curious about a lot of things, and I like turning that curiosity into something real. Explorer: AI, software, ideas, and everything in between." fetchPriority="high" />
        <a className="introduction-email" href="mailto:suriyajerry100@gmail.com" aria-label="Email Suriya" />
        <a className="introduction-phone" href="tel:+917200759435" aria-label="Call Suriya" />
        <a className="introduction-next" href="#introduction-details" aria-label="Explore the portfolio"><ArrowDownRight size={20} /></a>
      </section>
      <header className="site-header">
        <a href="#top" className="brand-mark" aria-label="Suriya Prakash S, home">SP<span>.</span></a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map((item) => <a key={item} href={sectionHref(item)}>{item}</a>)}
        </nav>
        <a className="nav-cta" href="#contact">Let's talk <ArrowDownRight size={15} /></a>
        <a className="icon-button menu-trigger" href="#mobile-navigation" aria-label="Open menu"><Menu size={22} /></a>
      </header>

      <div className="mobile-menu" id="mobile-navigation">
        <div className="mobile-menu-top"><span>Navigate</span><a className="icon-button" href="#top" aria-label="Close menu"><X size={22} /></a></div>
        <nav aria-label="Mobile navigation">
          {navItems.map((item, index) => (
            <a key={item} href={sectionHref(item)}><span>0{index + 1}</span>{item}<ArrowRight /></a>
          ))}
        </nav>
      </div>

      <section className="hero-section secondary-introduction" id="introduction-details">
        <div className="hero-noise" aria-hidden="true" />
        <div className="hero-copy">
          <div className="availability"><span className="status-dot" /> Open to ideas, internships & collaborations</div>
          <p className="hero-kicker">AI/ML STUDENT · BUILDER · CO-FOUNDER</p>
          <h2><span>Building with AI.</span><strong>Exploring what's next.</strong></h2>
          <p className="hero-intro">A second-year AI & Machine Learning student turning curiosity into projects, startup experience, and practical experiments.</p>
          <div className="hero-actions">
            <a className="action-primary" href="#projects">View my work <ArrowDownRight size={17} /></a>
            <a className="action-secondary" href="#contact">Let's connect</a>
          </div>
        </div>
        <div className="hero-footer">
          <span>Currently exploring</span>
          <p>AI/ML · Software Development · AI Automation · Entrepreneurship</p>
          <a href="#about" aria-label="Scroll to about"><ArrowDownRight /></a>
        </div>
      </section>

      <section className="light-section about-section" id="about">
        <div className="section-inner">
          <SectionLabel index="01">About</SectionLabel>
          <div className="about-layout" data-reveal>
            <h2>A student who likes to <em>build, experiment,</em> and learn by doing.</h2>
            <div className="about-copy">
              <p>I'm <strong>Suriya Prakash S</strong>, a B.Tech Artificial Intelligence & Machine Learning student at R.M.D. Engineering College.</p>
              <p>My interests sit where AI, software, digital marketing, and entrepreneurship meet. Alongside college, I'm a Co-Founder of Thinkable Media and part of the startup environment at Deep Pebble Tech.</p>
              <p>I'm exploring different parts of technology through hackathons, projects, internships, freelance work, and startup experiences—not pretending to have it all figured out.</p>
            </div>
          </div>
          <div className="process-line" data-reveal><span>Build</span><ChevronRight /><span>Experiment</span><ChevronRight /><span>Learn</span><ChevronRight /><span>Improve</span></div>
          <div className="education-row" data-reveal>
            <span className="education-index">EDU</span>
            <div><h3>B.Tech — Artificial Intelligence & Machine Learning</h3><p>R.M.D. Engineering College</p></div>
            <p>2026 — 2029<br />Expected graduation</p>
          </div>
          <dl className="academic-results" aria-label="Academic results" data-reveal>
            <div><dt>10th marks</dt><dd>89.8<span>%</span></dd></div>
            <div><dt>12th marks</dt><dd>85.1<span>%</span></dd></div>
            <div><dt>College CGPA</dt><dd>7.75</dd></div>
          </dl>
        </div>
      </section>

      <section className="dark-section experience-section" id="experience">
        <div className="section-inner">
          <SectionLabel index="02" inverse>Experience</SectionLabel>
          <div className="section-heading-row" data-reveal><h2>Real-world exposure,<br /><span>one step at a time.</span></h2><p>Learning beyond the classroom through agency, startup, and internship environments.</p></div>
          <div className="experience-list">
            {experience.map((item, index) => (
              <article className="experience-item" key={`${item.company}-${item.date}`} data-reveal>
                <span className="experience-number">0{index + 1}</span>
                <div className="experience-title"><h3>{item.role}</h3><p>{item.company} · {item.type}</p></div>
                <div className="experience-detail"><p>{item.description}</p>{item.areas.length > 0 && <div>{item.areas.map((area) => <span key={area}>{area}</span>)}</div>}</div>
                <time>{item.date}</time>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="light-section projects-section" id="projects">
        <div className="section-inner">
          <SectionLabel index="03">Selected work</SectionLabel>
          <div className="projects-heading" data-reveal><h2>Ideas made <span>tangible.</span></h2><p>Projects from the classroom and startup spaces—focused on learning through building.</p></div>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.title} data-reveal>
                <ProjectVisual type={project.visual} />
                <div className="project-meta"><span>{project.number} / {project.category}</span><ExternalLink size={17} /></div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="dark-section skills-section" id="skills">
        <div className="section-inner">
          <SectionLabel index="04" inverse>Skills & tools</SectionLabel>
          <div className="skills-layout">
            <div className="skills-intro" data-reveal><p className="eyebrow">CURRENT TOOLKIT</p><h2>A growing set of ways to <span>think, make,</span> and communicate.</h2><p>Skills gained through coursework, experiments, client work, and learning in public.</p></div>
            <div className="skill-groups">
              {skillGroups.map((group) => (
                <article key={group.title} className="skill-group" data-reveal><span>{group.index}</span><h3>{group.title}</h3><div>{group.items.map((item) => <p key={item}>{item}<ArrowRight size={14} /></p>)}</div></article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="light-section certifications-section" id="certifications">
        <div className="section-inner">
          <SectionLabel index="05">Certificates</SectionLabel>
          <div className="projects-heading" data-reveal>
            <h2>Earned along <span>the way.</span></h2>
            <p>Certificates from symposiums, conferences, competitions, courses, and internships.</p>
          </div>
          <div className="cert-grid">
            {certificates.map((cert, index) => (
              <a className="cert-card" key={cert.title} href={`#cert-${index + 1}`} data-reveal>
                <div className="cert-thumb"><img src={cert.src} alt={`${cert.title} certificate`} loading="lazy" /></div>
                <div className="cert-info">
                  <span>0{index + 1}</span>
                  <div><h3>{cert.title}</h3><p>{cert.issuer}</p></div>
                  <em>{cert.date}</em>
                </div>
              </a>
            ))}
          </div>
        </div>
        {certificates.map((cert, index) => (
          <a className="cert-lightbox" key={cert.title} id={`cert-${index + 1}`} href="#certifications" aria-label={`Close ${cert.title} certificate view`}>
            <span className="cert-lightbox-close" aria-hidden="true"><X size={20} /></span>
            <figure>
              <img src={cert.src} alt={`${cert.title} certificate`} />
              <figcaption><strong>{cert.title}</strong><span>{cert.issuer} · {cert.date}</span></figcaption>
            </figure>
          </a>
        ))}
      </section>

      <section className="light-section achievements-section" id="achievements">
        <div className="section-inner">
          <SectionLabel index="06">Achievements</SectionLabel>
          <div className="achievement-heading" data-reveal><h2>Small wins.<br /><span>Real momentum.</span></h2><Award size={60} strokeWidth={1} /></div>
          <div className="achievement-grid">
            {achievements.map((item, index) => {
              const Icon = item.icon;
              return <article key={item.title} data-reveal><div><span>0{index + 1}</span><Icon size={22} /></div><h3>{item.title}</h3><p>{item.text}</p></article>;
            })}
          </div>
        </div>
      </section>

      <section className="interest-section" aria-labelledby="interests-title">
        <div className="section-inner">
          <div className="interest-heading" data-reveal><p className="eyebrow">BEYOND THE CLASSROOM</p><h2 id="interests-title">Curiosity doesn't clock out.</h2></div>
          <div className="interest-track">
            {interests.map((item, index) => { const Icon = item.icon; return <article key={item.title}><span>0{index + 1}</span><Icon /><h3>{item.title}</h3></article>; })}
          </div>
        </div>
      </section>

      <section className="light-section next-section">
        <div className="section-inner next-layout" data-reveal>
          <div><SectionLabel index="07">Current direction</SectionLabel><h2>What's <span>next?</span></h2></div>
          <div className="next-copy"><p>I'm currently exploring where AI, software, automation, and entrepreneurship can take me.</p><div className="opportunity-list">{["AI/ML Internships", "Software Development", "AI Automation Projects", "Freelance Work", "Startup Opportunities", "Hackathons & Collaborations", "Technology-driven Businesses", "Networking"].map((item) => <span key={item}>{item}</span>)}</div><blockquote>“I'm not trying to have everything figured out yet. I'm focused on building, learning, and finding the direction that fits me best.”</blockquote></div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-orbit" aria-hidden="true" />
        <div className="section-inner contact-inner" data-reveal>
          <p className="eyebrow">HAVE AN IDEA OR OPPORTUNITY?</p>
          <h2>Let's build<br /><span>something.</span></h2>
          <p>Whether you have an interesting project, an internship opportunity, a startup idea, or simply want to connect — I'd love to hear from you.</p>
          <ContactForm />
           <div className="contact-actions"><a className="action-secondary" href={linkedInUrl} target="_blank" rel="noopener noreferrer">Connect on LinkedIn <Linkedin size={16} /></a></div>
        </div>
      </section>

      <footer><a href="#top" className="footer-brand">SURIYA<br /><span>PRAKASH S</span></a><div><p>AI/ML Student · Builder · Co-Founder</p><p>Built with curiosity & caffeine.</p></div><p>© 2026 Suriya Prakash S</p></footer>
    </main>
  );
}
