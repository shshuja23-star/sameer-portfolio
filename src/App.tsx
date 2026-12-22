import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import {
  channels,
  experience,
  extraReels,
  profile,
  reels,
  services,
  skills,
  type Reel,
} from './data';

const NAV = [
  { label: 'About', href: '#about' },
  { label: 'Channels', href: '#channels' },
  { label: 'Top Reels', href: '#top-reels' },
  { label: 'Services', href: '#services' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

const FILTERS = ['All', '@sameerkikahani', '@fitooritoons', '@hookframe8'];

const TICKER_ITEMS = [
  'AI UGC ADS',
  'INSTAGRAM REELS',
  'TIKTOK GROWTH',
  'YOUTUBE SHORTS',
  'VIDEO EDITING',
  'META ADS',
  'CONTENT STRATEGY',
  'CAPTION SEO',
];

type Theme = 'light' | 'dark';

const THEME_STORAGE_KEY = 'sameer-portfolio-theme';

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'dark';
  const fromDocument = document.documentElement.dataset.theme;
  if (fromDocument === 'light' || fromDocument === 'dark') return fromDocument;
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Storage may be unavailable; fall through to the system preference.
  }
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

function embedUrl(link: string): string {
  const match = link.match(/instagram\.com\/(?:reel|p)\/([^/?#]+)/);
  return match ? `https://www.instagram.com/reel/${match[1]}/embed` : link;
}


/* ---------- Lightweight 3D tilt (CSS transforms + mouse vars, no library) ---------- */
function useTilt(maxDeg: number) {
  const ref = useRef<HTMLElement | null>(null);
  const frame = useRef<number | undefined>(undefined);

  const onMouseMove = (e: MouseEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    // Touch / coarse pointers and reduced-motion: no mouse tilt, float only.
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    window.cancelAnimationFrame(frame.current ?? 0);
    frame.current = window.requestAnimationFrame(() => {
      el.style.setProperty('--ry', `${((px - 0.5) * 2 * maxDeg).toFixed(2)}deg`);
      el.style.setProperty('--rx', `${((0.5 - py) * 2 * maxDeg).toFixed(2)}deg`);
      el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
      el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
    });
  };

  const onMouseLeave = () => {
    const el = ref.current;
    if (!el) return;
    window.cancelAnimationFrame(frame.current ?? 0);
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
    el.style.setProperty('--mx', '50%');
    el.style.setProperty('--my', '50%');
  };

  return { ref, onMouseMove, onMouseLeave };
}

function TiltDiv({
  className,
  maxDeg = 10,
  children,
}: {
  className: string;
  maxDeg?: number;
  children: ReactNode;
}) {
  const tilt = useTilt(maxDeg);
  return (
    <div
      ref={tilt.ref as React.RefObject<HTMLDivElement>}
      className={`tilt ${className}`}
      onMouseMove={tilt.onMouseMove}
      onMouseLeave={tilt.onMouseLeave}
    >
      {children}
    </div>
  );
}

function TiltArticle({
  className,
  maxDeg = 5,
  children,
}: {
  className: string;
  maxDeg?: number;
  children: ReactNode;
}) {
  const tilt = useTilt(maxDeg);
  return (
    <article
      ref={tilt.ref as React.RefObject<HTMLElement>}
      className={`tilt ${className}`}
      onMouseMove={tilt.onMouseMove}
      onMouseLeave={tilt.onMouseLeave}
    >
      {children}
    </article>
  );
}

function WhatsAppIcon() {
  return (
    <svg
      className="whatsapp-icon"
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M17.5 14.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.48-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.5 0 1.47 1.07 2.9 1.22 3.1.15.2 2.11 3.22 5.1 4.51.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.58-.09 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35M12.04 2C6.56 2 2.1 6.45 2.1 11.93c0 1.75.46 3.46 1.33 4.97L2 22l5.24-1.37a9.9 9.9 0 0 0 4.8 1.22h.01c5.47 0 9.93-4.45 9.93-9.93C21.98 6.45 17.52 2 12.04 2" />
    </svg>
  );
}

function WhatsAppPhoneLink({ className }: { className?: string }) {
  return (
    <a
      className={className}
      href={profile.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with Sameer on WhatsApp: ${profile.phone}`}
      title="Chat on WhatsApp"
    >
      <WhatsAppIcon />
      <span>
        WhatsApp · {profile.phone}
      </span>
    </a>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.55C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.72C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" focusable="false">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.25" />
      <circle cx="17.4" cy="6.6" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z" />
    </svg>
  );
}

function SameerKiKahaniYouTubeLink({ className }: { className?: string }) {
  return (
    <a
      className={className}
      href={profile.youtubeSameerKiKahani}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Sameer Ki Kahani on YouTube: @sameerkikahani"
      title="Sameer Ki Kahani on YouTube"
    >
      <YouTubeIcon />
      <span>Sameer Ki Kahani</span>
    </a>
  );
}

function ReelCard({ reel, rank }: { reel: Reel; rank?: number }) {
  const [playing, setPlaying] = useState(false);
  return (
    <TiltArticle className="reel-card" maxDeg={playing ? 0 : 4}>
      <div className="reel-frame">
        {playing ? (
          <iframe
            src={embedUrl(reel.link)}
            title={reel.title}
            loading="lazy"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            className="reel-play-area"
            onClick={() => setPlaying(true)}
            aria-label={`Play reel: ${reel.title}`}
          >
            <img
              className="reel-thumb"
              src={reel.thumbnail}
              alt=""
              loading="lazy"
              decoding="async"
            />
            <span className="reel-shade" aria-hidden="true" />
            {rank !== undefined && <span className="reel-rank">#{rank}</span>}
            <span className="reel-channel">{reel.channel}</span>
            <span className="play-button" aria-hidden="true">▶</span>
            <span className="reel-overlay-title">{reel.title}</span>
            <span className="reel-likes">♥ {reel.likes}</span>
          </button>
        )}
      </div>
      <div className="reel-meta">
        <h3>{reel.title}</h3>
        <p>
          {reel.channel} · {reel.likes}
          {reel.comments ? ` · ${reel.comments}` : ''} · {reel.date}
        </p>
        <a href={reel.link} target="_blank" rel="noreferrer">
          Watch on Instagram ↗
        </a>
      </div>
    </TiltArticle>
  );
}


/* Hero 3D Instagram phone/reel preview (top reel) — replaces hero photo card */
function HeroReelPhone() {
  const [playing, setPlaying] = useState(false);
  const reel = reels[0];
  return (
    <TiltDiv className="hero-phone-card" maxDeg={playing ? 0 : 11}>
      <div className="ig-phone">
        <div className="ig-phone-header">
          <img className="ig-avatar" src={profile.photo} alt="" />
          <span className="ig-header-text">
            <strong>sameerkika…</strong>
            <small>Original audio</small>
          </span>
          <a className="ig-view-btn" href={reel.link} target="_blank" rel="noreferrer">
            View
          </a>
        </div>
        <div className="ig-phone-media">
          {playing ? (
            <iframe
              src={embedUrl(reel.link)}
              title={reel.title}
              loading="lazy"
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              className="ig-play-area"
              onClick={() => setPlaying(true)}
              aria-label={`Play top reel: ${reel.title}`}
            >
              <img src={reel.thumbnail} alt="" decoding="async" />
              <span className="ig-play" aria-hidden="true">▶</span>
            </button>
          )}
        </div>
        <div className="ig-phone-footer">
          <a href={reel.link} target="_blank" rel="noreferrer">
            View more on Instagram
          </a>
          <div className="ig-actions" aria-hidden="true">
            <span>♡</span><span>💬</span><span>➤</span><span className="ig-bookmark">🔖</span>
          </div>
          <strong>1,337 likes</strong>
        </div>
      </div>
      <span className="glare" aria-hidden="true" />
      <span className="float-chip chip-likes">♥ 1.4K likes</span>
      <span className="float-chip chip-followers">👥 464 followers</span>
    </TiltDiv>
  );
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [filter, setFilter] = useState('All');
  const [downloading, setDownloading] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  // Apply the theme to <html data-theme="...">; CSS variables do the rest.
  // Only an explicit toggle is persisted, so a first visit keeps following
  // the visitor's prefers-color-scheme setting.
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) => {
      const next: Theme = current === 'dark' ? 'light' : 'dark';
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // Theme still applies for this visit if storage is unavailable.
      }
      return next;
    });
  };

  // Scroll reveal: fade/rise sections in once as they enter the viewport.
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('.reveal');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const visibleReels =
    filter === 'All'
      ? reels
      : [...reels, ...extraReels].filter((r) => r.channel === filter);

  const onDownloadCv = () => {
    setDownloading(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setDownloading(false), 3000);
  };

  return (
    <div className="page">
      <header className="site-header">
        <a className="brand" href="#top">
          Sameer<span>Saleem</span>
        </a>
        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="site-nav"
        >
          <span aria-hidden="true">{menuOpen ? '✕' : '☰'}</span>
        </button>
        <nav
          id="site-nav"
          className={`site-nav${menuOpen ? ' open' : ''}`}
          aria-label="Sections"
        >
          {NAV.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          aria-pressed={theme === 'light'}
          title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
        </button>
        <a className="btn btn-nav" href="#contact">
          Hire me
        </a>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="hero">
          <div className="hero-3d-bg" aria-hidden="true">
            <span className="ring ring-1" />
            <span className="ring ring-2" />
            <span className="orb orb-1" />
            <span className="orb orb-2" />
            <span className="cube" />
          </div>
          <div className="hero-text reveal">
            <p className="eyebrow">{profile.availability}</p>
            <h1>{profile.name}</h1>
            <p className="role">{profile.role}</p>
            <p className="tagline">{profile.tagline}</p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#top-reels">
                ▶ Watch top reels
              </a>
              <a className="btn btn-ghost" href="#channels">
                Explore channels ↓
              </a>
              <a className="btn btn-ghost" href="#contact">
                Get in touch
              </a>
              <a
                className="btn btn-ghost"
                href={profile.cv}
                download="Sameer_Saleem_CV.pdf"
                onClick={onDownloadCv}
              >
                ⬇ Download CV
              </a>
              <a
                className="btn btn-ghost btn-linkedin"
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Sameer Saleem on LinkedIn"
                title="LinkedIn"
              >
                <LinkedInIcon />
                <span>LinkedIn</span>
              </a>
              <SameerKiKahaniYouTubeLink className="btn btn-ghost btn-youtube" />
              <a
                className="btn btn-ghost btn-instagram"
                href={profile.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Sameer on Instagram: ${profile.instagramHandle}`}
                title={`Instagram ${profile.instagramHandle}`}
              >
                <InstagramIcon />
                <span>{profile.instagramHandle}</span>
              </a>
            </div>
            {downloading && (
              <p className="download-note" role="status">
                Downloading — check your downloads folder
              </p>
            )}
            <div className="hero-location-socials">
              <p className="location">📍 {profile.location}</p>
              <div className="social-icons">
                <a
                  className="social-icon-btn"
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Sameer Saleem on LinkedIn"
                  title="LinkedIn"
                >
                  <LinkedInIcon />
                </a>
                <a
                  className="social-icon-btn"
                  href={profile.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Sameer on Instagram: ${profile.instagramHandle}`}
                  title={`Instagram ${profile.instagramHandle}`}
                >
                  <InstagramIcon />
                </a>
                <a
                  className="social-icon-btn"
                  href={profile.youtubeSameerKiKahani}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Sameer Ki Kahani on YouTube: @sameerkikahani"
                  title="Sameer Ki Kahani on YouTube"
                >
                  <YouTubeIcon />
                </a>
              </div>
            </div>
          </div>
          <div className="hero-photo-scene">
            <HeroReelPhone />
          </div>
        </section>

        {/* Stats bar + marquee ticker (under hero, before About) */}
        <div className="stats-bar reveal">
          {profile.stats.map((s) => (
            <div className="stat" key={s.label}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
        <div className="ticker" aria-label={TICKER_ITEMS.join(', ')}>
          <div className="ticker-track" aria-hidden="true">
            {[0, 1].map((copy) => (
              <div className="ticker-group" key={copy}>
                {TICKER_ITEMS.map((item) => (
                  <span className="ticker-item" key={`${copy}-${item}`}>
                    {item}
                    <span className="ticker-sep">✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* About */}
        <section id="about" className="section reveal">
          <p className="eyebrow">About</p>
          <h2>Performance creative, built with AI</h2>
          <div className="about-layout">
            <img className="about-photo" src={profile.photo} alt="Sameer Saleem" loading="lazy" />
            <div>
              {profile.about.map((paragraph) => (
                <p className="about-text" key={paragraph.slice(0, 32)}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* Channels */}
        <section id="channels" className="section reveal">
          <p className="eyebrow">Channels &amp; Work</p>
          <h2>Channels I run</h2>
          <div className="card-grid">
            {channels.map((channel) => (
              <TiltArticle className="card channel-card" key={channel.title} maxDeg={5}>
                {channel.thumbnail ? (
                  <div className="channel-thumb">
                    <img src={channel.thumbnail} alt="" loading="lazy" decoding="async" />
                    <span className="channel-thumb-shade" aria-hidden="true" />
                    <span className="channel-thumb-handle">{channel.handle}</span>
                  </div>
                ) : (
                  <div className="channel-thumb channel-thumb-branded" aria-hidden="true">
                    <span className="channel-thumb-monogram">R&amp;F</span>
                    <span className="channel-thumb-handle">AI Documentary Series</span>
                  </div>
                )}
                <p className="card-category">{channel.category}</p>
                <h3>{channel.title}</h3>
                <p className="card-handle">
                  {channel.handle}
                  {channel.followers ? ` · ${channel.followers}` : ''}
                </p>
                <p>{channel.description}</p>
                {channel.result && <p className="card-result">{channel.result}</p>}
                <p className="card-tech">{channel.tech}</p>
                {channel.link && (
                  <a href={channel.link} target="_blank" rel="noreferrer">
                    Open channel ↗
                  </a>
                )}
              </TiltArticle>
            ))}
          </div>
        </section>

        {/* Top Reels */}
        <section id="top-reels" className="section reveal">
          <p className="eyebrow">Top Reels</p>
          <h2>Six highest-liked reels</h2>
          <p className="section-intro">
            Ranked by likes across Sameer’s channels. Click a frame to play it here, or watch on
            Instagram.
          </p>
          <div className="filters" role="group" aria-label="Filter reels by channel">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                className={filter === f ? 'btn btn-filter is-active' : 'btn btn-filter'}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="reels-grid">
            {visibleReels.map((reel, i) => (
              <ReelCard key={reel.link} reel={reel} rank={filter === 'All' ? i + 1 : undefined} />
            ))}
          </div>
        </section>

        {/* Services */}
        <section id="services" className="section reveal">
          <p className="eyebrow">Services</p>
          <h2>What I can do for your brand</h2>
          <div className="card-grid">
            {services.map((service) => (
              <TiltArticle className="card" key={service.title} maxDeg={5}>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ul>
                  {service.deliverables.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </TiltArticle>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="section reveal">
          <p className="eyebrow">Skills</p>
          <h2>Skills &amp; tools</h2>
          <div className="skills-grid">
            {skills.map((skill) => (
              <div className="skill" key={skill.name}>
                <strong>{skill.name}</strong>
                <span>{skill.category}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="section reveal">
          <p className="eyebrow">Experience</p>
          <h2>Experience &amp; education</h2>
          <div className="timeline">
            {experience.map((item) => (
              <article className="timeline-item" key={item.role}>
                <p className="timeline-period">{item.period}</p>
                <h3>{item.role}</h3>
                <p className="card-handle">
                  {item.company} · {item.location}
                </p>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section contact reveal">
          <p className="eyebrow">Contact</p>
          <h2>Have a project in mind? Let’s build it together.</h2>
          <p className="section-intro">
            {profile.availability}. Based in {profile.location}.
          </p>
          <div className="hero-actions">
            <a className="btn btn-ghost" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a className="btn btn-ghost" href={profile.instagram} target="_blank" rel="noopener noreferrer">
              {profile.instagramHandle}
            </a>
            <SameerKiKahaniYouTubeLink className="btn btn-ghost btn-youtube" />
            <WhatsAppPhoneLink className="btn btn-ghost btn-whatsapp" />
            <a className="btn btn-primary" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <a
              className="btn btn-ghost"
              href={profile.cv}
              download="Sameer_Saleem_CV.pdf"
              onClick={onDownloadCv}
            >
              Download CV
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p>
          © {new Date().getFullYear()} {profile.name} · {profile.role}
        </p>
        <p className="footer-links">
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={profile.instagram} target="_blank" rel="noopener noreferrer">{profile.instagramHandle}</a>
          <SameerKiKahaniYouTubeLink className="footer-youtube" />
          <WhatsAppPhoneLink className="footer-whatsapp" />
        </p>
      </footer>
    </div>
  );
}
