# ICRACMSD-2026 Conference Website

A single-page conference information website for **ICRACMSD-2026**, the International Conference on Recent Advances in Chemical Science, Materials for Sustainable Development.

The conference is organised by the Department of Chemistry, Anurag University, Hyderabad, Telangana, India.

The conference data in this repository specifies **18–19 December 2026**.

## Technology

- TanStack Start and TanStack Router
- React 19 and TypeScript
- Vite 8
- Tailwind CSS 4 with the Vite plugin
- Radix UI components and Lucide React icons
- React Query
- GSAP and custom animated components
- Nitro through the Lovable TanStack Vite configuration

The repository contains both `package-lock.json` and `bun.lock`. Use npm for the commands below because the npm lockfile is included.

## Requirements

- Node.js compatible with Vite 8 (Node.js 24 is a suitable project environment).
- npm

Check the installed versions:

```bash
node --version
npm --version
```

## Run locally

From the project root:

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite in the terminal.

## Available commands

| Command | Purpose |
|---|---|
| `npm run dev` | Start the Vite / TanStack Start development server |
| `npm run build` | Create a production build |
| `npm run build:dev` | Create a development-mode build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |
| `npm run format` | Format files using Prettier |

The package does not define dedicated `test` or `typecheck` scripts.

To run a standalone TypeScript check:

```bash
npx tsc --noEmit
```

Before release, run:

```bash
npm run lint
npx tsc --noEmit
npm run build
npm run preview
```

Note: `npm run format` modifies files throughout the project. Review the resulting changes before committing.

## Website structure

The application is currently implemented as one landing page at `/`, with in-page sections.

| Section anchor | Content |
|---|---|
| `#home` | Conference hero, event information and countdown |
| `#speakers` | Keynote and invited speakers |
| `#registration` | Registration categories and fees |
| `#dates` | Important deadlines |
| `#submission` | Manuscript-submission information and links |
| `#about` | Conference overview |
| `#focus` | Conference focus and objectives |
| `#research` | Research disciplines / scientific scope |
| `#programme` | Two-day scientific programme |
| `#committees` | Conference leadership and committees |
| `#gallery` | Conference and university gallery |
| `#venue` | Venue, accommodation and contact information |

The desktop and mobile navigation are implemented in:

```text
src/components/ConferenceSite.tsx
```

## Project structure

```text
src/
  components/       Main conference page, navigation and reusable UI components
  data/             Conference details, dates, fees, links, programme, speakers and committees
  hooks/             Shared React hooks
  lib/               Error handling and shared utilities
  routes/            TanStack file-based routes
  assets/            Imported brand and publication assets
  router.tsx         TanStack Router setup
  routeTree.gen.ts   Generated route tree
  server.ts          Server entry and SSR error handling
  start.ts           TanStack Start middleware configuration

public/
  documents/         Paper-presentation schedule PDF
  committee/         Committee member images
  speakers/          Speaker images
  gallery/           Gallery images
  ...                University logos, brochure and indexing logos
```

Do not edit `src/routeTree.gen.ts` manually. It is generated.

## Where to update conference content

Most event content is centralised in `src/data/`.

| File | Content |
|---|---|
| `conference.ts` | Conference acronym, formal title, organiser, dates, venue and programme outcomes |
| `dates.ts` | Event start/end timestamps and submission/registration deadlines |
| `registration.ts` | Participant categories, fees and registration status |
| `publication.ts` | Publication statement and indexing-logo assets |
| `programme.ts` | Day-by-day sessions, times, session labels and speakers |
| `speakers.ts` | Keynote / invited speaker names, affiliations and photos |
| `committees.ts` | Conference leadership, committee groups and contact records |
| `contact.ts` | Conference contact information |
| `links.ts` | Registration, manuscript submission, templates, brochure and schedule links |
| `research.ts` | Scientific research areas |
| `accommodation.ts` | Accommodation information |
| `gallery.ts` | Gallery image records |
| `announcements.ts` | Conference announcements |

Update the data files rather than duplicating the same information in page markup.

Keep names, titles, affiliations, deadlines, fees and external URLs confirmed by the organisers. Keep speaker and committee image paths consistent with the files under `public/`.

## External links and documents

The current source data includes external Google Forms for registration and manuscript submission. It also links to journal abstract-template pages and serves local PDF documents from `public/`.

- `public/ICRACMSD-2026 Anurag University.pdf` — conference brochure.
- `public/documents/paper-presentation-schedule.pdf` — paper-presentation schedule.

These destinations are data-driven through `src/data/links.ts`.

Verify all external forms, journal guidance and PDF versions with the organisers before changing or publishing them.

This website does not implement its own registration-payment or manuscript-submission backend. Those actions currently point to external services.

## Important date review

The current source data records:

- Conference: **18–19 December 2026**.
- Manuscript-paper submission deadline: **5 December 2026**.
- Registration deadline: **12 December 2026**.

The submission and registration deadlines are already past as of **17 December 2026**.

Confirm with the organisers whether the deadlines and registration status should remain visible, be marked as closed, or be updated.

Do not change dates or fees without organiser approval.

The countdown and date displays use values in:

```text
src/data/dates.ts
src/data/conference.ts
```

## Design and configuration notes

- `vite.config.ts` uses `@lovable.dev/vite-tanstack-config`.
- The configuration wrapper already installs TanStack Start, React, Tailwind, path aliases and related plugins.
- Avoid adding duplicate plugin registrations without checking the existing configuration.
- `src/routes/README.md` documents TanStack file-based routing conventions.
- `src/routeTree.gen.ts` is generated. Do not edit it manually.
- `AGENTS.md` notes that the project is connected to Lovable.

Avoid force-pushing, rebasing, amending or squashing commits that have already been pushed to its connected branch.

No application `.env` file is included in this archive. No environment variables are declared in the project root configuration shown here.

## Before deployment or event updates

Confirm the following with the organisers:

- Event dates, timings, venue and registration status.
- Submission and registration deadlines.
- Participant fees and the exact payment / registration process.
- Manuscript-submission URLs and journal-template requirements.
- Publication wording and any journal/indexing arrangement.
- Speaker names, titles, affiliations, committee memberships and image permissions.
- Contact information, accommodation details, maps and downloadable documents.

Then run the lint, TypeScript and production-build checks above.

Preview the production build and test all navigation, external links, mobile menu behaviour and document links.
