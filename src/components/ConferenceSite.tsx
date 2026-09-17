import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { ArrowDown, ArrowRight, Atom, CalendarDays, ChevronDown, Clock3, ExternalLink, FlaskConical, Globe2, Layers3, Leaf, MapPin, Menu, Microscope, Orbit, Presentation, Search, UsersRound, X, Zap } from 'lucide-react';
import { accommodation } from '@/data/accommodation';
import { announcements } from '@/data/announcements';
import { committeeGroups } from '@/data/committees';
import { publication } from '@/data/publication';
import { conference, programmeOutcomes } from '@/data/conference';
import { contact } from '@/data/contact';
import { dates } from '@/data/dates';
import { gallery } from '@/data/gallery';
import { links } from '@/data/links';
import { programme } from '@/data/programme';
import { registration } from '@/data/registration';
import { registrationStatus } from '@/data/registration';
import { researchAreas } from '@/data/research';
import { speakers, speakerGroups } from '@/data/speakers';

import logoAsset from '@/assets/anurag-university-logo.png.asset.json';
const logoPath = logoAsset.url;

type Group = { label: string; items: { label: string; href: string }[] };
const groups: Group[] = [
  { label: 'About', items: [{ label: 'About ICRACMSD', href: '#about' }, { label: 'Research focus', href: '#research' }, { label: 'University', href: '#university' }, { label: 'Chemistry', href: '#chemistry' }] },
  { label: 'Speakers', items: [{ label: 'Keynote Speakers', href: '#speakers' }, { label: 'Invited Speakers', href: '#speakers' }, { label: 'Committee', href: '#committees' }] },
  { label: 'Conference', items: [{ label: 'Research Areas', href: '#research' }, { label: 'Programme', href: '#programme' }, { label: 'Important Dates', href: '#dates' }, { label: 'Call for Papers / Submission', href: '#submission' }, { label: 'Publication', href: '#publication' }] },
  { label: 'Participate', items: [{ label: 'Registration', href: '#registration' }, { label: 'Manuscript Submission', href: '#submission' }] },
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
  const [now, setNow] = useState<number | null>(null);
  const start = useMemo(() => new Date(dates.startIso).getTime(), []);
  const end = useMemo(() => new Date(dates.endIso).getTime(), []);
  useEffect(() => {
    setNow(Date.now());
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);
  const current = now ?? start;
  const state = current < start ? 'before' : current < end ? 'during' : 'after';
  const remaining = state === 'before' ? Math.max(0, start - current) : Math.max(0, end - current);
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
          <a className="register-button" href={links.registration} target="_blank" rel="noopener noreferrer" data-testid="link-register">Register now <ArrowRight size={14} /></a>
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
      <a className="register-button" href={links.registration} target="_blank" rel="noopener noreferrer" onClick={() => setMobileOpen(false)}>Register now <ArrowRight size={14} /></a>
    </div>}
  </>;
}

function Hero() {
  return <section className="hero" id="home">
    <div className="hero-inner">
      <div className="reveal">
        <span className="hero-kicker">{conference.department}</span>
        <h1 className="display hero-title">{conference.acronym}</h1>
        <p className="hero-formal-title"><span>International Conference on</span><span>Recent Advances in Chemical Science,</span><span>Materials for Sustainable Development</span></p>
        <div className="event-meta">
          <span className="meta-chip"><CalendarDays /> {conference.dates}</span>
          <span className="meta-chip"><MapPin /> {conference.location}</span>
        </div>
        <Countdown className="countdown-panel--hero" />
        <div className="hero-actions">
          <a className="button-primary" href={links.registration} target="_blank" rel="noopener noreferrer" data-testid="button-hero-register">Register now <ArrowRight size={15} /></a>
          <a className="button-outline" href={links.manuscriptSubmission} target="_blank" rel="noopener noreferrer" data-testid="button-hero-submit">Submit manuscript <ArrowRight size={15} /></a>
        </div>
      </div>
      <div className="hero-visual" aria-label="Abstract orbital scientific illustration">
        <div className="orbital"><span className="orbital-core" /><i className="orbit-node one" /><i className="orbit-node two" /><i className="orbit-node three" /></div>
        <span className="visual-label">CHEMICAL SCIENCE / 26</span>
      </div>
    </div>
    <div className="hero-foot">Scroll for details <ArrowDown size={12} /></div>
  </section>;
}

function SectionHeader({ eyebrow, description, className = '' }: { eyebrow: string; description?: string; className?: string }) {
  return <div className={`section-heading ${className}`.trim()}>
    <h2 className="section-title">{eyebrow}</h2>
    {description && <p>{description}</p>}
  </div>;
}

function SafeLink({
  href,
  children,
  className,
  onUnavailable,
  'data-testid': testId,
}: {
  href: string;
  children: ReactNode;
  className: string;
  onUnavailable?: string;
  'data-testid'?: string;
}) {
  const [notice, setNotice] = useState(false);
  const available = Boolean(href.trim());
  const isExternal = available && (href.startsWith('http://') || href.startsWith('https://'));
  return <a
    className={`${className}${available ? '' : ' is-unavailable'}`}
    href={available ? href : '#'}
    target={isExternal ? '_blank' : undefined}
    rel={isExternal ? 'noopener noreferrer' : undefined}
    aria-disabled={!available}
    data-testid={testId}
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
        <div className="outcome-top"><Icon size={21} strokeWidth={1.6} /></div>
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
        <div><h3>{area.title}</h3><p>{area.description}</p></div>
      </article>;
    })}
  </div>;
}

function ProgrammeTimeline({ day }: { day: typeof programme[number] }) {
  return <div className="programme-timeline programme-timeline--simple" aria-label={`${day.label} programme`}>
    <div className="programme-table-head"><span>Time</span><span>Session</span></div>
    {day.items.map((item, index) => <article className="programme-row" key={`${item.time}-${item.title}-${index}`}>
      <time>{item.time}</time>
      <div className="programme-session"><span className="programme-dot" aria-hidden="true" /><h3>{item.title}</h3></div>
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
          <SectionHeader eyebrow="About the conference" />
          <div className="about-grid about-editorial">
            <div className="about-intro">
              <p className="about-copy">ICRACMSD-2026 brings together researchers, academicians, scientists and industry professionals working in chemical sciences and materials for sustainable development. The two-day programme covers molecular innovation, green synthesis, nanomaterials and functional materials, with keynote, invited, oral and poster sessions.</p>
              <p className="about-copy about-copy--small">The conference treats environmental stewardship as an integral part of chemical research and gives particular attention to the path from laboratory results to scalable industrial application. Participation from industry alongside academic researchers is intended to support interdisciplinary work and technology transfer.</p>
            </div>
            <aside className="about-facts" aria-label="Conference details">
              <div className="about-fact about-fact--date">
                <strong>18–19 </strong>
                <span className="about-fact-month">December</span>
                <span className="about-fact-year">2026</span>
              </div>
              <div className="about-fact">
                <span className="about-fact-label">Venue:</span>
                <span className="about-fact-value">Anurag University, Hyderabad, Telangana, India</span>
              </div>
              <div className="about-fact">
                <span className="about-fact-label">Organised by </span>
                <span className="about-fact-value">Department of Chemistry, Anurag University</span>
              </div>
            </aside>
          </div>
        </div>
      </section>
      <section className="section tinted outcomes-section" id="outcomes">
        <div className="container">
          <SectionHeader eyebrow="Conference focus" />
          <OutcomeCards />
        </div>
      </section>
      <section className="section research-section" id="research">
        <div className="container">
          <SectionHeader eyebrow="Research areas" />
          <ResearchAreaCards />
        </div>
      </section>
      <section className="section" id="speakers"><div className="container"><SectionHeader eyebrow="Speakers" />{speakers.length ? speakerGroups.map((group) => {
        const people = speakers.filter((speaker) => speaker.status === group.status);
        if (!people.length) return null;
        return <div className="speaker-group" key={group.status}>
          <span className="eyebrow">{group.label}</span>
          <div className="speaker-grid">{people.map((speaker) => <article className={`speaker-card${group.status === 'Speaker' ? ' speaker-card--keynote' : ''}`} key={speaker.name}>
            <div className="speaker-portrait" aria-hidden="true"><Microscope size={22} strokeWidth={1.5} /></div>
            <strong>{speaker.name}</strong>
            {speaker.role && <span>{speaker.role}</span>}
            {speaker.organisation.map((line) => <span className="speaker-org" key={line}>{line}</span>)}
          </article>)}</div>
        </div>;
      }) : <EmptyState title="To be announced" description="Keynote and invited speaker details will be updated once confirmed." icon={<Microscope />} />}</div></section>
      <section className="section tinted programme-section" id="programme"><div className="container"><SectionHeader eyebrow="Programme" /><div className="programme-tabs" role="tablist" aria-label="Conference programme days">{programme.map((day) => <button key={day.id} type="button" role="tab" aria-selected={activeDay === day.id} className={activeDay === day.id ? 'is-active' : ''} onClick={() => setActiveDay(day.id)}><span>{day.label}</span><strong>{day.date}</strong></button>)}</div><ProgrammeTimeline day={selectedDay} /></div></section>
      <section className="section dates-section" id="dates"><div className="container"><SectionHeader eyebrow="Important dates" /><div className="confirmed-dates">{dates.confirmed.map((item) => <article className="date-card" key={item.label}>
        <span className="date-card-day">{item.day}</span>
        <div className="date-card-meta"><span>{item.month}</span><span>{item.year}</span></div>
        <h3>{item.label}</h3>
      </article>)}</div></div></section>
      <section className="section submission-section" id="submission"><div className="container"><div className="submission-band"><div><span className="eyebrow">Call for papers</span><p className="submission-lede">Researchers and participants are invited to contribute to the conference through oral and poster presentations.</p><div className="presentation-list"><span><Presentation size={15} /> Oral presentation</span><span><Layers3 size={15} /> Poster presentation</span></div></div><div className="submission-actions"><SafeLink href={links.manuscriptSubmission} className="button-primary" onUnavailable="Submission link to be announced" data-testid="button-submit-manuscript">Submit manuscript <ArrowRight size={15} /></SafeLink><span className="submission-templates-label">ABSTRACT TEMPLATES</span><div className="abstract-templates-group"><SafeLink href={links.abstractTemplateJoPC} className="button-outline button-outline--dark" onUnavailable="Abstract template to be announced" data-testid="button-abstract-template-jopc">Abstract template — JoPC <ExternalLink size={14} /></SafeLink><SafeLink href={links.abstractTemplateAJC} className="button-outline button-outline--dark" onUnavailable="Abstract template to be announced" data-testid="button-abstract-template-ajc">Abstract template — AJC <ExternalLink size={14} /></SafeLink></div><span className="safe-note">Submission instructions and deadlines will be updated once confirmed.</span></div></div></div></section>
      <section className="section registration-section" id="registration"><div className="container"><SectionHeader eyebrow="Registration" /><div className="registration-grid">{registration.map((item) => <article className="registration-card" key={item.audience}><div className="registration-card-top"><span>Participant category</span><span className="registration-status">{registrationStatus === 'open' ? 'Registration open' : registrationStatus === 'unknown' ? 'To be announced' : registrationStatus}</span></div><h3>{item.audience}</h3><strong>{item.fee}<span className="registration-fee-label">Registration fee</span></strong><p>{item.description}</p><SafeLink href={links.registration} className="button-primary registration-cta" onUnavailable="Registration link to be announced">Register <ArrowRight size={15} /></SafeLink></article>)}</div><div className="registration-info"><div className="registration-info-mark"><Clock3 size={18} /></div><div><span className="eyebrow">Registration information</span><p>Detailed registration and payment instructions will be updated once finalized.</p></div></div><div className="publication-preview" id="publication"><div className="publication-preview-mark"><Orbit size={24} /></div><div className="publication-content"><span className="eyebrow">{publication.title}</span><p className="publication-statement">{publication.statement}</p><div className="publication-logos">{publication.indexingLogos.map((logo) => <div className="publication-logo-item" key={logo.name}><img src={logo.src} alt={logo.alt} loading="lazy" /></div>)}</div></div></div></div></section>
      <section className="section committee-section" id="committees"><div className="container"><SectionHeader eyebrow="Committee" />{committeeGroups.map((group) => <div className="committee-group" key={group.id}>
        <span className="eyebrow">{group.label}</span>
        <div className={`committee-list committee-list--${group.variant}`}>{group.members.map((member) => <article className="committee-person" key={`${group.id}-${member.name}`}>
          <strong>{member.name}</strong>
          {member.affiliation && <span>{member.affiliation}</span>}
        </article>)}</div>
      </div>)}</div></section>
      <section className="section tinted" id="university"><div className="container"><SectionHeader eyebrow="Host university" /><div className="two-col"><div className="info-card"><h3>Anurag University</h3><p>{conference.location}. ICRACMSD-2026 is hosted on the university campus.</p></div><div className="info-card"><img src={logoPath} alt="Anurag University logo" loading="lazy" style={{ width: 'min(100%, 280px)', height: 'auto' }} /><p style={{ marginTop: 24 }}>Organised by the Department of Chemistry, Anurag University.</p></div></div></div></section>
      <section className="section" id="chemistry"><div className="container"><SectionHeader eyebrow="Department of Chemistry" /><div className="two-col"><div className="info-card"><h3>Organising department</h3><p>The Department of Chemistry, Anurag University organises the International Conference on Recent Advances in Chemical Science, Materials for Sustainable Development.</p></div><EmptyState title="To be announced" description="Further department details will be updated once confirmed." icon={<Microscope />} /></div></div></section>
      <section className="section tinted" id="gallery"><div className="container"><SectionHeader eyebrow="Gallery" />{gallery.length ? <div className="speaker-grid">{gallery.map((item) => <img key={item.src} src={item.src} alt={item.alt} loading="lazy" />)}</div> : <EmptyState title="To be announced" description="Conference images will be published here." icon={<Search />} />}</div></section>
      <section className="section" id="accommodation"><div className="container"><SectionHeader eyebrow="Accommodation" />{accommodation.length ? <div className="two-col">{accommodation.map((item) => <article className="info-card" key={item.title}><h3>{item.title}</h3>{item.description && <p>{item.description}</p>}</article>)}</div> : <EmptyState title="To be announced" description="Accommodation details will be updated once arrangements are confirmed." icon={<MapPin />} />}</div></section>
      <section className="section tinted" id="venue"><div className="container"><div className="location-band"><div className="location-copy"><span className="eyebrow">Venue</span><h3>Anurag University</h3><p>Hyderabad, Telangana, India</p><p style={{ marginTop: 14, fontSize: '.76rem' }}>Detailed venue information will be updated once confirmed.</p></div><div className="location-placeholder" aria-label="Abstract venue placeholder"><span className="location-label">Hyderabad · Telangana · India</span></div></div></div></section>
      <section className="section" id="contact"><div className="container"><SectionHeader eyebrow="Contact" description={contact.label} /><div className="two-col">{contact.people.map((person) => <article className="info-card" key={person.name}><span className="eyebrow">{person.role}</span><h3>{person.name}</h3><p>{person.affiliation}</p>{person.email && <p className="contact-email">email: <a href={`mailto:${person.email}`}>{person.email}</a></p>}{person.phone && <p><a href={`tel:+91${person.phone}`}>{person.phone}</a></p>}</article>)}</div></div></section>
    </main>
    <footer className="footer"><div className="container"><div className="footer-grid"><div className="footer-brand"><img src={logoPath} alt="Anurag University" loading="lazy" /><p>{conference.title}<br />{conference.dates} · {conference.location}</p></div><div><h3>Explore</h3><a href="#about">About</a><a href="#programme">Programme</a><a href="#registration">Registration</a><a href="#venue">Venue</a></div><div><h3>Participate</h3><a href="#submission">Submit manuscript</a><a href="#speakers">Speakers</a><a href="#contact">Contact</a></div></div><div className="footer-bottom"><span>{conference.acronym} · Organized by {conference.department}</span><span>18–19 December 2026</span></div></div></footer>
  </div>;
}