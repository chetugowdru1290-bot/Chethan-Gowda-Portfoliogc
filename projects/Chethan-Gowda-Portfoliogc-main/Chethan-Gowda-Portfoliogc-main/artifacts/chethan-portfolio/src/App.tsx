import { type FormEvent, useEffect, useRef, useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import {
  motion,
  useInView,
  useScroll,
  useTransform,
  useSpring,
  AnimatePresence,
} from 'framer-motion';
import {
  ArrowDownRight,
  ArrowUp,
  Code2,
  Check,
  Github,
  GitBranch,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MoveRight,
  Phone,
  Send,
  Sparkles,
  Terminal,
  X,
} from 'lucide-react';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { Route, Switch, useLocation, Router as WouterRouter } from 'wouter';

const queryClient = new QueryClient();

// ─── Reusable motion wrappers ───────────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 },
  }),
};

function FadeUp({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div
      ref={ref}
      className={className}
      variants={fadeUp}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      custom={delay}
    >
      {children}
    </motion.div>
  );
}

// ─── Scroll progress bar ────────────────────────────────────────────────────
function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });
  return (
    <motion.div
      style={{ scaleX, transformOrigin: '0%' }}
      className="scroll-progress-bar"
    />
  );
}

// ─── Navigation ────────────────────────────────────────────────────────────────
const navItems: [string, string][] = [
  ['About',   '#about'],
  ['Work',    '#work'],
  ['Journey', '#journey'],
  ['Contact', '#contact'],
];

// ─── Skills ────────────────────────────────────────────────────────────────────
const skillGroups = [
  {
    label: 'Frontend',
    skills: ['React', 'HTML5', 'CSS3', 'JavaScript', 'Tailwind CSS', 'Responsive Design', 'Web Design'],
  },
  {
    label: 'Programming',
    skills: ['Python', 'JavaScript', 'C', 'Data Structures', 'Problem Solving'],
  },
  {
    label: 'Cloud & AWS',
    skills: ['AWS', 'Cloud Computing', 'Cloud Architecture', 'Amazon EC2', 'Amazon S3', 'Cloud Deployment', 'DevOps Basics'],
  },
  {
    label: 'Cyber Security',
    skills: ['Cyber Security'],
  },
  {
    label: 'Tools',
    skills: ['Git', 'GitHub', 'VS Code', 'Figma', 'Replit'],
  },
];

// ─── Projects ──────────────────────────────────────────────────────────────────
// To add a new project, copy one object below and fill in the details.
const projects = [
  {
    index: '01',
    title: 'TrustPay',
    github: 'YOUR_TRUSTPAY_GITHUB_URL',
  },
  {
    index: '02',
    title: 'AI Detector for Admission Essays',
    github: 'https://github.com/chetugowdru1290-bot/AI-detector-for-admissions-essays-main',
  },
  {
    index: '03',
    title: 'FlexFit',
    github: 'https://github.com/chetugowdru1290-bot/flexfit-main',
  },
  {
    index: '04',
    title: 'Secure Shift',
    github: 'https://github.com/chethangowda25832-ctrl/SECURE-SHIFT',
  },
  {
    index: '05',
    title: 'Shopping Website',
    github: 'https://github.com/chethangowda25832-ctrl/SHOPPING-WEBSITE',
  },
  {
    index: '06',
    title: 'Yanthrika 2026–2027',
    github: 'https://github.com/chethangowda25832-ctrl/YANTHRIKA-2026-2027',
  },
  {
    index: '07',
    title: 'Shopping Bolt Website 2025',
    github: 'https://github.com/chethangowda25832-ctrl/shopping-boltwebsite-2025',
  },
  {
    index: '08',
    title: 'Personal Portfolio',
    github: 'https://github.com/chetugowdru1290-bot/Chethan-Gowda-Portfoliogc',
  },
  // Add more projects here — copy an object above and increment the index
];

// ─── Journey / Experience ──────────────────────────────────────────────────────
const journeyItems = [
  {
    period: '2025 – Present',
    status: 'Current',
    statusColor: 'var(--primary)',
    title: 'BCA Student — Cloud Computing & Cyber Security',
    institution: 'Sapthagiri NPS University',
    description:
      'Pursuing Bachelor of Computer Applications with specialization in Cloud Computing and Cyber Security. Focusing on frontend development, cloud architecture, and web technologies.',
    tags: ['Cloud Computing', 'Frontend Development', 'Web Design', 'Programming'],
  },
  {
    period: '2025 – Present',
    status: 'Active',
    statusColor: 'var(--secondary)',
    title: 'Frontend Developer & Self-Learner',
    institution: '',
    description:
      'Building responsive web applications with React and modern JavaScript. Developing practical skills in frontend development, UI/UX design, and performance optimization.',
    tags: ['React', 'Web Development', 'JavaScript', 'UI/UX Design'],
  },
  {
    period: '2026',
    status: 'In Progress',
    statusColor: 'var(--accent)',
    title: 'Cloud Exploration & AWS Learning',
    institution: '',
    description:
      'Learning cloud computing fundamentals and AWS services including EC2, S3, and deploying web applications on cloud infrastructure.',
    tags: ['AWS', 'Cloud Architecture', 'Infrastructure', 'DevOps Basics'],
  },
  {
    period: '2026',
    status: 'Completed',
    statusColor: '#4ade80',
    title: '24-Hour Hackathon Participant',
    institution: 'RNSIT University',
    description:
      'Participated in a 24-hour intensive hackathon focused on MCP-Based System-Engineering Intelligent Systems. Collaborated with team members to develop innovative solutions using advanced engineering principles.',
    tags: ['Hackathon', 'System Engineering', 'MCP', 'Intelligent Systems', 'Teamwork', 'Problem Solving'],
  },
  {
    period: '2026',
    status: 'Completed',
    statusColor: '#4ade80',
    title: '45-Hour Hackathon Participant',
    institution: 'Presidency University',
    description:
      'Participated in a 45-hour intensive hackathon at Presidency University in 2026. Worked collaboratively with a team to develop innovative solutions under time constraints while applying problem-solving, programming, teamwork, and system-development skills.',
    tags: ['Hackathon', 'Programming', 'Problem Solving', 'Teamwork', 'System Development', 'Innovation'],
  },
  {
    period: '2026',
    status: 'Completed',
    statusColor: '#4ade80',
    title: 'Volunteer — nasscom People Summit 2026',
    institution: 'nasscom',
    description:
      'Volunteered for 2 days at the nasscom People Summit 2026, one of India\'s leading HR and talent conferences. Assisted with event coordination, attendee management, and on-ground operations. Gained hands-on experience working in a large-scale professional environment and connected with industry leaders and peers.',
    tags: ['Volunteering', 'Event Management', 'nasscom', 'Networking', 'Teamwork', 'Professional Development'],
  },
];

// ─── Typing animation roles ─────────────────────────────────────────────────
const typingRoles = [
  'Frontend Developer',
  'Python Developer',
  'Website Designer',
  'Cloud Computing Enthusiast',
  'AWS Learner',
];

function useTypingEffect(words: string[], speed = 90, pause = 1800) {
  const [display, setDisplay] = useState('');
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIdx];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && charIdx < current.length) {
      timeout = setTimeout(() => setCharIdx((c) => c + 1), speed);
    } else if (!deleting && charIdx === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => setCharIdx((c) => c - 1), speed / 2);
    } else {
      setDeleting(false);
      setWordIdx((w) => (w + 1) % words.length);
    }

    setDisplay(current.slice(0, charIdx));
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, wordIdx, words, speed, pause]);

  return display;
}

// ─── Home ───────────────────────────────────────────────────────────────────
function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('about');
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const typingText = useTypingEffect(typingRoles);

  // Parallax for hero
  const heroRef = useRef(null);
  const { scrollYProgress: heroScroll } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(heroScroll, [0, 1], ['0%', '30%']);
  const heroOpacity = useTransform(heroScroll, [0, 0.7], [1, 0]);

  useEffect(() => {
    const sections = ['about', 'work', 'journey', 'contact'];
    const observers = sections.map((id) => {
      const node = document.getElementById(id);
      if (!node) return null;
      const observer = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
        { rootMargin: '-25% 0px -60% 0px' },
      );
      observer.observe(node);
      return observer;
    });
    const revealObserver = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        }),
      { threshold: 0.12 },
    );
    document.querySelectorAll('.reveal').forEach((node) => revealObserver.observe(node));
    return () => {
      observers.forEach((o) => o?.disconnect());
      revealObserver.disconnect();
    };
  }, []);

  const submitContact = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!form.name.trim()) nextErrors.name = 'Please add your name.';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) nextErrors.email = 'Please enter a valid email.';
    if (form.message.trim().length < 12) nextErrors.message = 'Tell me a little more (12 characters minimum).';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
      setForm({ name: '', email: '', message: '' });
    }
  };

  const jump = (id: string) => {
    setMenuOpen(false);
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className="portfolio-page">
      {/* ── Scroll progress bar ── */}
      <ScrollProgressBar />

      {/* ── NAV ── */}
      <header className="nav-shell fixed inset-x-0 top-0 z-30">
        <div className="container-wide relative flex h-[68px] items-center justify-between">
          <button
            className="display text-lg font-semibold tracking-[-.06em]"
            onClick={() => jump('#top')}
            data-testid="button-brand"
          >
            CG<span className="text-[hsl(var(--primary))]">.</span>
          </button>
          <button
            className="nav-mobile rounded-full border border-[hsl(var(--border))] p-2 text-[hsl(var(--muted))]"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            data-testid="button-mobile-menu"
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
          <nav className={`nav-links flex items-center gap-7 ${menuOpen ? 'open' : ''}`} aria-label="Main navigation">
            {navItems.map(([label, href]) => (
              <a
                key={label}
                href={href}
                className={`nav-link mono text-[11px] uppercase tracking-[.1em] ${activeSection === href.slice(1) ? 'active' : ''}`}
                onClick={(e) => { e.preventDefault(); jump(href); }}
                data-testid={`link-nav-${label.toLowerCase()}`}
              >
                {label}
              </a>
            ))}
          </nav>
          <button
            className="btn-ghost hidden min-h-[38px] px-4 text-[11px] md:inline-flex"
            onClick={() => jump('#contact')}
            data-testid="button-nav-contact"
          >
            Let&apos;s talk <MoveRight size={14} />
          </button>
        </div>
      </header>

      {/* ── HERO ── */}
      <section id="top" className="hero" ref={heroRef}>
        <div className="grid-line" />
        <motion.div
          className="container-wide relative z-[1]"
          style={{ y: heroY, opacity: heroOpacity }}
        >
          <motion.div className="eyebrow" initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.6, delay:0.1 }}>
            Hello, I&apos;m 👋
          </motion.div>
          <motion.h1 className="hero-title mt-7" initial={{ opacity:0, y:40 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.8, delay:0.2, ease:[0.22,1,0.36,1] }}>
            Chethan<br /><span className="outline">Gowda</span> <span className="accent">C.</span>
          </motion.h1>
          <motion.div className="hero-intro" initial={{ opacity:0, y:30 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.7, delay:0.35, ease:[0.22,1,0.36,1] }}>
            <div className="accent-line" />
            <p className="typing-role">
              I&apos;m a{' '}
              <span style={{ color: 'hsl(var(--primary))' }}>
                {typingText}
                <span className="typing-cursor">|</span>
              </span>
            </p>
            <p className="mt-4 section-copy">
              Frontend developer crafting beautiful web experiences and exploring cloud solutions with AWS.
            </p>
            <div className="hero-actions">
              <motion.button whileHover={{ scale:1.04 }} whileTap={{ scale:0.97 }} className="btn-primary" onClick={() => jump('#work')} data-testid="button-view-work">
                View Projects <ArrowDownRight size={16} />
              </motion.button>
              <motion.button whileHover={{ scale:1.04 }} whileTap={{ scale:0.97 }} className="btn-ghost" onClick={() => jump('#contact')} data-testid="button-hero-contact">
                Get In Touch <Mail size={15} />
              </motion.button>
              <motion.a whileHover={{ scale:1.04 }} whileTap={{ scale:0.97 }} className="btn-ghost" href="https://docs.google.com/document/d/1KMc0VdXw6m-1WmQ74QHvH19MXu1fLX2h/edit?usp=sharing" target="_blank" rel="noreferrer" data-testid="button-download-cv">
                Download CV <ArrowDownRight size={15} />
              </motion.a>
            </div>
          </motion.div>
          <motion.div className="hero-meta" initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ duration:0.7, delay:0.55 }}>
            <div><strong>BCA</strong><span>Cloud &amp; Cyber Security</span></div>
            <div><strong>Bangalore</strong><span>India, IST</span></div>
            <div><strong>Open</strong><span>To opportunities</span></div>
          </motion.div>
        </motion.div>
        <div className="floating-mark mono" aria-hidden="true">CG / 2026</div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" className="section">
        <div className="container-wide">
          {/* ── Row 1: Heading + Bio ── */}
          <div className="split">
            <FadeUp>
              <div className="eyebrow">About</div>
              <h2 className="section-title">
                Building the web,<br />
                <span className="text-[hsl(var(--primary))]">learning every day.</span>
              </h2>
            </FadeUp>
            <FadeUp delay={1}>
              <p className="manifesto">
                I&apos;m a <em>Python Developer</em> and <em>Website Designer</em> — a BCA student at Sapthagiri NPS University, specialising in Cloud Computing and Cyber Security.
              </p>
              <p className="section-copy mt-6">
                I&apos;m passionate about frontend development, web design, Python programming, AWS cloud solutions, and learning new technologies. I enjoy creating beautiful and responsive web applications and continuously improving my development skills.
              </p>
            </FadeUp>
          </div>

          {/* ── Row 2: Profile pic + Thought cloud + Education card ── */}
          <FadeUp delay={2} className="mt-8 flex flex-wrap gap-8 items-start">
            {/* Profile pic */}
            <motion.div whileHover={{ scale: 1.05 }} transition={{ type:'spring', stiffness:300 }} style={{ flexShrink: 0 }}>
              <div style={{ width:'160px', height:'160px', borderRadius:'50%', overflow:'hidden', border:'3px solid hsl(var(--primary))' }}>
                <img src="/profile.png" alt="Chethan Gowda C" style={{ width:'100%', height:'100%', objectFit:'cover', objectPosition:'center top' }} />
              </div>
              <div className="thought-cloud mt-4">
                <ul>
                  <li>🎤 nasscom People Summit 2026</li>
                  <li>🤝 2-day volunteer</li>
                  <li>⚡ Met industry leaders</li>
                  <li>🌱 Great experience!</li>
                </ul>
                <span className="cloud-dot dot-1" />
                <span className="cloud-dot dot-2" />
                <span className="cloud-dot dot-3" />
              </div>
            </motion.div>

            {/* Education card */}
            <motion.div whileHover={{ y: -4, borderColor: 'hsl(var(--primary))' }} transition={{ duration: 0.25 }} className="about-edu-card flex-1 min-w-[240px] border border-[hsl(var(--border))] p-5 rounded-sm">
              <div className="mono text-[10px] text-[hsl(var(--primary))] mb-2 uppercase tracking-widest">Education</div>
              <div className="text-base font-semibold tracking-tight">Bachelor of Computer Applications (BCA)</div>
              <div className="mono text-[11px] text-[hsl(var(--muted))] mt-1">Cloud Computing &amp; Cyber Security</div>
              <div className="mono text-[11px] text-[hsl(var(--muted))]">Sapthagiri NPS University · 2025 – Present</div>
              <p className="section-copy mt-3 text-xs">Focusing on frontend development, cloud architecture, web technologies, and programming.</p>
              <div className="about-details mt-6">
                <div className="detail-cell"><span>Location</span><strong>Bangalore, Karnataka</strong></div>
                <div className="detail-cell"><span>Timezone</span><strong>IST (UTC +5:30)</strong></div>
                <div className="detail-cell"><span>Focus</span><strong>Frontend · Cloud · Python</strong></div>
                <div className="detail-cell"><span>Availability</span><strong>Open to opportunities</strong></div>
                <div className="detail-cell"><span>Email</span><strong><a href="mailto:chethangowda2583@gmail.com" className="hover:text-[hsl(var(--primary))]">chethangowda2583@gmail.com</a></strong></div>
                <div className="detail-cell"><span>Phone</span><strong><a href="tel:+917019025832" className="hover:text-[hsl(var(--primary))]">+91 7019025832</a></strong></div>
              </div>
            </motion.div>
          </FadeUp>

          {/* ── Row 2.5: Photo Gallery ── */}
          <FadeUp delay={1} className="mt-10">
            <div className="eyebrow mb-4">Moments</div>
            <div className="photo-gallery">
              {/* Image 10 */}
              <motion.div
                whileHover={{ scale: 1.03, zIndex: 2 }}
                transition={{ duration: 0.3 }}
                className="photo-card"
              >
                <div className="photo-wrap">
                  <img src="/image10.png" alt="Event moment" />
                </div>
                <div className="photo-caption">
                  <div className="photo-caption-title">Event Experience</div>
                  <p>A memorable moment from one of the events I attended — gaining exposure, building connections, and growing as a developer.</p>
                </div>
              </motion.div>

              {/* Image 11 */}
              <motion.div
                whileHover={{ scale: 1.03, zIndex: 2 }}
                transition={{ duration: 0.3 }}
                className="photo-card"
              >
                <div className="photo-wrap">
                  <img src="/image11.png" alt="Event moment" />
                </div>
                <div className="photo-caption">
                  <div className="photo-caption-title">Learning in Action</div>
                  <p>Hands-on experience outside the classroom — collaborating, problem solving, and putting skills to work in real environments.</p>
                </div>
              </motion.div>
            </div>
          </FadeUp>

          {/* ── Row 3: Skills ── */}
          <FadeUp delay={1} className="mt-12">
            <div className="eyebrow">The toolkit</div>
            <h3 className="display mt-4 text-3xl font-semibold tracking-[-.06em]">Things I build with.</h3>
            <div className="mt-10 space-y-5">
              {skillGroups.map((group, gi) => (
                <FadeUp key={group.label} delay={gi * 0.5}>
                  <div className="mono text-[10px] uppercase tracking-widest text-[hsl(var(--muted))] mb-3">{group.label}</div>
                  <div className="skill-cloud">
                    {group.skills.map((skill) => (
                      <motion.span whileHover={{ y: -4, scale: 1.06 }} whileTap={{ scale: 0.95 }} transition={{ type:'spring', stiffness:400 }} className="skill-chip" key={skill}>{skill}</motion.span>
                    ))}
                  </div>
                </FadeUp>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── WORK ── */}
      <section id="work" className="section bg-[hsla(216,28%,11%,.4)]">
        <div className="container-wide">
          <FadeUp>
            <div className="eyebrow">Selected work</div>
            <h2 className="section-title">Projects with<br /><span className="text-[hsl(var(--secondary))]">a pulse.</span></h2>
          </FadeUp>
          <div className="project-list">
            {projects.map((project, index) => (
              <FadeUp key={project.title} delay={index * 0.5}>
                <motion.article
                  whileHover={{ x: 6, backgroundColor: 'hsla(163,100%,69%,.04)' }}
                  transition={{ duration: 0.2 }}
                  className="project-card"
                  data-testid={`card-project-${index}`}
                >
                  <div className="project-index">{project.index}</div>
                  <div>
                    <div className="project-visual" aria-label={`${project.title} project image placeholder`}>
                      <span className="mono">{project.index} / PROJECT PREVIEW</span>
                      <div className="visual-bars"><i /><i /><i /></div>
                    </div>
                    <h3 className="project-title">{project.title}</h3>
                  </div>
                  <div className="project-actions">
                    <motion.a whileHover={{ scale: 1.08 }} className="icon-link" href={project.github} target="_blank" rel="noreferrer" data-testid={`link-github-project-${index}`}>
                      GitHub <Github size={14} />
                    </motion.a>
                  </div>
                </motion.article>
              </FadeUp>
            ))}
          </div>
          <FadeUp className="mt-10 flex flex-wrap items-center justify-between gap-6 border border-[hsl(var(--border))] p-6">
            <div>
              <div className="mono text-[11px] text-[hsl(var(--primary))]">MORE COMING SOON</div>
              <p className="display mt-2 text-xl font-semibold tracking-[-.04em]">There&apos;s always another useful thing to make.</p>
            </div>
            <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} className="btn-ghost" onClick={() => jump('#contact')} data-testid="button-collaborate">
              Collaborate with me <MoveRight size={15} />
            </motion.button>
          </FadeUp>
        </div>
      </section>

      {/* ── JOURNEY ── */}
      <section id="journey" className="section">
        <div className="container-wide">
          <div className="journey">
            <FadeUp>
              <div className="eyebrow">Journey</div>
              <h2 className="section-title">Still becoming<br /><span className="text-[hsl(var(--accent))]">on purpose.</span></h2>
              <p className="section-copy mt-7">A record of where I&apos;ve been, what I&apos;ve built, and the experiences shaping my path forward.</p>
            </FadeUp>
            <div>
              <div className="timeline">
                {journeyItems.map((item, index) => (
                  <FadeUp key={`${item.title}-${index}`} delay={index * 0.4}>
                    <motion.div
                      whileHover={{ x: 6 }}
                      transition={{ duration: 0.2 }}
                      className="timeline-item"
                    >
                      <div className="flex items-center gap-3 mb-1">
                        <div className="timeline-date">{item.period}</div>
                        <span className="mono text-[10px] px-2 py-0.5 rounded-full border" style={{ color: item.statusColor, borderColor: item.statusColor, opacity: 0.85 }}>
                          {item.status}
                        </span>
                      </div>
                      <h3 className="timeline-title">{item.title}</h3>
                      {item.institution && <div className="mono text-[11px] text-[hsl(var(--muted))] mb-2">{item.institution}</div>}
                      <p className="timeline-copy">{item.description}</p>
                      <div className="tag-row mt-3">
                        {item.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
                      </div>
                    </motion.div>
                  </FadeUp>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="section bg-[hsla(216,28%,11%,.4)]">
        <div className="container-wide">
          <div className="contact-wrap">
            <FadeUp>
              <div className="eyebrow">Contact</div>
              <h2 className="section-title">Have a good<br /><span className="text-[hsl(var(--primary))]">problem?</span></h2>
              <p className="section-copy mt-7">Whether it&apos;s a project, a collaboration, or just an interesting direction to explore, send a note.</p>
              <div className="mt-8 space-y-3">
                <motion.div whileHover={{ x: 4 }} className="flex items-center gap-3 text-sm text-[hsl(var(--muted))]">
                  <Mail size={16} className="text-[hsl(var(--secondary))]" />
                  <a href="mailto:chethangowda2583@gmail.com" className="hover:text-[hsl(var(--primary))]">chethangowda2583@gmail.com</a>
                </motion.div>
                <motion.div whileHover={{ x: 4 }} className="flex items-center gap-3 text-sm text-[hsl(var(--muted))]">
                  <Phone size={16} className="text-[hsl(var(--secondary))]" />
                  <a href="tel:+917019025832" className="hover:text-[hsl(var(--primary))]">+91 7019025832</a>
                </motion.div>
                <motion.div whileHover={{ x: 4 }} className="flex items-center gap-3 text-sm text-[hsl(var(--muted))]">
                  <MapPin size={16} className="text-[hsl(var(--secondary))]" />
                  <span>Bangalore, Nagasandra — IST (UTC +5:30)</span>
                </motion.div>
              </div>
              <div className="mt-8 flex items-center gap-4">
                {[
                  { href: 'https://github.com/chethangowda25832-ctrl', label: 'GitHub 1', icon: <Github size={18} />, testid: 'link-contact-github-1' },
                  { href: 'https://github.com/chetugowdru1290-bot', label: 'GitHub 2', icon: <Github size={18} />, testid: 'link-contact-github-2' },
                  { href: 'https://www.linkedin.com/in/chethan-gowda-c-4b5a1a3b1/', label: 'LinkedIn', icon: <Linkedin size={18} />, testid: 'link-contact-linkedin' },
                  { href: 'YOUR_INSTAGRAM_URL', label: 'Instagram', icon: <Instagram size={18} />, testid: 'link-contact-instagram' },
                ].map((s) => (
                  <motion.a key={s.testid} whileHover={{ y: -4, scale: 1.15 }} whileTap={{ scale: 0.9 }} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className="icon-link" data-testid={s.testid}>
                    {s.icon}
                  </motion.a>
                ))}
              </div>
            </FadeUp>
            <FadeUp delay={1}>
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div key="success" initial={{ opacity:0, scale:0.95 }} animate={{ opacity:1, scale:1 }} exit={{ opacity:0 }} className="form-success">
                    <Check size={19} className="mb-3" />
                    <div>Message received.</div>
                    <span className="mt-2 block text-[hsl(var(--muted))]">Connect your preferred email service to send it for real.</span>
                    <button className="mono mt-5 text-[11px] underline underline-offset-4" onClick={() => setSubmitted(false)} data-testid="button-send-another">Send another</button>
                  </motion.div>
                ) : (
                  <motion.form key="form" initial={{ opacity:0 }} animate={{ opacity:1 }} className="contact-form" onSubmit={submitContact} noValidate>
                    <div className="field"><label htmlFor="contact-name">Your name</label><input id="contact-name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" data-testid="input-contact-name" />{errors.name && <span className="field-error">{errors.name}</span>}</div>
                    <div className="field"><label htmlFor="contact-email">Email address</label><input id="contact-email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="your@email.com" data-testid="input-contact-email" />{errors.email && <span className="field-error">{errors.email}</span>}</div>
                    <div className="field"><label htmlFor="contact-message">What are you thinking about?</label><textarea id="contact-message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="A project, an idea, a question..." data-testid="input-contact-message" />{errors.message && <span className="field-error">{errors.message}</span>}</div>
                    <motion.button whileHover={{ scale:1.02 }} whileTap={{ scale:0.97 }} className="btn-primary w-full" type="submit" data-testid="button-submit-contact">
                      Send message <Send size={15} />
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </FadeUp>
          </div>
          <FadeUp className="mt-14 flex flex-wrap items-center justify-between gap-6 border-t border-[hsl(var(--border))] pt-7">
            <div>
              <div className="mono text-[11px] text-[hsl(var(--muted))]">Want the longer version?</div>
              <motion.a whileHover={{ x: 4 }} className="mt-2 flex items-center gap-2 text-sm font-semibold text-[hsl(var(--foreground))] hover:text-[hsl(var(--primary))]" href="https://docs.google.com/document/d/1KMc0VdXw6m-1WmQ74QHvH19MXu1fLX2h/edit?usp=sharing" target="_blank" rel="noreferrer" data-testid="button-download-resume">
                View Resume <ArrowDownRight size={15} />
              </motion.a>
            </div>
            <div className="flex items-center gap-2 text-[hsl(var(--muted))]">
              <Terminal size={16} />
              <span className="mono text-[11px]">Built with curiosity, not a template.</span>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="footer">
        <div className="container-wide footer-row">
          <span className="mono">© 2026 Chethan Gowda C. All rights reserved.</span>
          <div className="social-row mono">
            <a href="https://github.com/chethangowda25832-ctrl" target="_blank" rel="noreferrer" data-testid="link-footer-github-1">GitHub 1</a>
            <a href="https://github.com/chetugowdru1290-bot" target="_blank" rel="noreferrer" data-testid="link-footer-github-2">GitHub 2</a>
            <a href="https://www.linkedin.com/in/chethan-gowda-c-4b5a1a3b1/" target="_blank" rel="noreferrer" data-testid="link-footer-linkedin">LinkedIn</a>
            <a href="YOUR_INSTAGRAM_URL" target="_blank" rel="noreferrer" data-testid="link-footer-instagram">Instagram</a>
          </div>
          <motion.button whileHover={{ y: -3, color: 'hsl(var(--primary))' }} className="flex items-center gap-2 mono text-[11px]" onClick={() => jump('#top')} data-testid="button-back-to-top">
            Back to top <ArrowUp size={14} />
          </motion.button>
        </div>
      </footer>
    </main>
  );
}

function Router() {
  return (
    <ErrorBoundary resetKey={useLocation()[0]}>
      <Switch>
        <Route path="/" component={Home} />
        <Route component={NotFound} />
      </Switch>
    </ErrorBoundary>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
