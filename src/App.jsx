import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  AtSign,
  BookOpen,
  Check,
  ChevronRight,
  Command,
  Cpu,
  ExternalLink,
  Github,
  Globe2,
  Instagram,
  Layers3,
  Menu,
  Network,
  RadioTower,
  Server,
  ShieldCheck,
  Workflow,
  X,
} from 'lucide-react';

const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/blackhiden', Icon: Github },
  { label: 'Facebook', href: 'https://facebook.com/blackhiden', Icon: Globe2 },
  { label: 'Instagram', href: 'https://instagram.com/blackhiden', Icon: Instagram },
  { label: 'Threads', href: 'https://threads.com/blackhiden', Icon: AtSign },
  { label: 'Blog', href: 'https://blackhiden.blogspot.com', Icon: BookOpen },
];

const projects = [
  {
    id: 'openvpn-script',
    title: 'OpenVPN Script',
    eyebrow: 'PUBLIC REPOSITORY',
    category: 'Infrastructure',
    status: 'Public project',
    description:
      'A collection of shell scripts for deploying an OpenVPN instance and managing client operations: create, list, activate, and inspect status.',
    stack: ['Shell', 'OpenVPN', 'Linux'],
    href: 'https://gitlab.com/blackhiden/openvpn-script',
    Icon: ShieldCheck,
    visual: 'vpn',
  },
  {
    id: 'cpa-usage-keeper',
    title: 'CPA Usage Keeper',
    eyebrow: 'PUBLIC REPOSITORY',
    category: 'Applications',
    status: 'Public project',
    description:
      'A standalone usage tracker for CLIProxyAPI, with SQLite persistence and a built-in dashboard for keeping an eye on API consumption.',
    stack: ['Go', 'SQLite', 'Dashboard'],
    href: 'https://github.com/blackhiden/cpa-usage-keeper',
    Icon: Workflow,
    visual: 'usage',
  },
  {
    id: 'headscale-lab',
    title: 'Self-hosted Mesh VPN',
    eyebrow: 'HOMELAB / UPSTREAM FORKS',
    category: 'Infrastructure',
    status: 'Homelab',
    description:
      'A personal network built around Headscale and Headplane, exploring self-hosted coordination, private connectivity, and operational control.',
    stack: ['Headscale', 'Headplane', 'WireGuard', 'Caddy'],
    href: 'https://github.com/blackhiden/headscale',
    secondaryHref: 'https://github.com/blackhiden/headplane',
    secondaryLabel: 'Headplane fork',
    Icon: Network,
    visual: 'mesh',
  },
  {
    id: 'jember-data',
    title: 'Jember All-in-one Data',
    eyebrow: 'PLATFORM ARCHITECTURE',
    category: 'Data systems',
    status: 'In design',
    description:
      'A municipal data platform concept for periodic OPD uploads, shared analytical datasets, and cross-domain insights, with privacy-aware citizen identifiers.',
    stack: ['Vue', 'Laravel', 'MySQL', 'ETL / ELT'],
    href: null,
    Icon: Layers3,
    visual: 'data',
  },
  {
    id: 'school-attendance',
    title: 'RFID School Attendance',
    eyebrow: 'EDGE SYSTEM DESIGN',
    category: 'Applications',
    status: 'Architecture',
    description:
      'A distributed attendance system connecting RFID readers, Armbian display nodes, local building relays, and a central application for students and parents.',
    stack: ['Python', 'MySQL', 'Redis', 'Armbian', 'RFID'],
    href: null,
    Icon: RadioTower,
    visual: 'rfid',
  },
  {
    id: 'nginx-observability',
    title: 'Nginx Observability',
    eyebrow: 'HOMELAB / OPERATIONS',
    category: 'Infrastructure',
    status: 'Implementation notes',
    description:
      'A multi-vhost logging and monitoring setup using structured Nginx access logs, Grafana Alloy, Loki, and dashboards for request-level analysis.',
    stack: ['Nginx', 'Alloy', 'Loki', 'Grafana'],
    href: null,
    Icon: Server,
    visual: 'observability',
  },
  {
    id: 'nftables-nginx',
    title: 'Nginx + nftables Security',
    eyebrow: 'SECURITY TOOLING DESIGN',
    category: 'Infrastructure',
    status: 'In design',
    description:
      'A planned traffic-filtering tool that connects Nginx signals to nftables decisions, with a near-real-time CLI and a Web UI from the first release.',
    stack: ['Go / Rust evaluation', 'nftables', 'Nginx', 'Web UI'],
    href: null,
    Icon: ShieldCheck,
    visual: 'firewall',
  },
  {
    id: 'infra-manager',
    title: 'Infrastructure Manager',
    eyebrow: 'APPLICATION DESIGN',
    category: 'Applications',
    status: 'Architecture',
    description:
      'A management application concept for services, engines, and deployment configuration, designed around a relational data model and operational clarity.',
    stack: ['Django', 'MySQL', 'SQLite', 'Bootstrap'],
    href: null,
    Icon: Cpu,
    visual: 'manager',
  },
];

const focusAreas = [
  {
    number: '01',
    title: 'Application engineering',
    copy: 'Designing practical web applications, APIs, background jobs, and the data structures underneath them.',
    tags: ['React', 'Vue', 'Laravel', 'Django', 'Python', 'Go'],
    Icon: Command,
  },
  {
    number: '02',
    title: 'Infrastructure & networking',
    copy: 'Working close to the metal: Linux services, VPNs, reverse proxies, routing, observability, and deployment.',
    tags: ['Linux', 'MikroTik', 'OpenVPN', 'Headscale', 'Nginx', 'Docker'],
    Icon: Network,
  },
  {
    number: '03',
    title: 'Data & system design',
    copy: 'Thinking about schemas, ingestion pipelines, privacy boundaries, asynchronous workloads, and maintainable system architecture.',
    tags: ['MySQL', 'PostgreSQL', 'Redis', 'ETL / ELT', 'Loki'],
    Icon: Workflow,
  },
];

const toolbox = [
  { group: 'LANGUAGES & FRAMEWORKS', items: ['Python', 'Go', 'PHP / Laravel', 'JavaScript', 'React', 'Vue', 'Django'] },
  { group: 'DATA & STORAGE', items: ['MySQL', 'PostgreSQL', 'SQLite', 'Redis', 'Elasticsearch'] },
  { group: 'INFRASTRUCTURE', items: ['Linux', 'MikroTik', 'OpenVPN', 'Headscale', 'Docker', 'Nginx', 'nftables'] },
  { group: 'OBSERVABILITY & WORKFLOW', items: ['Grafana', 'Loki', 'Grafana Alloy', 'Git', 'Bash', 'CLI tooling'] },
];

const writing = [
  {
    date: '03 JAN 2026',
    type: 'VPS REVIEW',
    title: 'Dedirock: Murah, Kenceng tapi Harus Sadar Diri',
    description: 'A hands-on look at a low-cost VPS offer and the trade-offs behind the headline price.',
    href: 'https://blackhiden.blogspot.com/2026/01/dedirock-murah-kenceng-tapi-harus-sadar-diri.html',
  },
  {
    date: '05 SEP 2025',
    type: 'PYTHON',
    title: '__init__.py? Untuk Apa?',
    description: 'A practical explanation of the often-overlooked Python package initializer.',
    href: 'https://blackhiden.blogspot.com/2025/09/initpy-untuk-apa.html',
  },
  {
    date: '15 JUN 2025',
    type: 'HARDWARE',
    title: 'Kenapa SSD Tidak Cocok untuk Penyimpanan Jangka Panjang?',
    description: 'Notes on the difference between fast everyday storage and long-term archival storage.',
    href: 'https://blackhiden.blogspot.com/2025/06/kenapa-ssd-tidak-cocok-untuk-penyimpanan-jangka-panjang.html',
  },
];

const filters = ['All', 'Applications', 'Infrastructure', 'Data systems'];
const navItems = [
  ['about', 'About'],
  ['focus', 'Focus'],
  ['work', 'Work'],
  ['writing', 'Writing'],
  ['contact', 'Contact'],
];

function ProjectVisual({ type, Icon }) {
  return (
    <div className={`project-visual visual-${type}`} aria-hidden="true">
      <div className="visual-grid" />
      <div className="visual-orbit orbit-one" />
      <div className="visual-orbit orbit-two" />
      <div className="visual-center"><Icon size={27} strokeWidth={1.45} /></div>
      <span className="visual-code code-a">{type === 'vpn' ? 'tun0' : type === 'data' ? 'ETL / ELT' : '01'}</span>
      <span className="visual-code code-b">{type === 'mesh' ? '100.x.x.x' : type === 'rfid' ? 'RFID → API' : type === 'observability' ? 'logs → metrics' : 'SYSTEM / OK'}</span>
    </div>
  );
}

function SocialLink({ item, compact = false }) {
  const { Icon } = item;
  return (
    <a className={compact ? 'social-link compact' : 'social-link'} href={item.href} target="_blank" rel="noreferrer" aria-label={item.label}>
      <Icon size={compact ? 16 : 17} strokeWidth={1.7} />
      {!compact && <span>{item.label}</span>}
      {!compact && <ArrowUpRight size={13} className="social-arrow" />}
    </a>
  );
}

function App() {
  const [activeSection, setActiveSection] = useState('about');
  const [filter, setFilter] = useState('All');
  const [menuOpen, setMenuOpen] = useState(false);
  const [clock, setClock] = useState('');
  const [copied, setCopied] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const visibleProjects = useMemo(
    () => filter === 'All' ? projects : projects.filter((project) => project.category === filter),
    [filter],
  );

  useEffect(() => {
    const updateClock = () => {
      setClock(new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Jakarta', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false,
      }).format(new Date()));
    };
    updateClock();
    const timer = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const updateProgress = () => {
      const range = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(range > 0 ? window.scrollY / range : 0);
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  useEffect(() => {
    const nodes = navItems
      .map(([id]) => document.getElementById(id))
      .filter(Boolean);
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visible[0]) setActiveSection(visible[0].target.id);
    }, { rootMargin: '-25% 0px -58% 0px', threshold: [0, 0.1, 0.35, 0.6] });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const goTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleCopyHandle = async () => {
    try {
      await navigator.clipboard.writeText('blackhiden');
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="site-shell">
      <div className="top-progress" style={{ transform: `scaleX(${scrollProgress})` }} />
      <header className="site-header">
        <div className="nav-wrap container">
          <a className="brand" href="#top" onClick={(event) => { event.preventDefault(); goTo('top'); }}>
            <span className="brand-mark">DL<span>.</span></span>
            <span className="brand-name">DENNY LASTPASTE</span>
          </a>
          <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
            {navItems.map(([id, label]) => (
              <button key={id} className={activeSection === id ? 'nav-item active' : 'nav-item'} onClick={() => goTo(id)}>
                <span className="nav-index">0{navItems.findIndex((item) => item[0] === id) + 1}</span>{label}
              </button>
            ))}
            <a className="nav-cta" href="https://github.com/blackhiden" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} /></a>
          </nav>
          <button className="mobile-menu" onClick={() => setMenuOpen((value) => !value)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}>
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero-section section-pad">
          <div className="container hero-grid">
            <div className="hero-copy reveal">
              <div className="eyebrow"><span className="eyebrow-line" /> SOFTWARE DEVELOPER <span className="eyebrow-dot">/</span> INFRASTRUCTURE ENTHUSIAST</div>
              <h1>Building things<br />that <span className="accent-word">work.</span></h1>
              <p className="hero-lede">I'm <strong>Denny Lastpaste</strong>. I work across software, infrastructure, and data systems, turning messy requirements into useful, maintainable tools.</p>
              <div className="hero-actions">
                <button className="button button-primary" onClick={() => goTo('work')}>Explore my work <ArrowUpRight size={16} /></button>
                <button className="button button-ghost" onClick={() => goTo('contact')}>Get in touch <ArrowRight size={15} /></button>
              </div>
              <div className="hero-meta">
                <span><span className="status-pulse" /> BASED IN JEMBER, INDONESIA</span>
                <span className="meta-divider" />
                <span>UTC+07:00 <b>{clock || '--:--:--'}</b></span>
              </div>
            </div>

            <div className="hero-art reveal reveal-delay" aria-label="Developer terminal illustration">
              <div className="art-backdrop" />
              <div className="terminal-window">
                <div className="terminal-topbar">
                  <div className="window-dots"><i /><i /><i /></div>
                  <span>denny@workstation: ~</span>
                  <span className="terminal-lock"><ShieldCheck size={13} /> local</span>
                </div>
                <div className="terminal-body">
                  <div className="terminal-line"><span className="terminal-prompt">$</span> whoami</div>
                  <div className="terminal-output name-output">denny-lastpaste</div>
                  <div className="terminal-line spacer-line"><span className="terminal-prompt">$</span> cat focus.json</div>
                  <div className="terminal-json"><span className="json-brace">{'{'}</span>
                    <div><span className="json-key">"build"</span>: <span className="json-value">"software & systems"</span>,</div>
                    <div><span className="json-key">"interests"</span>: [</div>
                    <div className="json-indent"><span className="json-value">"backend engineering"</span>,</div>
                    <div className="json-indent"><span className="json-value">"linux & networking"</span>,</div>
                    <div className="json-indent"><span className="json-value">"data architecture"</span></div>
                    <div>],</div>
                    <div><span className="json-key">"location"</span>: <span className="json-value">"Jember, ID"</span></div>
                    <span className="json-brace">{' }'}</span>
                  </div>
                  <div className="terminal-line last-line"><span className="terminal-prompt">$</span> <span className="terminal-cursor" /></div>
                </div>
                <div className="terminal-bottom"><span><span className="terminal-green" /> all systems nominal</span><span>UTF-8 <span className="terminal-separator">/</span> zsh</span></div>
              </div>
              <div className="art-label label-top"><span className="label-cross">+</span> SYSTEMS THINKING</div>
              <div className="art-label label-bottom">THOUGHTFUL BY DESIGN <span className="label-cross">+</span></div>
              <div className="art-coordinate">08°10' S<br />113°42' E</div>
            </div>
          </div>
          <div className="container hero-foot">
            <span>SCROLL TO EXPLORE</span>
            <button onClick={() => goTo('about')} aria-label="Scroll to about section"><ArrowDown size={16} /></button>
            <span className="hero-foot-line" />
            <span className="hero-foot-right">INDEPENDENTLY CURIOUS. PRACTICALLY MINDED.</span>
          </div>
        </section>

        <section className="about-section section-pad" id="about">
          <div className="container section-layout">
            <div className="section-heading">
              <span className="section-kicker">01 / ABOUT</span>
              <h2>A little context.<br /><span className="muted-heading">A lot of curiosity.</span></h2>
            </div>
            <div className="about-content">
              <p className="about-intro">I’m a developer with a practical interest in how software meets infrastructure. I like understanding the whole path: from a database schema and an API to the Linux service, network, and logs keeping everything alive.</p>
              <p className="body-copy">My technical interests are broad, but they tend to orbit the same question: how do we make systems simpler to operate, easier to understand, and more dependable? Sometimes that means building an application. Sometimes it means tracing a network packet or redesigning a data pipeline.</p>
              <div className="facts-grid">
                <div className="fact-item"><span className="fact-value">2008<span className="fact-plus">*</span></span><span className="fact-label">THE BLOGGING TRAIL BEGINS</span></div>
                <div className="fact-item"><span className="fact-value">MTCNA</span><span className="fact-label">MIKROTIK CERTIFICATION</span></div>
                <div className="fact-item"><span className="fact-value">S1</span><span className="fact-label">INFORMATICS · UM JEMBER</span></div>
              </div>
              <p className="fact-note">* Approximate start year based on the personal history published on my blog.</p>
              <div className="education-line"><div className="education-icon"><BookOpen size={18} /></div><div><span className="small-label">EDUCATION</span><strong>Universitas Muhammadiyah Jember</strong><p>Bachelor’s degree in Informatics · Thesis focused on Kubernetes technology.</p></div><span className="education-arrow"><ArrowUpRight size={17} /></span></div>
            </div>
          </div>
        </section>

        <section className="focus-section section-pad" id="focus">
          <div className="container">
            <div className="section-topline"><span className="section-kicker">02 / WHAT I DO</span><span className="section-aside">THREE THREADS, ONE TOOLBOX</span></div>
            <div className="section-title-row"><h2>Where I spend<br /><span className="muted-heading">my attention.</span></h2><p>Not separate silos. More like connected layers of the same system.</p></div>
            <div className="focus-grid">
              {focusAreas.map(({ number, title, copy, tags, Icon }) => (
                <article className="focus-card" key={number}>
                  <div className="focus-card-top"><span>{number} /</span><Icon size={22} strokeWidth={1.5} /></div>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                  <div className="tag-list">{tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="work-section section-pad" id="work">
          <div className="container">
            <div className="section-topline"><span className="section-kicker">03 / SELECTED WORK</span><a className="text-link" href="https://github.com/blackhiden" target="_blank" rel="noreferrer">Browse GitHub <ArrowUpRight size={14} /></a></div>
            <div className="section-title-row work-title-row"><h2>Things I build,<br /><span className="muted-heading">break, and improve.</span></h2><p>A mix of public repositories, homelab work, and system designs. Each card is labelled by its current level of maturity.</p></div>
            <div className="project-toolbar">
              <div className="filter-group" role="group" aria-label="Filter projects">
                {filters.map((item) => <button key={item} className={filter === item ? 'filter-button selected' : 'filter-button'} onClick={() => setFilter(item)}>{item}<span>{item === 'All' ? projects.length : projects.filter((project) => project.category === item).length}</span></button>)}
              </div>
              <span className="project-count">SHOWING {String(visibleProjects.length).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span>
            </div>
            <div className="project-grid">
              {visibleProjects.map((project, index) => {
                const { Icon } = project;
                return (
                  <article className="project-card" key={project.id} style={{ '--card-index': index }}>
                    <ProjectVisual type={project.visual} Icon={Icon} />
                    <div className="project-card-content">
                      <div className="project-overline"><span>{project.eyebrow}</span><span className="project-status">{project.status}</span></div>
                      <h3>{project.title}</h3>
                      <p>{project.description}</p>
                      <div className="project-tags">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
                      <div className="project-card-footer">
                        {project.href ? <a href={project.href} target="_blank" rel="noreferrer">View project<span className="sr-only"> — {project.title}</span> <ArrowUpRight size={14} /></a> : <span className="no-public-link">Architecture notes</span>}
                        {project.secondaryHref && <a className="secondary-project-link" href={project.secondaryHref} target="_blank" rel="noreferrer">{project.secondaryLabel} <ExternalLink size={12} /></a>}
                        <span className="project-index">0{projects.findIndex((item) => item.id === project.id) + 1}</span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
            <p className="project-disclaimer"><span className="disclaimer-mark">i</span> Public repositories may include upstream forks. Concepts and architecture work are labelled separately and are not presented as released products.</p>
          </div>
        </section>

        <section className="toolbox-section section-pad">
          <div className="container toolbox-layout">
            <div className="toolbox-intro"><span className="section-kicker">04 / TOOLBOX</span><h2>The tools are<br /><span className="muted-heading">not the point.</span></h2><p>Technology is a means to solve the problem in front of me. This is the toolkit I have worked with, evaluated, or used across projects.</p><div className="toolbox-terminal"><span className="terminal-prompt">$</span> ls /usr/bin | grep useful<span className="terminal-cursor" /></div></div>
            <div className="toolbox-groups">
              {toolbox.map((group, index) => <div className="toolbox-group" key={group.group}><div className="toolbox-group-head"><span>0{index + 1}</span><h3>{group.group}</h3></div><div className="toolbox-items">{group.items.map((item) => <span key={item}>{item}</span>)}</div></div>)}
            </div>
          </div>
        </section>

        <section className="writing-section section-pad" id="writing">
          <div className="container">
            <div className="section-topline"><span className="section-kicker">05 / NOTES FROM THE BLOG</span><a className="text-link" href="https://blackhiden.blogspot.com" target="_blank" rel="noreferrer">All articles <ArrowUpRight size={14} /></a></div>
            <div className="section-title-row writing-title-row"><h2>Things worth<br /><span className="muted-heading">writing down.</span></h2><p>I started blogging to keep a record of things I learn, notice, and don't want to forget. The topics tend to follow whatever I’m curious about.</p></div>
            <div className="writing-list">
              {writing.map((article, index) => <a className="writing-row" key={article.title} href={article.href} target="_blank" rel="noreferrer"><span className="writing-number">0{index + 1}</span><span className="writing-date">{article.date}</span><div className="writing-main"><span className="writing-type">{article.type}</span><h3>{article.title}</h3><p>{article.description}</p></div><ArrowUpRight className="writing-arrow" size={18} /></a>)}
            </div>
          </div>
        </section>

        <section className="contact-section section-pad" id="contact">
          <div className="container contact-container">
            <div className="contact-topline"><span className="section-kicker">06 / CONTACT</span><span className="contact-coordinate">JEMBER, EAST JAVA · INDONESIA</span></div>
            <div className="contact-main"><div><span className="contact-pretitle">HAVE A SYSTEM TO FIGURE OUT?</span><h2>Let's make<br /><span className="accent-word">it work.</span></h2></div><div className="contact-copy"><p>For software, infrastructure, data, or a technical problem that needs a careful second look, find me on the platforms below.</p><button className="handle-copy" onClick={handleCopyHandle}><span className="copy-prefix">@</span> blackhiden {copied ? <Check size={15} /> : <span className="copy-action">{copied ? 'Copied' : 'Copy handle'}</span>}</button></div></div>
            <div className="contact-socials">{socialLinks.map((item) => <SocialLink item={item} key={item.label} />)}</div>
            <div className="contact-bottom"><span><span className="status-pulse" /> OPEN TO GOOD QUESTIONS</span><span>NO TEMPLATE. JUST THE RIGHT TOOL.</span></div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner"><a className="footer-brand" href="#top" onClick={(event) => { event.preventDefault(); goTo('top'); }}>DL<span>.</span></a><span>© {new Date().getFullYear()} DENNY LASTPASTE</span><span>BUILT WITH REACT <span className="footer-sep">/</span> A WORK IN PROGRESS</span><button onClick={() => goTo('top')} className="back-top">BACK TO TOP <ChevronRight size={13} className="back-top-icon" /></button></div>
      </footer>
    </div>
  );
}

export default App;
