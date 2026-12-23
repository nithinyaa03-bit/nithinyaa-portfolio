import React, { useEffect, useState } from "react";
import {
  ArrowUpRight, Github, Linkedin, Mail, Download, Menu, X, Code2,
  Layers3, Database, Globe2, Terminal, Sparkles, ExternalLink, MapPin,
  GraduationCap, BriefcaseBusiness, Award, ChevronDown
} from "lucide-react";

const skills = [
  { title: "Languages", icon: Code2, items: ["Java", "JavaScript (ES6+)"] },
  { title: "Frontend", icon: Globe2, items: ["React.js", "HTML5", "CSS3", "Tailwind CSS"] },
  { title: "Backend", icon: Layers3, items: ["Node.js", "Express.js", "REST APIs"] },
  { title: "Databases", icon: Database, items: ["MongoDB", "SQL"] },
  { title: "Tools & Deployment", icon: Terminal, items: ["Git", "GitHub", "VS Code", "Thunder Client", "Vercel", "Render", "WordPress"] },
  { title: "AI Tools", icon: Sparkles, items: ["Claude", "ChatGPT", "LLM basics"] },
];

const experiences = [
  {
    role: "WordPress Development Intern", company: "Accent Technosoft", place: "Coimbatore",
    date: "Dec 2024 — Jan 2025", color: "violet",
    points: [
      "Developed 5+ responsive, cross-browser websites using WordPress, React.js, JavaScript, HTML5, CSS3 and Bootstrap.",
      "Integrated REST APIs and improved page load speed by about 30%; deployed using DNS and Git.",
      "Collaborated with the design team to turn wireframes into accessible interfaces."
    ]
  },
  {
    role: "Python Web Development Intern", company: "Nxtlogic Solutions", place: "Coimbatore",
    date: "Jun 2024 — Jul 2024", color: "cyan",
    points: [
      "Built 3+ single-page apps using React.js and Python REST APIs.",
      "Debugged production web apps, reducing reported UI bugs by 40%; used Git and GitHub for team collaboration."
    ]
  }
];

const education = [
  { degree: "Master of Computer Applications", school: "Periyar University, Salem", detail: "Distance Education · Pursuing", year: "Pursuing" },
  { degree: "Bachelor of Computer Applications", school: "Hindustan College of Arts and Science, Coimbatore", detail: "CGPA 7.9 / 10", year: "2023 — 2026" },
  { degree: "Higher Secondary (12th)", school: "Sri Vidhya Mandhri Higher Secondary School, Namakkal", detail: "97%", year: "2022 — 2023" },
];

const certifications = [
  { title: "WordPress Development Internship", issuer: "Accent Technosoft", date: "February 2025", image: "/certificates/certificate-1.jpg" },
  { title: "Python Web Development Internship", issuer: "Nxtlogic Software Solutions", date: "June 2024", image: "/certificates/certificate-2.jpg" },
  { title: "C for Beginners", issuer: "Great Learning Academy", date: "July 2023", image: "/certificates/certificate-3.jpg" },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("Home");

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          if (entry.target.id) setActive(entry.target.id === "home" ? "Home" : entry.target.id[0].toUpperCase() + entry.target.id.slice(1));
        }
      });
    }, { threshold: 0.16 });
    document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const links = [["Home","home"],["About","about"],["Skills","skills"],["Projects","projects"],["Experience","experience"],["Education","education"],["Contact","contact"]];
  const closeMenu = () => setMenuOpen(false);

  return <div className="site-shell">
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <header className="topbar">
      <a href="#home" className="brand" onClick={closeMenu}><span className="brand-mark">N</span><span>NITHINYAA<span className="brand-dot">.</span></span></a>
      <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
      <nav className={menuOpen ? "nav-links open" : "nav-links"}>
        {links.map(([label,id]) => <a key={id} className={active === label ? "active" : ""} href={`#${id}`} onClick={closeMenu}>{label}</a>)}
        <a className="nav-cta" href="mailto:nithinyaa03@gmail.com">Let's talk <ArrowUpRight size={15}/></a>
      </nav>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy reveal">
          <div className="eyebrow"><span className="status-dot"/> AVAILABLE FOR SOFTWARE ENGINEERING INTERNSHIPS</div>
          <p className="hero-kicker">Hello, I'm</p>
          <h1>Nithinyaa <span>G P</span><i className="hero-spark">✳</i></h1>
          <h2>Building thoughtful<br/><span className="gradient-text">web experiences.</span></h2>
          <p className="hero-description">BCA graduate and MCA student with hands-on web development experience. I enjoy turning ideas into useful, responsive products — and learning something new with every build.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
            <a className="button button-ghost" href="/Nithinyaa_GP_Resume.pdf" download><Download size={17}/> Download resume</a>
          </div>
          <div className="social-row">
            <a href="https://github.com/nithinyaa03-bit" target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a>
            <a href="https://linkedin.com/in/nithinyaa-g-p-61b124316" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a>
            <span><MapPin size={16}/> Tamil Nadu, India</span>
          </div>
        </div>
        <div className="hero-art reveal">
          <div className="orbit orbit-a"/><div className="orbit orbit-b"/>
          <div className="code-window">
            <div className="window-top"><div className="window-dots"><b/><b/><b/></div><span>nithinyaa.dev / intro.jsx</span><span className="window-lock">✦</span></div>
            <div className="code-content">
              <div className="code-line"><span className="ln">01</span><span><em>const</em> developer = {"{"}</span></div>
              <div className="code-line indent"><span className="ln">02</span><span>name: <strong>'Nithinyaa G P'</strong>,</span></div>
              <div className="code-line indent"><span className="ln">03</span><span>focus: <strong>'Full-stack web'</strong>,</span></div>
              <div className="code-line indent"><span className="ln">04</span><span>curiosity: <strong>'Always growing'</strong>,</span></div>
              <div className="code-line indent"><span className="ln">05</span><span>build: <em>true</em></span></div>
              <div className="code-line"><span className="ln">06</span><span>{"};"}</span></div>
              <div className="code-line blank"><span className="ln">07</span></div>
              <div className="code-line"><span className="ln">08</span><span><i>/* Let's create something useful. */</i></span></div>
              <div className="cursor-line"><span className="ln">09</span><span className="cursor"/></div>
            </div>
            <div className="window-footer"><span><span className="tiny-green"/> JavaScript</span><span>UTF-8&nbsp;&nbsp; • &nbsp;&nbsp;Ready to build</span></div>
          </div>
          <div className="floating-chip chip-react"><span>⚛</span> React.js</div>
          <div className="floating-chip chip-java"><span>♨</span> Java</div>
          <div className="floating-chip chip-mongo"><span>◈</span> MongoDB</div>
          <div className="hero-orb"><span>NG</span></div>
        </div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ChevronDown size={16}/></a>
      </section>

      <section className="section-wrap about-section" id="about">
        <div className="section-heading reveal"><span className="section-index">01 / ABOUT</span><h2>A little about <span className="gradient-text">me.</span></h2></div>
        <div className="about-grid">
          <div className="about-text reveal"><p className="lead">Curious mind. Practical builder. <span className="text-violet">Always learning.</span></p><p>I'm a BCA graduate currently pursuing my Master of Computer Applications through distance education. My experience includes two web development internships and building a full-stack Library Management System.</p><p>I use tools like Claude and ChatGPT to support coding, debugging and code review, while strengthening my own problem-solving and development skills.</p><a className="text-link" href="mailto:nithinyaa03@gmail.com">Get in touch <ArrowUpRight size={16}/></a></div>
          <div className="stats-grid reveal">
            <div className="stat-card"><strong>2<span>+</span></strong><small>Internship experiences</small></div>
            <div className="stat-card"><strong>100<span>+</span></strong><small>Student records handled</small></div>
            <div className="stat-card"><strong>10<span>+</span></strong><small>REST APIs designed</small></div>
            <div className="stat-card"><strong>3<span>+</span></strong><small>Certifications earned</small></div>
          </div>
        </div>
      </section>

      <section className="section-wrap skills-section" id="skills">
        <div className="section-heading reveal"><span className="section-index">02 / TOOLKIT</span><h2>Skills I <span className="gradient-text">work with.</span></h2><p>Technologies and tools I've used across projects and internships.</p></div>
        <div className="skills-grid">{skills.map((group,i) => <article className="skill-card reveal" key={group.title}><div className="skill-card-top"><span className="skill-icon"><group.icon size={19}/></span><span className="skill-number">0{i+1}</span></div><h3>{group.title}</h3><div className="tag-list">{group.items.map(item=><span className="tag" key={item}>{item}</span>)}</div></article>)}</div>
      </section>

      <section className="section-wrap projects-section" id="projects">
        <div className="section-heading reveal"><span className="section-index">03 / SELECTED WORK</span><h2>Things I've <span className="gradient-text">built.</span></h2><p>A project focused on making everyday workflows simpler.</p></div>
        <article className="project-card reveal">
          <div className="project-visual"><div className="dashboard-mock">
            <div className="mock-sidebar"><div className="mock-logo">L<span>.</span></div><div className="mock-side-active"/> <div/><div/><div/><div/></div>
            <div className="mock-main"><div className="mock-topline"><span>Library dashboard</span><b>•••</b></div><div className="mock-welcome">Good morning, Admin 👋</div><div className="mock-sub">Here's what's happening in your library.</div><div className="mock-metrics"><div><small>Total books</small><b>1,240</b><i/></div><div><small>Students</small><b>100+</b><i/></div><div><small>Issued</small><b>86</b><i/></div></div><div className="mock-chart"><div className="chart-title">Borrowing activity <span>Last 7 days</span></div><div className="bars">{[34,56,43,78,52,90,66,48,74,60,84,42].map((v,i)=><i key={i} style={{height:`${v}%`}}/>)}</div></div></div>
          </div><div className="visual-label">LIBRARY MANAGEMENT SYSTEM <span>UI CONCEPT</span></div></div>
          <div className="project-info"><span className="project-type">FULL-STACK WEB APPLICATION</span><h3>Library Management<br/>System</h3><p>Designed and developed a system to track book issues and returns, manage student records and support library staff with a responsive dashboard and report generation.</p><ul className="project-highlights"><li><span>↗</span> Handles 100+ student records</li><li><span>↗</span> 10+ REST APIs with role-based admin authentication</li><li><span>↗</span> Reduced manual work by about 70%</li><li><span>↗</span> Followed SDLC through deployment</li></ul><div className="tag-list project-tags">{["React.js","Node.js","Express.js","MongoDB","Tailwind CSS"].map(t=><span className="tag" key={t}>{t}</span>)}</div><div className="project-actions"><a className="text-link" href="https://github.com/nithinyaa03-bit" target="_blank" rel="noreferrer">GitHub profile <ArrowUpRight size={16}/></a></div></div>
        </article>
      </section>

      <section className="section-wrap experience-section" id="experience">
        <div className="section-heading reveal"><span className="section-index">04 / EXPERIENCE</span><h2>Where I've <span className="gradient-text">grown.</span></h2></div>
        <div className="timeline">{experiences.map((job,i)=><article className="timeline-item reveal" key={job.company}><div className={`timeline-marker ${job.color}`}><BriefcaseBusiness size={17}/></div><div className="experience-card"><div className="experience-top"><div><span className="experience-date">{job.date}</span><h3>{job.role}</h3><p className="company-line">{job.company} <span>· {job.place}</span></p></div><span className="experience-count">0{i+1}</span></div><ul>{job.points.map(point=><li key={point}>{point}</li>)}</ul></div></article>)}</div>
      </section>

      <section className="section-wrap education-section" id="education">
        <div className="section-heading reveal"><span className="section-index">05 / EDUCATION</span><h2>The learning <span className="gradient-text">journey.</span></h2></div>
        <div className="education-list">{education.map((item,i)=><article className="education-card reveal" key={item.degree}><div className="edu-icon"><GraduationCap size={20}/></div><div className="edu-copy"><h3>{item.degree}</h3><p>{item.school}</p><span>{item.detail}</span></div><div className="edu-year">{item.year}</div></article>)}</div>
        <div className="cert-block reveal"><div className="cert-heading"><Award size={18}/><h3>Certificates & Internships</h3></div><p className="cert-intro">A few certificates I've earned along my learning journey. Select any image to view it full size.</p><div className="cert-grid">{certifications.map(c=><article className="cert-item" key={c.title}><a className="cert-image-link" href={c.image} target="_blank" rel="noreferrer" aria-label={`View ${c.title} certificate`}><img src={c.image} alt={`${c.title} certificate issued by ${c.issuer}`} loading="lazy"/><span className="cert-view">View certificate <ExternalLink size={13}/></span></a><div className="cert-details"><span>{c.date}</span><b>{c.title}</b><small>{c.issuer}</small></div></article>)}</div></div>
      </section>

      <section className="contact-section" id="contact"><div className="section-wrap contact-inner reveal"><span className="section-index">06 / CONTACT</span><div className="contact-decoration">✳</div><h2>Have an idea?<br/><span className="gradient-text">Let's build it.</span></h2><p>I'm looking for opportunities to learn, contribute and build real-world software. I'd love to hear from you.</p><a className="button button-primary contact-button" href="mailto:nithinyaa03@gmail.com">Say hello <ArrowUpRight size={18}/></a><div className="contact-links"><a href="mailto:nithinyaa03@gmail.com"><Mail size={16}/> nithinyaa03@gmail.com</a><a href="https://linkedin.com/in/nithinyaa-g-p-61b124316" target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn</a><a href="https://github.com/nithinyaa03-bit" target="_blank" rel="noreferrer"><Github size={16}/> GitHub</a></div></div></section>
    </main>
    <footer className="footer"><a href="#home" className="brand"><span className="brand-mark">N</span><span>NITHINYAA<span className="brand-dot">.</span></span></a><span>Designed & built with curiosity.</span><a href="#home" className="back-top">BACK TO TOP ↑</a></footer>
  </div>;
}
export default App;