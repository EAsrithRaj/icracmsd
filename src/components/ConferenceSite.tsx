import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { ArrowDown, ArrowRight, Atom, CalendarDays, ChevronDown, Clock3, ExternalLink, FlaskConical, Globe2, Layers3, Leaf, MapPin, Menu, Microscope, Orbit, Presentation, Search, UsersRound, X, Zap } from 'lucide-react';
import { accommodation } from '@/data/accommodation';
import { announcements } from '@/data/announcements';
import { committees } from '@/data/committees';
import { conference, programmeOutcomes } from '@/data/conference';
import { contact } from '@/data/contact';
import { dates } from '@/data/dates';
import { gallery } from '@/data/gallery';
import { links } from '@/data/links';
import { programme } from '@/data/programme';
import { registration } from '@/data/registration';
import { registrationStatus } from '@/data/registration';
import { researchAreas } from '@/data/research';
import { speakers } from '@/data/speakers';

import logoAsset from '@/assets/anurag-university-logo.png.asset.json';
const logoPath = logoAsset.url;

type Group = { label: string; items: { label: string; href: string }[] };
const groups: Group[] = [
  { label: 'About', items: [{ label: 'About ICRACMSD', href: '#about' }, { label: 'Research focus', href: '#research' }, { label: 'University', href: '#university' }, { label: 'Chemistry', href: '#chemistry' }] },
  { label: 'Speakers', items: [{ label: 'Keynote Speakers', href: '#speakers' }, { label: 'Invited Speakers', href: '#speakers' }, { label: 'Committee', href: '#committees' }] },
  { label: 'Conference', items: [{ label: 'Research Areas', href: '#research' }, { label: 'Programme', href: '#programme' }, { label: 'Important Dates', href: '#dates' }, { label: 'Call for Papers / Submission', href: '#submission' }, { label: 'Publication', href: '#publication' }] },
  { label: 'Participate', items: [{ label: 'Registration', href: '#registration' }, { label: 'Abstract Submission', href: '#submission' }] },
  { label: 'Info', items: [{ label: 'About Anurag University', href: '#university' }, { label: 'Department of Chemistry', href: '#chemistry' }, { label: 'Gallery', href: '#gallery' }, { label: 'Accommodation', href: '#accommodation' }, { label: 'Venue', href: '#venue' }] },
];

function goTo(id: string) {
  if (!id) return;
  document.querySelector(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function EmptyState({ title, description, icon = <Search /> }: { title: string; description: string; icon?: ReactNode }) {
  return <div className="empty-state" data-testid={`empty-${title.toLowerCase().replaceAll(' ', '-')}`}>
    <div className="empty-mark" aria-hidden="true">{icon}</div>
    <h3>{title}</h3>
    <p>{description}</p>
  </div>;
}

function Countdown({ className = '' }: { className?: string }) {
  const [now, setNow] = useState(() => Date.now());
  const start = useMemo(() => new Date(dates.startIso).getTime(), []);
  const end = useMemo(() => new Date(dates.endIso).getTime(), []);
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);
  const state = now < start ? 'before' : now < end ? 'during' : 'after';
  const remaining = state === 'before' ? Math.max(0, start - now) : Math.max(0, end - now);
  const totalSeconds = Math.floor(remaining / 1000);
  const units = {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
  const status = state === 'before' ? 'Conference Begins In' : state === 'during' ? 'Conference Is Live' : 'ICRACMSD-2026 Has Concluded';
  return <div className={`countdown-panel ${className}`.trim()} aria-label="Conference countdown">
        <div>
          <span className="eyebrow">Event clock · {dates.timezone}</span>
          <h3>{status}</h3>
          <p>{state === 'before' ? dates.displayStart : state === 'during' ? `Concludes ${dates.displayEnd}` : `${conference.dates} · Anurag University`}</p>
          <span className="countdown-status" data-testid="status-countdown">{state === 'before' ? 'Upcoming' : state === 'during' ? 'Live window' : 'Past event'}</span>
        </div>
        <div className="countdown-grid" aria-live="polite" data-testid="countdown-values">
          {Object.entries(units).map(([label, value]) => <div className="time-box" key={label}><span className="time-value">{String(value).padStart(2, '0')}</span><span className="time-label">{label}</span></div>)}
        </div>
      </div>;
}

function Header() {
  const [open, setOpen] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const choose = (href: string) => { setOpen(null); setMobileOpen(false); setMobileGroup(null); goTo(href); };
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(null);
        setMobileOpen(false);
        setMobileGroup(null);
      }
      if (event.key !== 'Tab' || !mobileOpen || !panelRef.current) return;
      const focusable = Array.from(panelRef.current.querySelectorAll<HTMLElement>('a, button'));
      if (!focusable.length) return;
      const first = focusable[0]!;
      const last = focusable[focusable.length - 1]!;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);
  useEffect(() => {
    if (!mobileOpen) return;
    const first = panelRef.current?.querySelector<HTMLElement>('a, button');
    first?.focus();
  }, [mobileOpen]);
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);
  return <>
    <div className="announcement" role="status" data-testid="announcement-bar"><span>{announcements[0]}</span></div>
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="container nav-inner">
        <a className="brand" href="#home" onClick={(e) => { e.preventDefault(); choose('#home'); }} data-testid="link-brand">
          <img src={logoPath} alt="Anurag University" />
          <span className="brand-rule" aria-hidden="true" />
          <span className="brand-conference"><strong>{conference.acronym}</strong><span>Recent Advances in Chemical Science</span></span>
        </a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          <a className="nav-link" href="#home" onClick={(e) => { e.preventDefault(); choose('#home'); }} data-testid="link-home">Home</a>
          {groups.map((group) => <div className="nav-menu" key={group.label}>
            <button type="button" aria-expanded={open === group.label} onClick={() => setOpen(open === group.label ? null : group.label)} data-testid={`button-menu-${group.label.toLowerCase()}`}>{group.label}<ChevronDown /></button>
            {open === group.label && <div className="dropdown" role="menu">{group.items.map((item) => <a href={item.href} role="menuitem" key={item.href} onClick={(e) => { e.preventDefault(); choose(item.href); }}>{item.label}</a>)}</div>}
          </div>)}
          <a className="nav-link" href="#contact" onClick={(e) => { e.preventDefault(); choose('#contact'); }} data-testid="link-contact">Contact</a>
          <a className="register-button" href={links.register} onClick={(e) => { e.preventDefault(); choose(links.register); }} data-testid="link-register">Register now <ArrowRight size={14} /></a>
        </nav>
        <button className="mobile-toggle" type="button" aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={mobileOpen} onClick={() => setMobileOpen(!mobileOpen)} data-testid="button-mobile-menu">{mobileOpen ? <X /> : <Menu />}</button>
      </div>
    </header>
    {mobileOpen && <div className="mobile-panel" ref={panelRef} role="dialog" aria-modal="true" aria-label="Mobile navigation">
      <a href="#home" onClick={(e) => { e.preventDefault(); choose('#home'); }} data-testid="mobile-link-home">Home</a>
      {groups.map((group) => <div className="mobile-group" key={group.label}>
        <button type="button" aria-expanded={mobileGroup === group.label} onClick={() => setMobileGroup(mobileGroup === group.label ? null : group.label)}>{group.label}<ChevronDown /></button>
        {mobileGroup === group.label && <div className="mobile-subnav">{group.items.map((item) => <a href={item.href} key={item.href} onClick={(e) => { e.preventDefault(); choose(item.href); }}>{item.label}</a>)}</div>}
      </div>)}
      <a href="#contact" onClick={(e) => { e.preventDefault(); choose('#contact'); }}>Contact</a>
      <a className="register-button" href="#registration" onClick={(e) => { e.preventDefault(); choose('#registration'); }}>Register now <ArrowRight size={14} /></a>
    </div>}
  </>;
}

function Hero() {
  return <section className="hero" id="home">
    <div className="hero-inner">
      <div className="reveal">
        <span className="hero-kicker">{conference.department}</span>
        <span className="hero-acronym">{conference.acronym}</span>
        <h1 className="display">Recent advances.<br /><em>Sustainable futures.</em></h1>
        <p className="hero-formal-title"><span>International Conference on</span><span>Recent Advances in Chemical Science,</span><span>Materials for Sustainable Development</span></p>
        <div className="event-meta">
          <span className="meta-chip"><CalendarDays /> {conference.dates}</span>
          <span className="meta-chip"><MapPin /> {conference.location}</span>
        </div>
        <Countdown className="countdown-panel--hero" />
        <div className="hero-actions">
          <a className="button-primary" href="#registration" onClick={(e) => { e.preventDefault(); goTo(links.register); }} data-testid="button-hero-register">Register now <ArrowRight size={15} /></a>
           <a className="button-outline" href="#submission" onClick={(e) => { e.preventDefault(); goTo('#submission'); }} data-testid="button-hero-submit">Submit abstract <ArrowRight size={15} /></a>
        </div>
      </div>
      <div className="hero-visual" aria-label="Abstract orbital scientific illustration">
        <div className="orbital"><span className="orbital-core" /><i className="orbit-node one" /><i className="orbit-node two" /><i className="orbit-node three" /></div>
        <span className="visual-label">CHEMICAL SCIENCE / 26</span>
      </div>
    </div>
    <div className="hero-foot">Scroll to explore <ArrowDown size={12} /></div>
  </section>;
}

function SectionHeader({ eyebrow, title, description, className = '' }: { eyebrow: string; title: string; description?: string; className?: string }) {
  return <div className={`section-heading ${className}`.trim()}>
    <span className="eyebrow">{eyebrow}</span>
    <h2 className="display">{title}</h2>
    {description && <p>{description}</p>}
  </div>;
}

function SafeLink({ href, children, className, onUnavailable }: { href: string; children: ReactNode; className: string; onUnavailable?: string }) {
  const [notice, setNotice] = useState(false);
  const available = Boolean(href.trim());
  return <a
    className={`${className}${available ? '' : ' is-unavailable'}`}
    href={available ? href : '#'}
    aria-disabled={!available}
    onClick={(event) => {
      if (!available) {
        event.preventDefault();
        setNotice(true);
      } else if (href.startsWith('#')) {
        event.preventDefault();
        goTo(href);
      }
    }}
  >
    <span>{notice && onUnavailable ? onUnavailable : children}</span>
  </a>;
}

const outcomeIcons = [Globe2, Atom, Layers3, UsersRound];
const researchIcons = [FlaskConical, Leaf, Atom, Layers3, Zap, Globe2, Zap, Layers3];

function OutcomeCards() {
  return <div className="outcomes-grid">
    {programmeOutcomes.map((outcome, index) => {
      const Icon = outcomeIcons[index % outcomeIcons.length]!;
      return <article className="outcome-card" key={outcome.number}>
        <div className="outcome-top"><span className="outcome-number">{outcome.number}</span><Icon size={21} strokeWidth={1.6} /></div>
        <h3>{outcome.title}</h3>
        <p>{outcome.description}</p>
      </article>;
    })}
  </div>;
}

function ResearchAreaCards() {
  return <div className="research-area-grid">
    {researchAreas.map((area, index) => {
      const Icon = researchIcons[index % researchIcons.length]!;
      return <article className="research-area-card" key={area.title}>
        <div className="research-area-icon"><Icon size={20} strokeWidth={1.6} /></div>
        <div><span className="research-area-number">0{index + 1}</span><h3>{area.title}</h3><p>{area.description}</p></div>
      </article>;
    })}
  </div>;
}

function ProgrammeTimeline({ day }: { day: typeof programme[number] }) {
  return <div className="programme-timeline" aria-label={`${day.label} programme`}>
    <div className="programme-table-head"><span>Time</span><span>Session</span><span>Type</span></div>
    {day.items.map((item, index) => <article className={`programme-row programme-row--${item.kind}`} key={`${item.time}-${item.title}-${index}`}>
      <time>{item.time}</time>
      <div className="programme-session"><span className="programme-dot" aria-hidden="true" /><h3>{item.title}</h3></div>
      <span className="programme-kind">{item.kind === 'opening' ? 'Opening' : item.kind === 'certificates' ? 'Closing' : item.kind}</span>
    </article>)}
  </div>;
}

export default function ConferenceSite() {
  const [activeDay, setActiveDay] = useState(programme[0]!.id);
  const selectedDay = programme.find((day) => day.id === activeDay) ?? programme[0]!;
  return <div className="site-shell">
    <Header />
    <main>
      <Hero />
      <section className="section about-section" id="about">
        <div className="container">
          <div className="about-grid about-editorial">
            <div className="about-intro"><span className="about-index">01 / ABOUT THE CONFERENCE</span><h2 className="display">ICRACMSD-2026</h2><p className="about-copy">A premier global platform for researchers, scientists, and industry leaders to exchange ideas in chemical sciences.</p><p className="about-copy about-copy--small">The meeting connects molecular innovation and environmental stewardship, bridging laboratory breakthroughs with scalable applications that prioritize the planet.</p></div>
            <div className="about-mark" aria-label="ICRACMSD 2026 scientific mark"><span>ICRACMSD</span><strong>2026</strong><div className="about-mark-orbit"><i /><i /><i /></div><small>CHEMICAL SCIENCE<br />MATERIALS / SUSTAINABILITY</small></div>
          </div>
          <div className="facts-strip">
            <div className="fact"><span className="fact-label">The meeting</span><span className="fact-value">Chemical science in exchange</span></div>
            <div className="fact"><span className="fact-label">The bridge</span><span className="fact-value">Laboratory to application</span></div>
            <div className="fact"><span className="fact-label">The place</span><span className="fact-value">Hyderabad · 2026</span></div>
          </div>
        </div>
      </section>
      <section className="section tinted outcomes-section" id="outcomes">
        <div className="container">
          <SectionHeader eyebrow="02 / CONFERENCE FOCUS" title="What this room is designed to move forward." description="Four stated outcomes shape the exchange: responsible science, current knowledge, interdisciplinary research, and stronger links between industry and academia." />
          <OutcomeCards />
        </div>
      </section>
      <section className="section research-section" id="research">
        <div className="container">
          <SectionHeader eyebrow="03 / RESEARCH AREAS" title="A broad field, held to a sustainable question." description="The conference covers recent developments in chemical sciences, materials, environmental science, and sustainability-oriented research." />
          <ResearchAreaCards />
        </div>
      </section>
      <section className="section" id="speakers"><div className="container"><div className="section-heading"><span className="eyebrow">03 / PEOPLE</span><h2 className="display">The room is ready for its voices.</h2><p>Speaker announcements will appear here when details are confirmed.</p></div>{speakers.length ? <div className="speaker-grid">{speakers.map((speaker) => <article className="speaker-card" key={speaker.name}><strong>{speaker.name}</strong><span>{speaker.role}</span></article>)}</div> : <EmptyState title="Speaker announcements coming soon" description="No speakers have been announced yet. This space is intentionally reserved for confirmed information." icon={<Microscope />} />}</div></section>
      <section className="section tinted programme-section" id="programme"><div className="container"><SectionHeader eyebrow="04 / CONFERENCE PROGRAMME" title="Two days, clearly held." description="Follow the supplied programme across a focused timeline. Times are presented as published for each conference day." /><div className="programme-tabs" role="tablist" aria-label="Conference programme days">{programme.map((day) => <button key={day.id} type="button" role="tab" aria-selected={activeDay === day.id} className={activeDay === day.id ? 'is-active' : ''} onClick={() => setActiveDay(day.id)}><span>{day.label}</span><strong>{day.date}</strong></button>)}</div><ProgrammeTimeline day={selectedDay} /></div></section>
      <section className="section dates-section" id="dates"><div className="container"><SectionHeader eyebrow="05 / IMPORTANT DATES" title="The dates we can confirm." description="Additional submission and registration dates will be announced." /><div className="confirmed-dates">{dates.confirmed.map((item, index) => <article className="confirmed-date" key={item.date}><span className="confirmed-date-index">0{index + 1}</span><CalendarDays size={20} /><div><time>{item.date}</time><h3>{item.label}</h3></div></article>)}</div></div></section>
      <section className="section submission-section" id="submission"><div className="container"><div className="submission-band"><div><span className="eyebrow">06 / CALL FOR PAPERS</span><h2 className="display">Bring the work that moves the field forward.</h2><p>The programme provides opportunities to present research through oral presentations, poster presentations, keynote lectures, and invited lectures.</p><div className="presentation-list"><span><Presentation size={15} /> Oral Presentations</span><span><Presentation size={15} /> Poster Presentations</span><span><Microscope size={15} /> Keynote Lecture</span><span><UsersRound size={15} /> Invited Lectures</span></div></div><div className="submission-actions"><SafeLink href={links.submit} className="button-primary" onUnavailable="Submission link coming soon">Submit abstract <ArrowRight size={15} /></SafeLink><SafeLink href={links.abstractTemplate} className="button-outline button-outline--dark" onUnavailable="Abstract template coming soon">Download abstract template <ExternalLink size={14} /></SafeLink><span className="safe-note">Submission instructions and deadlines will be published when confirmed.</span></div></div></div></section>
      <section className="section registration-section" id="registration"><div className="container"><SectionHeader eyebrow="07 / REGISTRATION" title="Choose your place in the exchange." description="Confirmed registration fees are listed below. Registration information and payment instructions will be updated once finalized." /><div className="registration-grid">{registration.map((item, index) => <article className="registration-card" key={item.audience}><div className="registration-card-top"><span>0{index + 1}</span><span className="registration-status">{registrationStatus === 'unknown' ? 'Details soon' : registrationStatus}</span></div><h3>{item.audience}</h3><strong>{item.fee}</strong><p>{item.description}</p><SafeLink href={links.registration} className="button-primary registration-cta" onUnavailable="Registration link coming soon">Register <ArrowRight size={15} /></SafeLink></article>)}</div><div className="registration-note"><Clock3 size={17} /><span>Registration information and payment instructions will be updated once finalized.</span></div><div className="publication-preview" id="publication"><div className="publication-preview-mark"><Orbit size={24} /></div><div><span className="eyebrow">PUBLICATION PREVIEW</span><h3>Selected research papers may be published in conference proceedings and Scopus/WoS-indexed journals.</h3><p>Publication details are subject to confirmation.</p></div><ArrowRight size={18} /></div></div></section>
      <section className="section" id="committees"><div className="container"><div className="section-heading"><span className="eyebrow">09 / COMMITTEES</span><h2 className="display">The people behind the programme.</h2></div>{committees.length ? <div className="two-col">{committees.map((item) => <article className="info-card" key={item.title}><h3>{item.title}</h3><p>{item.description}</p></article>)}</div> : <EmptyState title="Committee information coming soon" description="Confirmed committee details will be published here." icon={<Microscope />} />}</div></section>
      <section className="section tinted" id="university"><div className="container"><div className="two-col"><div className="section-heading" style={{ marginBottom: 0 }}><span className="eyebrow">10 / HOST UNIVERSITY</span><h2 className="display">Anurag University</h2><p>{conference.location}. The university brand mark anchors this conference foundation.</p></div><div className="info-card"><img src={logoPath} alt="Anurag University logo" loading="lazy" style={{ width: 'min(100%, 320px)', height: 'auto' }} /><p style={{ marginTop: 24 }}>ICRACMSD-2026 is organized by the Department of Chemistry, Anurag University.</p></div></div></div></section>
      <section className="section" id="chemistry"><div className="container"><div className="research-grid"><article className="research-feature"><span className="research-index">11 / DEPARTMENT</span><h3>Department of Chemistry</h3><p>Organizer of the International Conference on Recent Advances in Chemical Science, Materials for Sustainable Development.</p></article><EmptyState title="Department information coming soon" description="Additional department information will be added when confirmed." icon={<Microscope />} /></div></div></section>
      <section className="section tinted" id="gallery"><div className="container"><div className="section-heading"><span className="eyebrow">12 / GALLERY</span><h2 className="display">A visual record, when there is one to share.</h2></div>{gallery.length ? <div className="speaker-grid">{gallery.map((item) => <img key={item.src} src={item.src} alt={item.alt} loading="lazy" />)}</div> : <EmptyState title="Gallery coming soon" description="No conference images have been published yet. This gallery will remain quiet until there is a confirmed visual record." icon={<Search />} />}</div></section>
      <section className="section" id="accommodation"><div className="container"><div className="two-col"><div className="section-heading" style={{ marginBottom: 0 }}><span className="eyebrow">13 / STAY</span><h2 className="display">Make room for the work.</h2><p>Accommodation information will be added here when arrangements are confirmed.</p></div>{accommodation.length ? <div className="two-col">{accommodation.map((item) => <article className="info-card" key={item.title}><h3>{item.title}</h3><p>{item.description}</p></article>)}</div> : <EmptyState title="Accommodation details coming soon" description="No accommodation recommendations or arrangements have been published yet." icon={<MapPin />} />}</div></div></section>
      <section className="section tinted" id="venue"><div className="container"><div className="location-band"><div className="location-copy"><span className="eyebrow">14 / VENUE</span><h3>Anurag University</h3><p>Hyderabad, Telangana, India</p><p style={{ marginTop: 14, fontSize: '.76rem' }}>Detailed venue information will be published when confirmed.</p></div><div className="location-placeholder" aria-label="Abstract venue placeholder"><span className="location-label">Hyderabad · Telangana · India</span></div></div></div></section>
      <section className="section" id="contact"><div className="container"><div className="section-heading"><span className="eyebrow">15 / CONTACT</span><h2 className="display">A direct line will be added here.</h2><p>{contact.label}</p></div><EmptyState title="Contact channel not configured" description="No contact information has been published. This foundation does not invent an email address or URL." icon={<ExternalLink />} /></div></section>
    </main>
    <footer className="footer"><div className="container"><div className="footer-grid"><div className="footer-brand"><img src={logoPath} alt="Anurag University" loading="lazy" /><p>{conference.title}<br />{conference.dates} · {conference.location}</p></div><div><h3>Explore</h3><a href="#about">About</a><a href="#programme">Programme</a><a href="#registration">Registration</a><a href="#venue">Venue</a></div><div><h3>Participate</h3><a href="#submission">Submit abstract</a><a href="#speakers">Speakers</a><a href="#contact">Contact</a></div></div><div className="footer-bottom"><span>{conference.acronym} · Organized by {conference.department}</span><span>Scientific meeting · 2026</span></div></div></footer>
  </div>;
}