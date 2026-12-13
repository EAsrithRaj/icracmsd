import { useEffect, useMemo, useRef, useState, useCallback, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowRight,
  CalendarDays,
  ChevronDown,
  Clock3,
  ExternalLink,
  ExternalLink as MapIcon,
  FileText,
  FlaskConical,
  Layers3,
  Leaf,
  MapPin,
  Menu,
  Microscope,
  Orbit,
  Presentation,
  Search,
  User,
  X,
  Zap,
} from "lucide-react";
import { accommodation } from "@/data/accommodation";
import { announcements } from "@/data/announcements";
import { committeeGroups } from "@/data/committees";
import { publication } from "@/data/publication";
import { conference, programmeOutcomes } from "@/data/conference";
import { contact } from "@/data/contact";
import { dates } from "@/data/dates";
import { galleryImages } from "@/data/gallery";
import { links } from "@/data/links";
import { programme } from "@/data/programme";
import { registration } from "@/data/registration";
import { registrationStatus } from "@/data/registration";
import { researchAreas } from "@/data/research";
import { speakers } from "@/data/speakers";
import PixelCard from "./PixelCard";
import Counter from "./Counter";
import AnimatedContent from "./AnimatedContent";
import MolecularField from "./MolecularField";

const logoSquarePath = "/anurag-university-logo-square.png";
const logoHorizontalPath = "/anurag-university-logo-horizontal.png";

type Group = { label: string; items: { label: string; href: string }[] };
const groups: Group[] = [
  {
    label: "About",
    items: [
      { label: "About ICRACMSD", href: "#about" },
      { label: "Research Areas", href: "#research" },
    ],
  },
  {
    label: "Speakers",
    items: [
      { label: "Speakers", href: "#speakers" },
      { label: "Committee", href: "#committees" },
    ],
  },
  {
    label: "Conference",
    items: [
      { label: "Programme", href: "#programme" },
      { label: "Important Dates", href: "#dates" },
      { label: "Call for Papers", href: "#submission" },
      { label: "Publication", href: "#publication" },
    ],
  },
  {
    label: "Participate",
    items: [
      { label: "Registration", href: "#registration" },
      { label: "Manuscript Submission", href: "#submission" },
    ],
  },
  {
    label: "Info",
    items: [
      { label: "Gallery", href: "#gallery" },
      { label: "Accommodation", href: "#accommodation" },
      { label: "Venue", href: "#venue" },
    ],
  },
];

function goTo(id: string) {
  if (!id) return;
  document.querySelector(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function EmptyState({
  title,
  description,
  icon = <Search />,
}: {
  title: string;
  description: string;
  icon?: ReactNode;
}) {
  return (
    <div className="empty-state" data-testid={`empty-${title.toLowerCase().replaceAll(" ", "-")}`}>
      <div className="empty-mark" aria-hidden="true">
        {icon}
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isStarted: boolean;
}

const CONFERENCE_START_TIMESTAMP = new Date(dates.startIso).getTime();

function calculateTimeRemaining(targetTimestamp: number): TimeRemaining {
  const diff = targetTimestamp - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isStarted: true };
  }
  const totalSeconds = Math.floor(diff / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    isStarted: false,
  };
}

function Countdown({ className = "" }: { className?: string }) {
  const [time, setTime] = useState<TimeRemaining>(() =>
    calculateTimeRemaining(CONFERENCE_START_TIMESTAMP),
  );

  useEffect(() => {
    const initial = calculateTimeRemaining(CONFERENCE_START_TIMESTAMP);
    setTime(initial);
    if (initial.isStarted) return;

    const timer = window.setInterval(() => {
      const updated = calculateTimeRemaining(CONFERENCE_START_TIMESTAMP);
      setTime(updated);
      if (updated.isStarted) {
        window.clearInterval(timer);
      }
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  if (time.isStarted) {
    return (
      <div className={`countdown-panel ${className}`.trim()} aria-label="Conference status">
        <div className="countdown-started-panel" data-testid="countdown-started">
          <div className="countdown-started-badge">
            <span className="countdown-started-dot" />
            <span>Event in Progress</span>
          </div>
          <h3 className="countdown-started-title">ICRACMSD-2026 Has Begun</h3>
          <p className="countdown-started-subtitle">
            18–19 December 2026 · Department of Chemistry, Anurag University
          </p>
        </div>
      </div>
    );
  }

  const units = [
    { label: "Days", value: time.days },
    { label: "Hours", value: time.hours },
    { label: "Minutes", value: time.minutes },
    { label: "Seconds", value: time.seconds },
  ];

  return (
    <div className={`countdown-panel ${className}`.trim()} aria-label="Conference countdown">
      <div className="countdown-grid" aria-live="polite" data-testid="countdown-values">
        {units.map((unit, i) => (
          <div className={`time-box ${i === 3 ? "accent" : ""}`} key={unit.label}>
            <span className="time-value">
              <Counter
                value={unit.value}
                minDigits={2}
                intro={false}
                duration={0.5}
                bounce={0.1}
                fontSize="inherit"
                textColor={i === 3 ? "#BF1020" : "#1E2D5C"}
                motionBlur={false}
              />
            </span>
            <span className="time-label">{unit.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const choose = (href: string) => {
    setOpen(null);
    setMobileOpen(false);
    setMobileGroup(null);
    goTo(href);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
        <div className="container nav-inner">
          <a
            className="brand"
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              choose("#home");
            }}
            data-testid="link-brand"
          >
            <img src={logoHorizontalPath} alt="Anurag University" className="brand-logo-desktop" />
            <img src={logoSquarePath} alt="Anurag University" className="brand-logo-mobile" />
            <div className="brand-conference">
              <strong>{conference.acronym}</strong>
              <span>Department of Chemistry · Anurag University</span>
            </div>
          </a>
          <nav className="desktop-nav" aria-label="Primary navigation">
            <a
              className="nav-link"
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                choose("#about");
              }}
            >
              About
            </a>
            <a
              className="nav-link"
              href="#research"
              onClick={(e) => {
                e.preventDefault();
                choose("#research");
              }}
            >
              Research
            </a>
            <a
              className="nav-link"
              href="#speakers"
              onClick={(e) => {
                e.preventDefault();
                choose("#speakers");
              }}
            >
              Speakers
            </a>
            <a
              className="nav-link"
              href="#programme"
              onClick={(e) => {
                e.preventDefault();
                choose("#programme");
              }}
            >
              Schedule
            </a>
            <a
              className="nav-link"
              href={links.paperPresentationPdf}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="link-paper-presentation-pdf"
            >
              Paper Presentation PDF
            </a>
            <a
              className="nav-link"
              href="#submission"
              onClick={(e) => {
                e.preventDefault();
                choose("#submission");
              }}
            >
              Submit
            </a>
            <a className="nav-link" href={links.brochure} target="_blank" rel="noopener noreferrer">
              Brochure
            </a>
            <a
              className="nav-link"
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                choose("#contact");
              }}
            >
              Contact
            </a>
          </nav>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <a
              className="button-primary"
              href={links.registration}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="link-register"
            >
              Register now <ArrowRight size={14} />
            </a>
            <button
              className="mobile-toggle"
              type="button"
              aria-label="Menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(!mobileOpen)}
              data-testid="button-mobile-menu"
            >
              {mobileOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      {mobileOpen && (
        <div
          className="mobile-panel"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          {groups.map((group) => (
            <div className="mobile-group" key={group.label}>
              <button
                type="button"
                aria-expanded={mobileGroup === group.label}
                onClick={() => setMobileGroup(mobileGroup === group.label ? null : group.label)}
              >
                {group.label}
                <ChevronDown />
              </button>
              {mobileGroup === group.label && (
                <div className="mobile-subnav">
                  {group.items.map((item) => (
                    <a
                      href={item.href}
                      key={item.href + item.label}
                      onClick={(e) => {
                        e.preventDefault();
                        choose(item.href);
                      }}
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
          <a
            href={links.paperPresentationPdf}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            data-testid="mobile-link-paper-presentation-pdf"
          >
            Paper Presentation PDF
          </a>
          <a
            href={links.brochure}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
          >
            Brochure
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              choose("#contact");
            }}
          >
            Contact
          </a>
        </div>
      )}
    </>
  );
}

function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  return (
    <section className="hero hero-molecular-bg" id="home" ref={heroRef}>
      <MolecularField containerRef={heroRef} />
      <div className="hero-inner">
        <div className="container reveal">
          <AnimatedContent
            trigger="mount"
            distance={24}
            duration={0.85}
            ease="power3.out"
            stagger={0.12}
            staggerFrom="start"
          >
            <h1 className="text-display-xl hero-title">
              ICRACMSD<span>-2026</span>
            </h1>
            <p className="hero-formal-title">
              International Conference on Recent Advances in Chemical Science, Materials for
              Sustainable Development
            </p>
            <p className="hero-department">Organized by {conference.department}</p>

            <Countdown className="countdown-panel--hero" />

            <div className="hero-actions">
              <a
                className="button-primary hero-schedule-cta"
                href={links.paperPresentationPdf}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="button-hero-paper-schedule"
              >
                <FileText size={16} aria-hidden="true" />
                <span>View Paper Presentation Schedule</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </AnimatedContent>

          <AnimatedContent
            trigger="mount"
            distance={20}
            duration={0.85}
            delay={0.6}
            stagger={0.08}
            staggerFrom="start"
            className="summary-strip"
          >
            <div className="summary-item accent">
              <span className="summary-label">Conference Dates</span>
              <span className="summary-val">{conference.dates}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Summit Venue</span>
              <span className="summary-val">Anurag University, Hyderabad</span>
            </div>
            <div className="summary-item accent">
              <span className="summary-label">Indexed Publications</span>
              <span className="summary-val">WoS & Scopus Journals</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Summit Mode</span>
              <span className="summary-val">In-Person Academic Summit</span>
            </div>
          </AnimatedContent>
        </div>
      </div>
    </section>
  );
}

function SafeLink({
  href,
  children,
  className,
  style,
  onUnavailable,
  "data-testid": testId,
}: {
  href: string;
  children: ReactNode;
  className: string;
  style?: React.CSSProperties;
  onUnavailable?: string;
  "data-testid"?: string;
}) {
  const [notice, setNotice] = useState(false);
  const available = Boolean(href.trim());
  const isExternal = available && (href.startsWith("http://") || href.startsWith("https://"));
  return (
    <a
      className={`${className}${available ? "" : " is-unavailable"}`}
      style={style}
      href={available ? href : "#"}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      aria-disabled={!available}
      data-testid={testId}
      onClick={(event) => {
        if (!available) {
          event.preventDefault();
          setNotice(true);
        } else if (href.startsWith("#")) {
          event.preventDefault();
          goTo(href);
        }
      }}
    >
      <span>{notice && onUnavailable ? onUnavailable : children}</span>
    </a>
  );
}

function ProgrammeTimeline({ day }: { day: (typeof programme)[number] }) {
  return (
    <AnimatedContent
      key={day.id}
      className="programme-timeline"
      role="tabpanel"
      aria-label={`${day.label} — ${day.date}`}
      style={{ maxWidth: 880, margin: "32px auto 0" }}
      distance={24}
      duration={0.65}
      ease="power3.out"
      blur={2}
      threshold={0.12}
      stagger={0.05}
      staggerFrom="start"
    >
      {day.items.map((item, index) => (
        <article
          className={`programme-row programme-row--${item.kind}`}
          key={`${day.id}-${item.time}-${item.title}-${index}`}
        >
          <time>{item.time}</time>
          <div className="programme-session">
            <span className="programme-dot" aria-hidden="true" />
            <div className="programme-content">
              {item.session && <span className="programme-session-badge">{item.session}</span>}
              <h3>{item.title}</h3>
              {item.speaker && <p className="programme-speaker">{item.speaker}</p>}
              {item.subtitle && <p className="programme-subtitle">{item.subtitle}</p>}
            </div>
          </div>
        </article>
      ))}
    </AnimatedContent>
  );
}

function GalleryLightbox({
  images,
  initialIndex,
  onClose,
}: {
  images: typeof galleryImages;
  initialIndex: number;
  onClose: () => void;
}) {
  const [index, setIndex] = useState(initialIndex);
  const image = images[index];
  const total = images.length;
  const goPrev = useCallback(() => setIndex((i) => (i - 1 + total) % total), [total]);
  const goNext = useCallback(() => setIndex((i) => (i + 1) % total), [total]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose, goPrev, goNext]);
  if (!image) return null;
  return (
    <div className="lightbox-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="lightbox-inner" onClick={(e) => e.stopPropagation()}>
        <button className="lightbox-close" onClick={onClose} aria-label="Close lightbox">
          <X size={20} />
        </button>
        <button className="lightbox-prev" onClick={goPrev} aria-label="Previous image">
          ‹
        </button>
        <img src={image.src} alt={image.alt} className="lightbox-image" />
        <button className="lightbox-next" onClick={goNext} aria-label="Next image">
          ›
        </button>
        <div className="lightbox-footer">
          <span className="lightbox-counter">
            {index + 1} / {total}
          </span>
          {image.caption && <span className="lightbox-caption">{image.caption}</span>}
        </div>
      </div>
    </div>
  );
}

function GallerySection() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  if (!galleryImages.length)
    return (
      <EmptyState
        title="To be announced"
        description="Conference images will be published here."
        icon={<Search />}
      />
    );
  return (
    <>
      <AnimatedContent
        className="gallery-grid"
        distance={32}
        duration={0.75}
        ease="power3.out"
        blur={2}
        threshold={0.12}
        stagger={0.08}
        staggerFrom="start"
      >
        {galleryImages.map((image, index) => (
          <button
            key={image.src}
            className="gallery-thumb"
            onClick={() => setLightboxIndex(index)}
            aria-label={image.alt || `Gallery image ${index + 1}`}
          >
            <img src={image.src} alt={image.alt} />
          </button>
        ))}
      </AnimatedContent>
      {lightboxIndex !== null && (
        <GalleryLightbox
          images={galleryImages}
          initialIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </>
  );
}

export default function ConferenceSite() {
  const [activeDay, setActiveDay] = useState(programme[0]!.id);
  const selectedDay = programme.find((day) => day.id === activeDay) ?? programme[0]!;

  return (
    <div className="site-shell">
      <Header />
      <main>
        <Hero />
        {/* ─── Speakers ─── */}
        <section
          className="section"
          style={{ background: "var(--color-surface-dim)" }}
          id="speakers"
        >
          <div className="container">
            <AnimatedContent
              distance={32}
              duration={0.75}
              ease="power3.out"
              blur={2}
              threshold={0.12}
            >
              <div style={{ textAlign: "center", marginBottom: 64 }}>
                <span className="section-eyebrow">Distinguished Assembly</span>
                <h2 className="text-headline-lg" style={{ color: "var(--color-text-primary)" }}>
                  Keynote & Invited Speakers
                </h2>
              </div>
            </AnimatedContent>
            {speakers.length ? (
              <AnimatedContent
                className="speaker-grid"
                distance={32}
                duration={0.75}
                ease="power3.out"
                blur={2}
                threshold={0.12}
                stagger={0.08}
                staggerFrom="start"
              >
                {speakers.map((speaker, index) => (
                  <article className="speaker-card" key={speaker.name}>
                    <div className="speaker-portrait">
                      {speaker.photo ? (
                        <img src={speaker.photo} alt={speaker.name} loading="lazy" />
                      ) : (
                        <span aria-hidden="true">
                          {speaker.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")
                            .substring(0, 2)}
                        </span>
                      )}
                    </div>
                    <h3>{speaker.name}</h3>
                    {speaker.role && <p className="speaker-role">{speaker.role}</p>}
                    {speaker.organisation.map((line) => (
                      <p className="speaker-org" key={line}>
                        {line}
                      </p>
                    ))}
                  </article>
                ))}
              </AnimatedContent>
            ) : (
              <EmptyState
                title="To be announced"
                description="Speaker details will be updated once confirmed."
                icon={<User />}
              />
            )}
          </div>
        </section>

        {/* ─── Registration ─── */}
        <section
          className="section"
          style={{ background: "var(--color-surface-dim)" }}
          id="registration"
        >
          <div className="container">
            <AnimatedContent
              distance={32}
              duration={0.75}
              ease="power3.out"
              blur={2}
              threshold={0.12}
            >
              <div style={{ marginBottom: 48 }}>
                <span className="section-eyebrow">
                  {registrationStatus === "open" ? "Registration open" : "To be announced"}
                </span>
                <h2 className="text-headline-lg" style={{ color: "var(--color-text-primary)" }}>
                  Registration
                </h2>
              </div>
            </AnimatedContent>
            <AnimatedContent
              className="registration-grid"
              distance={32}
              duration={0.75}
              ease="power3.out"
              blur={2}
              threshold={0.12}
              stagger={0.08}
              staggerFrom="start"
            >
              {registration.map((item) => (
                <PixelCard
                  key={item.audience}
                  theme="light"
                  colors={["#1E2D5C", "#BF1020", "#1E2D5C"]}
                  glowColor="#BF1020"
                  shape="square"
                  origin="pointer"
                  gap={7}
                  pixelSize={2.5}
                  speed={25}
                  revealDuration={600}
                  spotlight={0.35}
                  glow={0.2}
                  opacity={0.55}
                  fade={0.7}
                  trigger="hover"
                  radius={20}
                  clickPulse={false}
                  intro={true}
                >
                  <article
                    className="registration-card"
                    style={{
                      minHeight: 300,
                      display: "flex",
                      flexDirection: "column",
                      padding: 32,
                    }}
                  >
                    <div>
                      <h3 style={{ fontSize: 24, marginBottom: 8 }}>{item.audience}</h3>
                      <p
                        style={{ color: "var(--color-text-muted)", fontSize: 14, marginBottom: 32 }}
                      >
                        {item.audience === "Research Scholars"
                          ? "For research scholars and student researchers."
                          : item.audience === "Faculty"
                            ? "For faculty members and academic staff."
                            : item.audience === "Overseas Participants"
                              ? "For international and overseas participants."
                              : "For industry participants and professionals."}
                      </p>
                    </div>
                    <strong
                      style={{
                        fontSize: 40,
                        marginTop: "auto",
                        marginBottom: 24,
                        display: "block",
                      }}
                    >
                      {item.fee}
                      <span
                        className="registration-fee-label"
                        style={{ fontSize: 12, display: "block", marginTop: 4 }}
                      >
                        Registration fee
                      </span>
                    </strong>
                    <div className="registration-cta">
                      <SafeLink
                        href={links.registration}
                        className="button-primary"
                        style={{ width: "100%", justifyContent: "center" }}
                        onUnavailable="Registration link to be announced"
                      >
                        Register
                      </SafeLink>
                    </div>
                  </article>
                </PixelCard>
              ))}
            </AnimatedContent>
          </div>
        </section>
        {/* ─── Dates ─── */}
        <section className="section" style={{ background: "var(--color-surface-dim)" }} id="dates">
          <div className="container">
            <AnimatedContent
              distance={32}
              duration={0.75}
              ease="power3.out"
              blur={2}
              threshold={0.12}
            >
              <div style={{ marginBottom: 48 }}>
                <span className="section-eyebrow">Key Milestones</span>
                <h2 className="text-headline-lg" style={{ color: "var(--color-text-primary)" }}>
                  Important Dates
                </h2>
              </div>
            </AnimatedContent>
            <AnimatedContent
              className="dates-grid"
              distance={32}
              duration={0.75}
              ease="power3.out"
              blur={2}
              threshold={0.12}
              stagger={0.08}
              staggerFrom="start"
            >
              {dates.confirmed.map((item) => (
                <article className="date-card" key={item.label}>
                  <span className="date-card-day">{item.day}</span>
                  <div className="date-card-meta">
                    <span>{item.month}</span>
                    <span>{item.year}</span>
                  </div>
                  <h3>{item.label}</h3>
                </article>
              ))}
            </AnimatedContent>
          </div>
        </section>
        {/* ─── Call for Papers ─── */}
        <section className="section" id="submission">
          <div className="container">
            <AnimatedContent
              distance={32}
              duration={0.75}
              ease="power3.out"
              blur={2}
              threshold={0.12}
            >
              <div className="submission-band">
                <div>
                  <span className="section-eyebrow">Call for papers</span>
                  <h2>Submit Your Manuscript</h2>
                  <p className="submission-lede">
                    Researchers and participants are invited to contribute to the conference through
                    oral and poster presentations.
                  </p>
                  <div className="presentation-list">
                    <span>
                      <Presentation size={15} /> Oral presentation
                    </span>
                    <span>
                      <Layers3 size={15} /> Poster presentation
                    </span>
                  </div>
                  <p style={{ fontWeight: 600, fontStyle: "italic", color: "#ffffffff" }}>
                    <br></br>*Authors are required to pay an Article Processing Charge (APC) of INR
                    15,000/- for JoPC and INR 12,000/- for AJC upon acceptance of their manuscript
                    for publication.
                  </p>
                </div>
                <div className="submission-actions">
                  <SafeLink
                    href={links.manuscriptSubmission}
                    className="button-primary"
                    onUnavailable="Submission link to be announced"
                    data-testid="button-submit-manuscript"
                  >
                    Submit manuscript
                  </SafeLink>
                  <SafeLink
                    href={links.abstractTemplateJoPC}
                    className="button-secondary"
                    onUnavailable="Abstract template to be announced"
                  >
                    Author Guidelines — JoPC
                  </SafeLink>
                  <SafeLink
                    href={links.abstractTemplateAJC}
                    className="button-secondary"
                    onUnavailable="Abstract template to be announced"
                  >
                    Author Guidelines— AJC
                  </SafeLink>
                </div>
              </div>
            </AnimatedContent>

            {/* ─── Publication ─── */}
            <AnimatedContent
              distance={32}
              duration={0.75}
              ease="power3.out"
              blur={2}
              threshold={0.12}
            >
              <div style={{ marginTop: 50, marginBottom: 30 }}>
                <span className="section-eyebrow">{publication.title}</span>
                <h2 className="text-headline-lg" style={{ color: "var(--color-text-primary)" }}>
                  Indexed Publications
                </h2>
                <p style={{ marginTop: 10, color: "var(--color-text-muted)" }}>
                  {publication.statement}
                </p>
              </div>
            </AnimatedContent>
            <AnimatedContent
              className="publication-logos"
              distance={24}
              duration={0.75}
              ease="power3.out"
              blur={2}
              threshold={0.12}
              stagger={0.08}
              staggerFrom="start"
            >
              {publication.indexingLogos.map((logo) => (
                <div className="publication-logo-item" key={logo.name}>
                  <img src={logo.src} alt={logo.alt} />
                </div>
              ))}
            </AnimatedContent>
          </div>
        </section>

        {/* ─── About ─── */}
        <section className="section" id="about">
          <div className="container">
            <AnimatedContent
              className="about-grid"
              distance={32}
              duration={0.75}
              ease="power3.out"
              blur={2}
              threshold={0.12}
              stagger={0.12}
              staggerFrom="start"
            >
              <div>
                <span className="section-eyebrow">Genesis & Objective</span>
                <h2 className="text-headline-lg" style={{ color: "var(--color-text-primary)" }}>
                  Catalyzing Molecular Frontiers for a Sustainable Planet
                </h2>
                <div className="about-stats">
                  <div className="stat-box">
                    <span className="stat-val">02</span>
                    <span className="stat-label">Intensive Days</span>
                  </div>
                  <div className="stat-box">
                    <span className="stat-val accent">08+</span>
                    <span className="stat-label">Global Keynotes</span>
                  </div>
                  <div className="stat-box">
                    <span className="stat-val">12+</span>
                    <span className="stat-label">Scientific Tracks</span>
                  </div>
                  <div className="stat-box">
                    <span className="stat-val accent">100%</span>
                    <span className="stat-label">Scopus Indexed</span>
                  </div>
                </div>
              </div>
              <div className="about-content-box">
                <h3
                  className="text-headline-sm"
                  style={{ color: "var(--color-text-primary)", marginBottom: 16 }}
                >
                  Comprehensive Scientific Scope
                </h3>
                <p>
                  The primary purpose of the{" "}
                  <strong>
                    {conference.title} ({conference.acronym})
                  </strong>{" "}
                  is to build an intellectually stimulating global forum for exchanging
                  breakthroughs across synthetic chemistry, green methodologies, smart materials,
                  and environmental engineering.
                </p>
                <p>
                  From atomic design to macroscopic material realization, the summit emphasizes
                  clean chemistry, waste minimization, renewable energy conversion, and eco-benign
                  industrial catalysts. Delegates will engage with pioneering researchers and top
                  peer reviewers to translate scientific lab innovations into viable commercial
                  technologies.
                </p>
                <div className="official-venue">
                  <div className="icon">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <strong
                      style={{ display: "block", fontSize: 14, color: "var(--color-text-primary)" }}
                    >
                      Official Summit Venue
                    </strong>
                    <span style={{ fontSize: 13, color: "var(--color-text-muted)" }}>
                      {conference.department}, Hyderabad
                    </span>
                  </div>
                </div>
              </div>
            </AnimatedContent>
          </div>
        </section>

        {/* ─── Focus ─── */}
        <section className="section" style={{ background: "var(--color-surface-dim)" }} id="focus">
          <div className="container">
            <AnimatedContent
              distance={32}
              duration={0.75}
              ease="power3.out"
              blur={2}
              threshold={0.12}
            >
              <div style={{ textAlign: "center", marginBottom: 64 }}>
                <span className="section-eyebrow">Strategic Directives</span>
                <h2 className="text-headline-lg" style={{ color: "var(--color-text-primary)" }}>
                  Conference Focus & Objectives
                </h2>
                <p style={{ color: "var(--color-text-muted)", marginTop: 16 }}>
                  Four interconnected pillars shaping the dialogue and collaborative breakthroughs
                  at {conference.acronym}.
                </p>
              </div>
            </AnimatedContent>
            <AnimatedContent
              className="focus-grid"
              distance={32}
              duration={0.75}
              ease="power3.out"
              blur={2}
              threshold={0.12}
              stagger={0.08}
              staggerFrom="start"
            >
              {programmeOutcomes.map((outcome, i) => (
                <div className={`focus-card ${i % 2 === 0 ? "accent" : ""}`} key={outcome.number}>
                  <div>
                    <div className="focus-card-icon">
                      <Zap size={24} />
                    </div>
                    <span className="focus-card-num">Focus 0{i + 1}</span>
                    <h3 className="focus-card-title">{outcome.title}</h3>
                    {outcome.description && <p>{outcome.description}</p>}
                  </div>
                  <div className="focus-card-footer">Explore Directive →</div>
                </div>
              ))}
            </AnimatedContent>
          </div>
        </section>

        {/* ─── Research ─── */}
        <section className="section" id="research">
          <div className="container">
            <AnimatedContent
              distance={32}
              duration={0.75}
              ease="power3.out"
              blur={2}
              threshold={0.12}
            >
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "space-between",
                  alignItems: "flex-end",
                  marginBottom: 64,
                  gap: 24,
                }}
              >
                <div>
                  <span className="section-eyebrow">Scientific Taxonomy</span>
                  <h2 className="text-headline-lg" style={{ color: "var(--color-text-primary)" }}>
                    Conference Research Disciplines
                  </h2>
                </div>
                <p style={{ maxWidth: 400, color: "var(--color-text-muted)" }}>
                  The symposium invites original theoretical and applied contributions covering
                  these research domains.
                </p>
              </div>
            </AnimatedContent>
            <AnimatedContent
              className="research-grid"
              distance={32}
              duration={0.75}
              ease="power3.out"
              blur={2}
              threshold={0.12}
              stagger={0.08}
              staggerFrom="start"
            >
              {researchAreas.map((area, index) => (
                <div className="research-card" key={area.title}>
                  <span className="track-label">TRACK 0{index + 1}</span>
                  <h3 className="research-card-title">{area.title}</h3>
                  <p>
                    Advanced topics covering {area.title.toLowerCase()} and related applications.
                  </p>
                </div>
              ))}
            </AnimatedContent>
          </div>
        </section>

        {/* ─── Programme ─── */}
        <section className="section" id="programme">
          <div className="container">
            <AnimatedContent
              distance={32}
              duration={0.75}
              ease="power3.out"
              blur={2}
              threshold={0.12}
            >
              <div style={{ textAlign: "center", marginBottom: 48 }}>
                <span className="section-eyebrow">Conference Timeline</span>
                <h2 className="text-headline-lg" style={{ color: "var(--color-text-primary)" }}>
                  Scientific Programme Schedule
                </h2>
              </div>
              <div className="programme-tabs" role="tablist" style={{ justifyContent: "center" }}>
                {programme.map((day) => (
                  <button
                    key={day.id}
                    type="button"
                    role="tab"
                    aria-selected={activeDay === day.id}
                    className={activeDay === day.id ? "is-active" : ""}
                    onClick={() => setActiveDay(day.id)}
                  >
                    <span>{day.label}</span>
                    <strong>{day.date}</strong>
                  </button>
                ))}
              </div>
            </AnimatedContent>
            <ProgrammeTimeline day={selectedDay} />
          </div>
        </section>

        {/* ─── Committee ─── */}
        <section className="section" id="committees">
          <div className="container">
            <AnimatedContent
              distance={32}
              duration={0.75}
              ease="power3.out"
              blur={2}
              threshold={0.12}
            >
              <div style={{ marginBottom: 48 }}>
                <span className="section-eyebrow">Organization</span>
                <h2 className="text-headline-lg" style={{ color: "var(--color-text-primary)" }}>
                  Committee
                </h2>
              </div>
            </AnimatedContent>
            {committeeGroups.map((group) => (
              <div className="committee-group" key={group.id}>
                <AnimatedContent
                  distance={20}
                  duration={0.65}
                  ease="power3.out"
                  blur={1}
                  threshold={0.12}
                >
                  <span className="section-eyebrow" style={{ color: "var(--color-text-muted)" }}>
                    {group.label}
                  </span>
                </AnimatedContent>
                <AnimatedContent
                  className={`committee-roster committee-roster--${group.variant}`}
                  distance={28}
                  duration={0.75}
                  ease="power3.out"
                  blur={2}
                  threshold={0.12}
                  stagger={0.06}
                  staggerFrom="start"
                >
                  {group.members.map((member) => (
                    <div
                      className={`committee-member${member.photo ? " committee-member--has-photo" : ""}`}
                      key={`${group.id}-${member.name}`}
                    >
                      {member.photo && (
                        <div className="committee-photo">
                          <img src={member.photo} alt={member.name} loading="lazy" />
                        </div>
                      )}
                      <div className="committee-member-info">
                        <strong>{member.name}</strong>
                        {member.affiliation && <span>{member.affiliation}</span>}
                      </div>
                    </div>
                  ))}
                </AnimatedContent>
              </div>
            ))}
          </div>
        </section>

        {/* ─── Gallery ─── */}
        <section
          className="section"
          style={{ background: "var(--color-surface-dim)" }}
          id="gallery"
        >
          <div className="container">
            <AnimatedContent
              distance={32}
              duration={0.75}
              ease="power3.out"
              blur={2}
              threshold={0.12}
            >
              <div style={{ marginBottom: 48 }}>
                <span className="section-eyebrow">Visuals</span>
                <h2 className="text-headline-lg" style={{ color: "var(--color-text-primary)" }}>
                  Gallery
                </h2>
              </div>
            </AnimatedContent>
            <GallerySection />
          </div>
        </section>

        {/* ─── Venue & Contact ─── */}
        <section className="section" id="venue">
          <div className="container">
            <AnimatedContent
              className="two-col"
              distance={32}
              duration={0.75}
              ease="power3.out"
              blur={2}
              threshold={0.12}
              stagger={0.1}
              staggerFrom="start"
            >
              <div className="info-card">
                <span className="section-eyebrow">Venue</span>
                <h3>Anurag University</h3>
                <p>Hyderabad, Telangana, India</p>
                <a
                  href="https://maps.google.com/?q=Anurag+University+Hyderabad"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: "inline-flex", alignItems: "center", gap: 8, marginTop: 16 }}
                >
                  <MapIcon size={16} /> View on Google Maps
                </a>
              </div>

              <div className="info-card">
                <span className="section-eyebrow">Accommodation</span>
                <h3>Stay Options</h3>
                <p>
                  {accommodation.length
                    ? accommodation[0]!.title
                    : "Accommodation details will be updated once arrangements are confirmed."}
                </p>
              </div>
            </AnimatedContent>

            <AnimatedContent
              distance={32}
              duration={0.75}
              ease="power3.out"
              blur={2}
              threshold={0.12}
            >
              <div style={{ marginTop: 64, marginBottom: 48 }}>
                <span className="section-eyebrow">{contact.label}</span>
                <h2 className="text-headline-lg" style={{ color: "var(--color-text-primary)" }}>
                  Contact
                </h2>
              </div>
            </AnimatedContent>
            <AnimatedContent
              className="two-col"
              distance={32}
              duration={0.75}
              ease="power3.out"
              blur={2}
              threshold={0.12}
              stagger={0.08}
              staggerFrom="start"
            >
              {contact.people.map((person) => (
                <article className="info-card" key={person.name}>
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 20 }}>
                    {person.photo && (
                      <div
                        className="committee-photo"
                        style={{ width: 80, height: 80, borderRadius: "var(--radius-lg)" }}
                      >
                        <img src={person.photo} alt={person.name} loading="lazy" />
                      </div>
                    )}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <span
                        className="section-eyebrow"
                        style={{ color: "var(--color-text-muted)" }}
                      >
                        {person.role}
                      </span>
                      <h3 style={{ marginBottom: 8 }}>{person.name}</h3>
                      <p style={{ marginBottom: 12 }}>{person.affiliation}</p>
                      {person.email && (
                        <p style={{ margin: 0 }}>
                          Email: <a href={`mailto:${person.email}`}>{person.email}</a>
                        </p>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </AnimatedContent>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <AnimatedContent
            distance={24}
            duration={0.75}
            ease="power3.out"
            blur={2}
            threshold={0.1}
            stagger={0.08}
            staggerFrom="start"
          >
            <div className="footer-grid">
              <div className="footer-brand">
                <img src={logoHorizontalPath} alt="Anurag University" />
                <p>
                  <strong>{conference.acronym}</strong>
                  <br />
                  {conference.title}
                  <br />
                  <br />
                  {conference.dates}
                  <br />
                  Organised by {conference.department}
                  <br />
                  Hyderabad, Telangana, India
                  <br />
                  <br />
                  <a href="mailto:icracmsd@gmail.com">icracmsd@gmail.com</a>
                </p>
              </div>
              <div>
                <h3>Explore</h3>
                <a href="#about">About</a>
                <a href="#programme">Programme</a>
                <a href="#registration">Registration</a>
                <a href="#venue">Venue</a>
              </div>
              <div>
                <h3>Participate</h3>
                <a href="#submission">Submit manuscript</a>
                <a href="#speakers">Speakers</a>
                <a href="#contact">Contact</a>
              </div>
            </div>
            <div className="footer-bottom">
              <span>
                {conference.acronym} · Organized by {conference.department}
              </span>
              <span>18–19 December 2026</span>
            </div>
          </AnimatedContent>
        </div>
      </footer>

      <div className="developer-credit-bar" aria-label="Developer attribution">
        <div className="container developer-credit-inner">
          <span className="developer-credit-text">
            Designed & Developed by <span className="developer-name">Asrith Raj</span>
          </span>
          <span className="developer-divider" aria-hidden="true">
            ·
          </span>
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=asrithraje%40gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="developer-contact-link"
            aria-label="Send email to Asrith Raj via Gmail"
          >
            Get in touch ↗
          </a>
        </div>
      </div>
    </div>
  );
}
