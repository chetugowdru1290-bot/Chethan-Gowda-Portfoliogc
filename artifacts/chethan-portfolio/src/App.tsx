import { type FormEvent, useEffect, useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import {
  ArrowDownRight,
  ArrowUp,
  BookOpen,
  Check,
  Code2,
  ExternalLink,
  Github,
  GitBranch,
  Mail,
  Menu,
  MoveRight,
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

const navItems = [
  ['01', 'About', '#about'],
  ['02', 'Work', '#work'],
  ['03', 'Journey', '#journey'],
  ['04', 'Contact', '#contact'],
];

const skills = [
  'HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Express.js',
  'Python', 'Java', 'Git', 'GitHub', 'VS Code', 'Replit',
];

const projects = [
  {
    index: '01',
    title: 'TrustPay',
    description: 'A trust-first payment experience shaped around clarity, confidence, and the small details that make a digital transaction feel human.',
    tags: ['React', 'Node.js', 'Express.js'],
  },
  {
    index: '02',
    title: 'Shopping Website',
    description: 'A considered commerce interface that turns browsing into a focused, intuitive journey from discovery to decision.',
    tags: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    index: '03',
    title: 'Personal Portfolio',
    description: 'A living space for experiments, projects, and the point of view behind the code — made to be useful before it is impressive.',
    tags: ['React', 'CSS', 'GitHub'],
  },
];

const achievements = [
  { icon: <Code2 size={20} strokeWidth={1.6} />, title: 'YOUR_ACHIEVEMENT_01', copy: 'Add a shipped result, recognition, or milestone here.' },
  { icon: <Sparkles size={20} strokeWidth={1.6} />, title: 'YOUR_ACHIEVEMENT_02', copy: 'Add a project outcome or moment you are proud of.' },
  { icon: <GitBranch size={20} strokeWidth={1.6} />, title: 'YOUR_ACHIEVEMENT_03', copy: 'Add another concrete signal of your growth here.' },
];

type Education = { period: string; title: string; description: string };

function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('about');
  const [education, setEducation] = useState<Education[]>([
    { period: 'YOUR_EDUCATION_PERIOD', title: 'Your education / college', description: 'Replace this with your college, course, or the learning path you want recruiters to know about.' },
    { period: 'YOUR_LEARNING_PERIOD', title: 'Learning in progress', description: 'Add a second milestone, certification, or self-directed chapter here.' },
  ]);
  const [editingEducation, setEditingEducation] = useState<number | null>(null);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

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
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      }),
      { threshold: 0.12 },
    );
    document.querySelectorAll('.reveal').forEach((node) => revealObserver.observe(node));
    return () => {
      observers.forEach((observer) => observer?.disconnect());
      revealObserver.disconnect();
    };
  }, []);

  const updateEducation = (index: number, key: keyof Education, value: string) => {
    setEducation((current) => current.map((item, itemIndex) => itemIndex === index ? { ...item, [key]: value } : item));
  };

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
      <header className="nav-shell fixed inset-x-0 top-0 z-30">
        <div className="container-wide relative flex h-[68px] items-center justify-between">
          <button className="display text-lg font-semibold tracking-[-.06em]" onClick={() => jump('#top')} data-testid="button-brand">
            CG<span className="text-[hsl(var(--primary))]">.</span>
          </button>
          <button className="nav-mobile rounded-full border border-[hsl(var(--border))] p-2 text-[hsl(var(--muted))]" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} data-testid="button-mobile-menu">
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
          <nav className={`nav-links flex items-center gap-7 ${menuOpen ? 'open' : ''}`} aria-label="Main navigation">
            {navItems.map(([number, label, href]) => (
              <a
                key={label}
                href={href}
                className={`nav-link mono text-[11px] uppercase tracking-[.1em] ${activeSection === href.slice(1) ? 'active' : ''}`}
                onClick={(event) => { event.preventDefault(); jump(href); }}
                data-testid={`link-nav-${label.toLowerCase()}`}
              >
                <span className="nav-number">{number}</span>{label}
              </a>
            ))}
          </nav>
          <button className="btn-ghost hidden min-h-[38px] px-4 text-[11px] md:inline-flex" onClick={() => jump('#contact')} data-testid="button-nav-contact">
            Let&apos;s talk <MoveRight size={14} />
          </button>
        </div>
      </header>

      <section id="top" className="hero">
        <div className="grid-line" />
        <div className="container-wide relative z-[1]">
          <div className="eyebrow reveal">Developer / creator / problem solver</div>
          <h1 className="hero-title reveal delay-1 mt-7">
            Making the<br /><span className="outline">web feel</span> <span className="accent">possible.</span>
          </h1>
          <div className="hero-intro reveal delay-2">
            <div className="accent-line" />
            <p>I&apos;m Chethan Gowda C — a student developer exploring the space where clear thinking, expressive interfaces, and useful software meet.</p>
            <div className="hero-actions">
              <button className="btn-primary" onClick={() => jump('#work')} data-testid="button-view-work">See selected work <ArrowDownRight size={16} /></button>
              <button className="btn-ghost" onClick={() => jump('#contact')} data-testid="button-hero-contact">Start a conversation <Mail size={15} /></button>
            </div>
          </div>
          <div className="hero-meta reveal delay-3">
            <div><strong>01—04</strong><span>Currently exploring</span></div>
            <div><strong>12</strong><span>Tools in the kit</span></div>
            <div><strong>∞</strong><span>Things left to learn</span></div>
          </div>
        </div>
        <div className="floating-mark mono" aria-hidden="true">CG / 2024</div>
      </section>

      <section id="about" className="section">
        <div className="container-wide">
          <div className="split">
            <div className="reveal">
              <div className="eyebrow">01 / About</div>
              <h2 className="section-title">The work is<br /><span className="text-[hsl(var(--primary))]">the introduction.</span></h2>
            </div>
            <div className="reveal delay-1">
              <p className="manifesto">I like building things that are <em>thoughtful</em> before they are flashy.</p>
              <p className="section-copy mt-7">My interests sit across web development, software development, UI/UX, and real-world projects. I&apos;m drawn to problems that need both a clean technical answer and a point of view.</p>
              <div className="profile-placeholder" role="img" aria-label="Profile photo placeholder">
                <span className="profile-initials">CG</span>
                <span className="mono">Replace with your profile photo</span>
              </div>
              <div className="about-details">
                <div className="detail-cell"><span>Focus</span><strong>Web + software</strong></div>
                <div className="detail-cell"><span>Approach</span><strong>Curious, precise</strong></div>
                <div className="detail-cell"><span>Looking for</span><strong>Good problems</strong></div>
                <div className="detail-cell"><span>Open to</span><strong>Collaboration</strong></div>
                <div className="detail-cell"><span>Phone</span><strong>YOUR_PHONE</strong></div>
                <div className="detail-cell"><span>Location</span><strong>YOUR_LOCATION</strong></div>
              </div>
            </div>
          </div>
          <div className="mt-28 reveal">
            <div className="eyebrow">The toolkit</div>
            <div className="flex items-end justify-between gap-6">
              <h3 className="display mt-4 text-3xl font-semibold tracking-[-.06em]">Things I build with.</h3>
              <span className="mono hidden text-[11px] text-[hsl(var(--muted))] md:block">A growing collection / 12</span>
            </div>
            <div className="skill-cloud">
              {skills.map((skill, index) => <span className="skill-chip" key={skill} data-testid={`skill-${index}`}>{skill}</span>)}
            </div>
          </div>
        </div>
      </section>

      <section id="work" className="section bg-[hsla(216,28%,11%,.4)]">
        <div className="container-wide">
          <div className="flex items-end justify-between gap-8 reveal">
            <div><div className="eyebrow">02 / Selected work</div><h2 className="section-title">Projects with<br /><span className="text-[hsl(var(--secondary))]">a pulse.</span></h2></div>
            <span className="mono hidden pb-2 text-[11px] text-[hsl(var(--muted))] md:block">Scroll to inspect →</span>
          </div>
          <div className="project-list">
            {projects.map((project, index) => (
              <article className={`project-card reveal delay-${index + 1}`} key={project.title} data-testid={`card-project-${index}`}>
                <div className="project-index">{project.index}</div>
                <div>
                  <div className="project-visual" aria-label={`${project.title} project image placeholder`}>
                    <span className="mono">{project.index} / PROJECT PREVIEW</span>
                    <div className="visual-bars"><i /><i /><i /></div>
                  </div>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="tag-row">{project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
                </div>
                <div className="project-actions">
                  <a className="icon-link" href="YOUR_GITHUB_URL" target="_blank" rel="noreferrer" data-testid={`link-github-project-${index}`}>GitHub <Github size={14} /></a>
                  <a className="icon-link" href="YOUR_LIVE_PROJECT_URL" target="_blank" rel="noreferrer" data-testid={`link-live-project-${index}`}>Live view <ExternalLink size={14} /></a>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border border-[hsl(var(--border))] p-6 reveal">
            <div><div className="mono text-[11px] text-[hsl(var(--primary))]">NEXT ITERATION</div><p className="display mt-2 text-xl font-semibold tracking-[-.04em]">There&apos;s always another useful thing to make.</p></div>
            <button className="btn-ghost" onClick={() => jump('#contact')} data-testid="button-collaborate">Collaborate with me <MoveRight size={15} /></button>
          </div>
        </div>
      </section>

      <section id="journey" className="section">
        <div className="container-wide">
          <div className="journey">
            <div className="reveal">
              <div className="eyebrow">03 / Journey</div>
              <h2 className="section-title">Still becoming<br /><span className="text-[hsl(var(--accent))]">on purpose.</span></h2>
              <p className="section-copy mt-7">The best work is a record of what you paid attention to. Keep these milestones honest, specific, and easy to update.</p>
              <button className="btn-ghost mt-8" onClick={() => setEditingEducation(editingEducation === null ? 0 : null)} data-testid="button-edit-education">
                {editingEducation === null ? 'Edit timeline' : 'Close editor'} <BookOpen size={15} />
              </button>
            </div>
            <div className="reveal delay-1">
              <div className="timeline">
                {education.map((item, index) => (
                  <div className="timeline-item" key={`${item.title}-${index}`}>
                    {editingEducation === index ? (
                      <div className="space-y-3">
                        <input className="w-full border border-[hsl(var(--border))] bg-transparent p-2 text-xs text-[hsl(var(--foreground))] outline-none focus:border-[hsl(var(--primary))]" value={item.period} onChange={(event) => updateEducation(index, 'period', event.target.value)} aria-label="Education period" data-testid={`input-education-period-${index}`} />
                        <input className="w-full border border-[hsl(var(--border))] bg-transparent p-2 text-lg font-semibold text-[hsl(var(--foreground))] outline-none focus:border-[hsl(var(--primary))]" value={item.title} onChange={(event) => updateEducation(index, 'title', event.target.value)} aria-label="Education title" data-testid={`input-education-title-${index}`} />
                        <textarea className="w-full border border-[hsl(var(--border))] bg-transparent p-2 text-xs leading-6 text-[hsl(var(--muted))] outline-none focus:border-[hsl(var(--primary))]" value={item.description} onChange={(event) => updateEducation(index, 'description', event.target.value)} aria-label="Education description" data-testid={`input-education-description-${index}`} />
                        <button className="mono text-[11px] text-[hsl(var(--primary))]" onClick={() => setEditingEducation(null)} data-testid={`button-save-education-${index}`}>Save milestone <Check size={13} className="ml-1 inline" /></button>
                      </div>
                    ) : (
                      <>
                        <div className="timeline-date">{item.period}</div>
                        <h3 className="timeline-title">{item.title}</h3>
                        <p className="timeline-copy">{item.description}</p>
                        <button className="timeline-edit" onClick={() => setEditingEducation(index)} data-testid={`button-edit-education-${index}`}>Edit this milestone</button>
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-32 reveal">
            <div className="eyebrow">Signals, not slogans</div>
            <div className="achievement-grid">
              {achievements.map((achievement, index) => <article className="achievement" key={achievement.title} data-testid={`card-achievement-${index}`}><div className="achievement-icon">{achievement.icon}</div><h3>{achievement.title}</h3><p>{achievement.copy}</p></article>)}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="section bg-[hsla(216,28%,11%,.4)]">
        <div className="container-wide">
          <div className="contact-wrap">
            <div className="reveal">
              <div className="eyebrow">04 / Contact</div>
              <h2 className="section-title">Have a good<br /><span className="text-[hsl(var(--primary))]">problem?</span></h2>
              <p className="section-copy mt-7">Whether it&apos;s a project, a collaboration, or just an interesting direction to explore, send a note. I&apos;d like to hear what you&apos;re working on.</p>
              <div className="mt-10 flex items-center gap-3 text-sm text-[hsl(var(--muted))]"><Mail size={16} className="text-[hsl(var(--secondary))]" /> YOUR_EMAIL</div>
            </div>
            <div className="reveal delay-1">
              {submitted ? (
                <div className="form-success"><Check size={19} className="mb-3" /><div>Message received.</div><span className="mt-2 block text-[hsl(var(--muted))]">This is a working preview — connect your preferred email service to send it for real.</span><button className="mono mt-5 text-[11px] underline underline-offset-4" onClick={() => setSubmitted(false)} data-testid="button-send-another">Send another</button></div>
              ) : (
                <form className="contact-form" onSubmit={submitContact} noValidate>
                  <div className="field"><label htmlFor="contact-name">Your name</label><input id="contact-name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="YOUR_NAME" data-testid="input-contact-name" />{errors.name && <span className="field-error">{errors.name}</span>}</div>
                  <div className="field"><label htmlFor="contact-email">Email address</label><input id="contact-email" type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="YOUR_EMAIL" data-testid="input-contact-email" />{errors.email && <span className="field-error">{errors.email}</span>}</div>
                  <div className="field"><label htmlFor="contact-message">What are you thinking about?</label><textarea id="contact-message" value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} placeholder="A project, an idea, a question..." data-testid="input-contact-message" />{errors.message && <span className="field-error">{errors.message}</span>}</div>
                  <button className="btn-primary w-full" type="submit" data-testid="button-submit-contact">Send message <Send size={15} /></button>
                </form>
              )}
            </div>
          </div>
          <div className="mt-28 flex flex-wrap items-center justify-between gap-6 border-t border-[hsl(var(--border))] pt-7 reveal">
             <div><div className="mono text-[11px] text-[hsl(var(--muted))]">Want the longer version?</div><a className="mt-2 flex items-center gap-2 text-sm font-semibold text-[hsl(var(--foreground))] hover:text-[hsl(var(--primary))]" href="/resume.pdf" download data-testid="button-download-resume">Download resume <ArrowDownRight size={15} /></a><div className="mono mt-2 text-[10px] text-[hsl(var(--muted))]">Add your file at /resume.pdf</div></div>
            <div className="flex items-center gap-2 text-[hsl(var(--muted))]"><Terminal size={16} /><span className="mono text-[11px]">Built with curiosity, not a template.</span></div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container-wide footer-row">
           <span className="mono">© 2026 Chethan Gowda C. All rights reserved.</span>
          <div className="social-row mono">
            <a href="YOUR_GITHUB_URL" target="_blank" rel="noreferrer" data-testid="link-footer-github">GitHub</a>
            <a href="YOUR_LINKEDIN_URL" target="_blank" rel="noreferrer" data-testid="link-footer-linkedin">LinkedIn</a>
            <a href="YOUR_TWITTER_URL" target="_blank" rel="noreferrer" data-testid="link-footer-twitter">Twitter</a>
          </div>
          <button className="flex items-center gap-2 mono text-[11px] hover:text-[hsl(var(--primary))]" onClick={() => jump('#top')} data-testid="button-back-to-top">Back to top <ArrowUp size={14} /></button>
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