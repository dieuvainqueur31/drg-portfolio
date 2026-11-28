import React from 'react';
import { useState } from 'react';
import { ArrowDown, ArrowUpRight, Code2, Github, Linkedin, Mail, Menu, ShieldCheck, Network, Database, X } from 'lucide-react';

const projects = [
  {
    number: '01', type: 'Full-stack application', title: 'Humanitarian Reporting Platform',
    description: 'A reporting workflow designed to help field teams submit information and support verification and administration.',
    stack: ['Spring Boot', 'React', 'PostgreSQL', 'Vercel + Render'],
    status: 'In development', link: ''
  },
  {
    number: '02', type: 'Digital records / public services', title: 'Land Registry Management',
    description: 'A concept for managing property records and ownership workflows, with a focus on traceability and data integrity.',
    stack: ['Java', 'Spring Boot', 'Hyperledger Fabric'],
    status: 'Prototype / learning project', link: ''
  },
  {
    number: '03', type: 'Agriculture technology', title: 'Agricultural Production Monitoring',
    description: 'A farm information system concept for tracking production, crops, livestock and operational data.',
    stack: ['Spring Boot', 'React', 'TypeScript', 'Database design'],
    status: 'Academic project', link: ''
  },
  {
    number: '04', type: 'Cybersecurity practice', title: 'Cybersecurity Home Lab',
    description: 'A learning environment for practicing Linux administration, network analysis and defensive security fundamentals.',
    stack: ['Ubuntu', 'Kali Linux', 'VirtualBox', 'Wazuh'],
    status: 'Ongoing learning', link: ''
  }
];

const skills = [
  { icon: Code2, title: 'Software development', items: 'Java · Spring Boot · REST APIs · React fundamentals · TypeScript fundamentals' },
  { icon: Network, title: 'Networks & systems', items: 'TCP/IP · VLANs · Network troubleshooting · Linux · Windows Server' },
  { icon: ShieldCheck, title: 'Cybersecurity', items: 'Security fundamentals · Network hardening · ACLs · VPN/IPsec · Integrity checks' },
  { icon: Database, title: 'Data & operations', items: 'MySQL · PostgreSQL · IT inventory · Excel records · Technical support' }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  return <div className="site-shell">
    <header className="topbar">
      <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">RN</span><span>Riziki Ngama<span className="brand-muted"> / Portfolio</span></span></a>
      <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
        {['About', 'Skills', 'Projects', 'Experience', 'Contact'].map(item => <a key={item} href={'#'+item.toLowerCase()} onClick={closeMenu}>{item}</a>)}
        <a className="nav-cta" href="#contact" onClick={closeMenu}>Let’s talk <ArrowUpRight size={16}/></a>
      </nav>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse"></span> IT professional · Software developer</div>
          <h1>Building useful<br/><em>digital solutions.</em></h1>
          <p className="hero-lead">I’m Riziki, an Information Technology graduate focused on software development, networks, systems and cybersecurity. I enjoy turning practical problems into reliable, maintainable technology.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
            <a className="button button-quiet" href="#contact">Get in touch <Mail size={16}/></a>
          </div>
          <div className="hero-meta"><span>Based in the DRC</span><span className="meta-dot">·</span><span>Available for opportunities</span></div>
        </div>
        <div className="hero-visual" aria-label="Decorative technology illustration">
          <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div>
          <div className="visual-core"><span className="core-symbol">&lt;/&gt;</span><span className="core-caption">ideas → systems</span></div>
          <div className="float-card card-code"><span className="card-label">BUILD</span><code>API · Apps · Tools</code></div>
          <div className="float-card card-sec"><ShieldCheck size={18}/><span>Secure by design</span></div>
          <div className="visual-note">Curiosity, consistency<br/>and practical impact.</div>
        </div>
      </section>

      <section className="intro-strip"><div className="section-wrap strip-inner"><span>FOCUS AREAS</span><p>Software engineering <b>·</b> IT operations <b>·</b> Network security <b>·</b> Digital transformation</p></div></section>

      <section className="section-wrap section-block" id="about">
        <div className="section-kicker">01 / ABOUT</div>
        <div className="about-grid"><h2>Technology should<br/>solve <em>real problems.</em></h2><div className="about-text"><p>I hold a Bachelor’s degree in Information Technology, specializing in Network and Communication Systems, from Adventist University of Central Africa (AUCA), completed in November 2025.</p><p>My experience combines backend development, hands-on IT support, equipment and inventory operations, and practical networking. I’m especially interested in secure digital infrastructure and technology that supports communities and sustainable development.</p><div className="quick-facts"><div><strong>2025</strong><span>IT graduate</span></div><div><strong>Java + Spring</strong><span>Backend focus</span></div><div><strong>DRC</strong><span>Based in</span></div></div></div></div>
      </section>

      <section className="section-wrap section-block skills-section" id="skills">
        <div className="section-kicker">02 / CAPABILITIES</div><div className="section-heading"><h2>Tools I use to <em>make things work.</em></h2><p>A practical foundation across development, infrastructure and support.</p></div>
        <div className="skills-grid">{skills.map(({icon: Icon,title,items})=><article className="skill-card" key={title}><div className="skill-icon"><Icon size={20}/></div><h3>{title}</h3><p>{items}</p></article>)}</div>
      </section>

      <section className="section-wrap section-block projects-section" id="projects">
        <div className="section-kicker">03 / SELECTED WORK</div><div className="section-heading"><h2>Projects with a <em>purpose.</em></h2><p>Selected builds and technical explorations. Some are prototypes or ongoing projects.</p></div>
        <div className="projects-grid">{projects.map(p=><article className="project-card" key={p.number}><div className="project-top"><span>{p.number} / {p.type}</span><span className="project-arrow"><ArrowUpRight size={18}/></span></div><h3>{p.title}</h3><p className="project-desc">{p.description}</p><div className="tag-list">{p.stack.map(tag=><span key={tag}>{tag}</span>)}</div><div className="project-bottom"><span className="status-dot"></span>{p.status}</div></article>)}</div>
      </section>

      <section className="section-wrap section-block experience-section" id="experience">
        <div className="section-kicker">04 / EXPERIENCE</div><div className="section-heading"><h2>Learning by <em>doing.</em></h2></div>
        <div className="timeline">
          <article className="timeline-item"><span className="timeline-date">2025 — Present</span><div><h3>IT Sales Agent & Stock Operations Manager</h3><p className="timeline-company">Eben Technology · Bukavu, DRC</p><p>Support customers with IT equipment and basic technical guidance; maintain stock records, track equipment movements, verify deliveries and check device functionality.</p></div></article>
          <article className="timeline-item"><span className="timeline-date">2025</span><div><h3>Backend Developer Intern</h3><p className="timeline-company">Diolichat · Rwanda</p><p>Contributed to backend development work and strengthened practical software engineering skills in a professional team environment.</p></div></article>
          <article className="timeline-item"><span className="timeline-date">2024 — Present</span><div><h3>Freelance Backend Developer</h3><p className="timeline-company">Independent</p><p>Develop web and desktop applications, build REST APIs, integrate relational databases, and support testing, troubleshooting and maintenance.</p></div></article>
        </div>
      </section>

      <section className="contact-section" id="contact"><div className="section-wrap contact-inner"><div><div className="section-kicker">05 / CONTACT</div><h2>Have a challenge<br/>in mind? <em>Let’s connect.</em></h2><p>Open to IT, software development, cybersecurity and technology-for-good opportunities.</p></div><div className="contact-actions"><a className="button button-primary" href="mailto:drgriziki@gmail.com">Email me <Mail size={17}/></a><div className="social-links"><a href="https://github.com/dieuvainqueur31" target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a></div></div></div></section>
    </main>
    <footer className="footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">RN</span><span>Riziki Ngama</span></a><span>© {new Date().getFullYear()} · Built with purpose.</span><a href="#home" className="back-top">Back to top ↑</a></footer>
  </div>;
}
export default App;
