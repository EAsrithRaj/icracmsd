import { useEffect, useRef, useState, type ReactNode } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import * as Tabs from "@radix-ui/react-tabs";
import {
  ArrowRight,
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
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

const conferenceStart = Date.parse(dates.startIso);
const conferenceEnd = Date.parse(dates.endIso);

function Countdown() {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const initialTime = Date.now();
    setNow(initialTime);
    if (initialTime >= conferenceEnd) return;
    const timer = window.setInterval(() => {
      const currentTime = Date.now();
      setNow(currentTime);
      if (currentTime >= conferenceEnd) window.clearInterval(timer);
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const started = now !== null && now >= conferenceStart;
  const ended = now !== null && now >= conferenceEnd;
  const remaining = now === null ? null : Math.max(0, Math.floor((conferenceStart - now) / 1000));
  const units = [
    { label: "Days", value: remaining === null ? null : Math.floor(remaining / 86400) },
    { label: "Hours", value: remaining === null ? null : Math.floor((remaining % 86400) / 3600) },
    { label: "Minutes", value: remaining === null ? null : Math.floor((remaining % 3600) / 60) },
    { label: "Seconds", value: remaining === null ? null : remaining % 60 },
  ];
  const status = ended ? "Conference complete" : "Event in progress";

  return (
    <div className="countdown-panel">
      <div className="sr-only" role="status">
        {started && status}
      </div>
      {started ? (
        <div
          className="countdown-started-panel"
          data-testid={ended ? "countdown-ended" : "countdown-started"}
        >
          <div className="countdown-started-badge">
            <span className="countdown-started-dot" aria-hidden="true" />
            {status}
          </div>
          <p className="countdown-started-title">
            {conference.acronym} {ended ? "has concluded" : "has begun"}
          </p>
        </div>
      ) : (
        <div
          className="countdown-grid"
          role="timer"
          aria-label="Time until the conference"
          aria-live="off"
          data-testid="countdown-values"
        >
          {units.map((unit, index) => (
            <div className={`time-box ${index === 3 ? "accent" : ""}`} key={unit.label}>
              <span className="time-value" aria-hidden="true">
                {unit.value === null ? (
                  "–"
                ) : (
                  <Counter
                    value={unit.value}
                    minDigits={2}
                    intro={false}
                    duration={0.5}
                    bounce={0.1}
                    fontSize="inherit"
                    textColor={index === 3 ? "#BF1020" : "#1E2D5C"}
                    motionBlur={false}
                  />
                )}
              </span>
              <span className="sr-only">{unit.value ?? "Loading"}</span>
              <span className="time-label">{unit.label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const desktopNavigation = [
  { label: "About", href: "#about" },
  { label: "Research", href: "#research" },
  { label: "Speakers", href: "#speakers" },
  { label: "Programme", href: "#programme" },
  { label: "Paper Presentation PDF", href: links.paperPresentationPdf, document: true },
  { label: "Submit", href: "#submission" },
  { label: "Brochure", href: links.brochure, document: true },
  { label: "Contact", href: "#contact" },
];

function Header() {
  const [showDesktopNav, setShowDesktopNav] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const brandRef = useRef<HTMLAnchorElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const registrationRef = useRef<HTMLAnchorElement>(null);
  const destinationRef = useRef<string | null>(null);

  useEffect(() => {
    const row = rowRef.current;
    const brand = brandRef.current;
    const navigation = navRef.current;
    const registration = registrationRef.current;
    if (!row || !brand || !navigation || !registration) return;

    const measure = () => {
      const gap = parseFloat(window.getComputedStyle(row).columnGap);
      const requiredWidth =
        brand.scrollWidth + navigation.offsetWidth + registration.offsetWidth + gap * 2 + 4;
      const fits = row.clientWidth >= requiredWidth;
      setShowDesktopNav(fits);
      if (fits) setMobileOpen(false);
    };

    const observer = new ResizeObserver(measure);
    [row, brand, navigation, registration].forEach((element) => observer.observe(element));
    measure();
    return () => observer.disconnect();
  }, []);

  return (
    <Dialog.Root
      open={mobileOpen}
      onOpenChange={(open) => {
        setMobileOpen(open);
        if (open) {
          setMobileGroup(null);
          destinationRef.current = null;
        }
      }}
    >
      <header className="site-header">
        <div className="container nav-inner" ref={rowRef} data-desktop-nav={showDesktopNav}>
          <a className="brand" href="#home" ref={brandRef} data-testid="link-brand">
            <img src={logoHorizontalPath} alt="Anurag University" className="brand-logo-desktop" />
            <img src={logoSquarePath} alt="Anurag University" className="brand-logo-mobile" />
            <div className="brand-conference">
              <strong>{conference.acronym}</strong>
              <span>{conference.department}</span>
            </div>
          </a>
          <nav
            className="desktop-nav"
            aria-label="Primary navigation"
            ref={navRef}
            inert={!showDesktopNav}
          >
            {desktopNavigation.map((item) => (
              <a
                className="nav-link"
                href={item.href}
                key={item.href}
                target={item.document ? "_blank" : undefined}
                rel={item.document ? "noopener noreferrer" : undefined}
                data-testid={
                  item.href === links.paperPresentationPdf
                    ? "link-paper-presentation-pdf"
                    : undefined
                }
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <a
              className="button-primary header-register"
              href={links.registration}
              target="_blank"
              rel="noopener noreferrer"
              ref={registrationRef}
              data-testid="link-register"
            >
              Register <ArrowRight size={14} aria-hidden="true" />
            </a>
            <Dialog.Trigger asChild>
              <button
                className="mobile-toggle"
                type="button"
                aria-label="Menu"
                data-testid="button-mobile-menu"
              >
                <Menu aria-hidden="true" />
              </button>
            </Dialog.Trigger>
          </div>
        </div>
      </header>

      <Dialog.Portal>
        <Dialog.Overlay className="mobile-nav-overlay" />
        <Dialog.Content
          className="mobile-panel"
          aria-describedby={undefined}
          onCloseAutoFocus={(event) => {
            const destination = destinationRef.current;
            destinationRef.current = null;
            if (destination) {
              event.preventDefault();
              document.getElementById(destination)?.focus({ preventScroll: true });
            } else if (showDesktopNav) {
              event.preventDefault();
              navRef.current?.querySelector("a")?.focus();
            }
          }}
        >
          <div className="mobile-panel-heading">
            <Dialog.Title>Conference navigation</Dialog.Title>
            <Dialog.Close asChild>
              <button className="mobile-toggle" type="button" aria-label="Close menu">
                <X aria-hidden="true" />
              </button>
            </Dialog.Close>
          </div>
          <nav aria-label="Mobile navigation" className="mobile-panel-links">
            {groups.map((group) => (
              <div className="mobile-group" key={group.label}>
                <button
                  type="button"
                  aria-expanded={mobileGroup === group.label}
                  onClick={() => setMobileGroup(mobileGroup === group.label ? null : group.label)}
                >
                  {group.label}
                  <ChevronDown size={18} aria-hidden="true" />
                </button>
                {mobileGroup === group.label && (
                  <div className="mobile-subnav">
                    {group.items.map((item) => (
                      <Dialog.Close asChild key={item.href}>
                        <a
                          href={item.href}
                          onClick={() => {
                            destinationRef.current = item.href.slice(1);
                          }}
                        >
                          {item.label}
                        </a>
                      </Dialog.Close>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <Dialog.Close asChild>
              <a
                href={links.paperPresentationPdf}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="mobile-link-paper-presentation-pdf"
              >
                Paper Presentation PDF
              </a>
            </Dialog.Close>
            <Dialog.Close asChild>
              <a href={links.brochure} target="_blank" rel="noopener noreferrer">
                Brochure
              </a>
            </Dialog.Close>
            <Dialog.Close asChild>
              <a
                href="#contact"
                onClick={() => {
                  destinationRef.current = "contact";
                }}
              >
                Contact
              </a>
            </Dialog.Close>
          </nav>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  return (
    <section className="hero hero-molecular-bg" id="home" tabIndex={-1} ref={heroRef}>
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
            <p className="hero-formal-title">{conference.title}</p>
            <p className="hero-department">Organized by {conference.department}</p>

            <div className="hero-details">
              <span>
                <CalendarDays size={18} aria-hidden="true" /> {conference.dates}
              </span>
              <span>
                <MapPin size={18} aria-hidden="true" /> Anurag University, Hyderabad
              </span>
            </div>

            <div className="hero-actions">
              <a
                className="button-primary hero-schedule-cta"
                href={links.paperPresentationPdf}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="button-hero-paper-schedule"
              >
                <FileText size={16} aria-hidden="true" />
                <span>Paper Presentation PDF</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>

            <Countdown />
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
  restoreFocus,
}: {
  images: typeof galleryImages;
  initialIndex: number;
  restoreFocus: () => void;
}) {
  const [index, setIndex] = useState(initialIndex);
  const image = images[index]!;
  const total = images.length;
  const step = (offset: number) => setIndex((current) => (current + offset + total) % total);

  return (
    <Dialog.Portal>
      <Dialog.Overlay className="lightbox-backdrop" />
      <Dialog.Content
        className="lightbox-inner"
        aria-describedby={undefined}
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          restoreFocus();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            step(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}
      >
        <Dialog.Title className="sr-only">Conference gallery</Dialog.Title>
        <Dialog.Close asChild>
          <button className="lightbox-close" type="button" aria-label="Close lightbox">
            <X size={20} aria-hidden="true" />
          </button>
        </Dialog.Close>
        <img src={image.src} alt={image.alt} className="lightbox-image" />
        <div className="lightbox-controls">
          <button
            className="lightbox-prev"
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous image"
          >
            <ChevronLeft size={22} aria-hidden="true" />
          </button>
          <div className="lightbox-footer">
            <span className="lightbox-counter" aria-live="polite">
              {index + 1} / {total}
            </span>
            {image.caption && <span className="lightbox-caption">{image.caption}</span>}
          </div>
          <button
            className="lightbox-next"
            type="button"
            onClick={() => step(1)}
            aria-label="Next image"
          >
            <ChevronRight size={22} aria-hidden="true" />
          </button>
        </div>
      </Dialog.Content>
    </Dialog.Portal>
  );
}

function GallerySection() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const thumbnailRef = useRef<HTMLButtonElement>(null);

  if (!galleryImages.length)
    return (
      <EmptyState
        title="To be announced"
        description="Conference images will be published here."
        icon={<Search />}
      />
    );
  return (
    <Dialog.Root
      open={lightboxIndex !== null}
      onOpenChange={(open) => {
        if (!open) setLightboxIndex(null);
      }}
    >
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
            data-fit={image.thumbnailFit}
            type="button"
            aria-haspopup="dialog"
            onClick={(event) => {
              thumbnailRef.current = event.currentTarget;
              setLightboxIndex(index);
            }}
            aria-label={image.alt || `Gallery image ${index + 1}`}
          >
            <img
              src={image.src}
              alt={image.alt}
              loading="lazy"
              style={{ objectPosition: image.thumbnailPosition }}
            />
          </button>
        ))}
      </AnimatedContent>
      {lightboxIndex !== null && (
        <GalleryLightbox
          images={galleryImages}
          initialIndex={lightboxIndex}
          restoreFocus={() => thumbnailRef.current?.focus({ preventScroll: true })}
        />
      )}
    </Dialog.Root>
  );
}

export default function ConferenceSite() {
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
          tabIndex={-1}
        >
          <div className="container">
            <AnimatedContent
              distance={32}
              duration={0.75}
              ease="power3.out"
              blur={2}
              threshold={0.12}
            >
              <div className="section-heading section-heading--centered">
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
                {speakers.map((speaker) => (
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
                    <div className="speaker-details">
                      <h3>{speaker.name}</h3>
                      {speaker.role && <p className="speaker-role">{speaker.role}</p>}
                      {speaker.organisation.map((line) => (
                        <p className="speaker-org" key={line}>
                          {line}
                        </p>
                      ))}
                    </div>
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
          tabIndex={-1}
        >
          <div className="container">
            <AnimatedContent
              distance={32}
              duration={0.75}
              ease="power3.out"
              blur={2}
              threshold={0.12}
            >
              <div className="section-heading">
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
                  radius={16}
                  noFocus
                  clickPulse={false}
                  intro={true}
                >
                  <article className="registration-card">
                    <div>
                      <h3>{item.audience}</h3>
                      <p className="registration-audience">
                        {item.audience === "Research Scholars"
                          ? "For research scholars and student researchers."
                          : item.audience === "Faculty"
                            ? "For faculty members and academic staff."
                            : item.audience === "Overseas Participants"
                              ? "For international and overseas participants."
                              : "For industry participants and professionals."}
                      </p>
                    </div>
                    <strong>
                      {item.fee}
                      <span className="registration-fee-label">Registration fee</span>
                    </strong>
                    <div className="registration-cta">
                      <SafeLink
                        href={links.registration}
                        className="button-primary"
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
        <section
          className="section"
          style={{ background: "var(--color-surface-dim)" }}
          id="dates"
          tabIndex={-1}
        >
          <div className="container">
            <AnimatedContent
              distance={32}
              duration={0.75}
              ease="power3.out"
              blur={2}
              threshold={0.12}
            >
              <div className="section-heading section-heading--centered">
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
        <section className="section" id="submission" tabIndex={-1}>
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
                  <div className="publication-fees">
                    <p>Article processing charges apply upon acceptance for publication.</p>
                    <dl>
                      <div>
                        <dt>JoPC</dt>
                        <dd>INR 15,000</dd>
                      </div>
                      <div>
                        <dt>AJC</dt>
                        <dd>INR 12,000</dd>
                      </div>
                    </dl>
                  </div>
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
                    Author Guidelines — AJC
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
              <div id="publication" tabIndex={-1} className="publication-heading section-heading">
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
        <section className="section" id="about" tabIndex={-1}>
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
        <section
          className="section"
          style={{ background: "var(--color-surface-dim)" }}
          id="focus"
          tabIndex={-1}
        >
          <div className="container">
            <AnimatedContent
              distance={32}
              duration={0.75}
              ease="power3.out"
              blur={2}
              threshold={0.12}
            >
              <div className="section-heading section-heading--centered">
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
                </div>
              ))}
            </AnimatedContent>
          </div>
        </section>

        {/* ─── Research ─── */}
        <section className="section" id="research" tabIndex={-1}>
          <div className="container">
            <AnimatedContent
              distance={32}
              duration={0.75}
              ease="power3.out"
              blur={2}
              threshold={0.12}
            >
              <div className="section-heading research-heading">
                <div>
                  <span className="section-eyebrow">Scientific Taxonomy</span>
                  <h2 className="text-headline-lg" style={{ color: "var(--color-text-primary)" }}>
                    Conference Research Disciplines
                  </h2>
                </div>
                <p>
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
        <section className="section" id="programme" tabIndex={-1}>
          <div className="container">
            <AnimatedContent
              distance={32}
              duration={0.75}
              ease="power3.out"
              blur={2}
              threshold={0.12}
            >
              <div className="section-heading section-heading--centered">
                <span className="section-eyebrow">Conference Timeline</span>
                <h2 className="text-headline-lg" id="programme-title">
                  Scientific Programme Schedule
                </h2>
                <a
                  className="programme-document"
                  href={links.paperPresentationPdf}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FileText size={16} aria-hidden="true" /> Paper Presentation PDF
                </a>
              </div>
            </AnimatedContent>
            <Tabs.Root defaultValue={programme[0]!.id}>
              <Tabs.List className="programme-tabs" aria-labelledby="programme-title">
                {programme.map((day) => (
                  <Tabs.Trigger key={day.id} value={day.id}>
                    <span>{day.label}</span>
                    <strong>{day.date}</strong>
                  </Tabs.Trigger>
                ))}
              </Tabs.List>
              {programme.map((day) => (
                <Tabs.Content key={day.id} value={day.id} className="programme-day">
                  <ProgrammeTimeline day={day} />
                </Tabs.Content>
              ))}
            </Tabs.Root>
          </div>
        </section>

        {/* ─── Committee ─── */}
        <section className="section" id="committees" tabIndex={-1}>
          <div className="container">
            <AnimatedContent
              distance={32}
              duration={0.75}
              ease="power3.out"
              blur={2}
              threshold={0.12}
            >
              <div className="section-heading">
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
          tabIndex={-1}
        >
          <div className="container">
            <AnimatedContent
              distance={32}
              duration={0.75}
              ease="power3.out"
              blur={2}
              threshold={0.12}
            >
              <div className="section-heading">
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
        <section className="section" id="venue" tabIndex={-1}>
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

              <div className="info-card" id="accommodation" tabIndex={-1}>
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
              <div id="contact" tabIndex={-1} className="contact-heading section-heading">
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
                  <div className="contact-card-content">
                    {person.photo && (
                      <div className="committee-photo">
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
                </p>
                <p>
                  {conference.dates}
                  <br />
                  Organised by {conference.department}
                  <br />
                  Hyderabad, Telangana, India
                </p>
                <a href="mailto:icracmsd@gmail.com">icracmsd@gmail.com</a>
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
