# Portfolio Implementation Plan: Dharshan R

**Date**: 2026-12-19  
**Source inputs**: Resume PDF, GitHub profile, LinkedIn profile URL

## Summary

Build a polished, responsive personal portfolio for Dharshan R that presents him as a fresher focused on Generative AI, data analytics, machine learning, and end-to-end problem solving.

The site will use React, TypeScript, and Vite with a custom responsive design system. It will prioritize a strong first impression, evidence-backed project storytelling, clear recruitment-oriented calls to action, accessibility, fast loading, and easy future content updates.

## Technical Context

**Language/Version**: TypeScript 5.x, React 18/19  
**Primary Dependencies**: Vite, React Router (optional), Tailwind CSS or custom CSS, Framer Motion, Lucide React  
**Storage**: Static portfolio data in TypeScript files; no database required  
**Testing**: Vitest for utilities/components, Playwright for critical browser journeys, Lighthouse for performance/accessibility  
**Target Platform**: Modern desktop/mobile browsers; deploy to Vercel, Netlify, or GitHub Pages  
**Performance Goals**: LCP under 2.5s, CLS under 0.1, initial JavaScript bundle under 300 KB gzip  
**Constraints**: No backend, no secrets, no fabricated employment dates or contact details, mobile-first, WCAG 2.1 AA

## Constitution Check

*No project constitution exists yet. Apply these planning principles:*

- **Accuracy over completeness**: Use only verified resume/GitHub facts; mark unverified LinkedIn details as confirmation items.
- **Recruiter-first clarity**: Lead with role focus, strongest evidence, and clear contact actions.
- **Accessibility**: Keyboard navigation, visible focus, semantic landmarks, sufficient contrast, and reduced-motion support.
- **Performance**: Static content, optimized imagery, and minimal third-party dependencies.
- **Maintainability**: Typed content models and reusable components.
- **Privacy**: Do not publish a phone number or email until Dharshan confirms it.

## Applied Guidelines

- No migration/transformation guidelines apply because this is a greenfield frontend portfolio.
- Use a component-driven React architecture.
- Keep content separate from presentation through typed data files.
- Prefer semantic HTML and CSS for predictable accessibility and performance.

## Requirements

| REQ ID | Requirement |
|---|---|
| REQ-001 | The homepage must communicate Dharshan's name, fresher positioning, core strengths, and primary call to action within the first viewport. |
| REQ-002 | The site must present a concise professional story grounded in electronics, data, AI, and end-to-end building. |
| REQ-003 | The site must display core skills in Generative AI, Python, SQL, machine learning, NLP, analytics, and frontend/backend fundamentals. |
| REQ-004 | The site must feature the strongest GitHub projects with verified descriptions, technologies, outcomes, and repository links. |
| REQ-005 | The site must present education, internships, and achievements without inventing dates or locations. |
| REQ-006 | The site must provide clear GitHub, LinkedIn, and confirmed contact actions. |
| REQ-007 | The site must be responsive, accessible, keyboard usable, and respect reduced-motion preferences. |
| REQ-008 | The site must have SEO metadata, social preview metadata, and a deployable production build. |
| REQ-009 | The site must make unverified LinkedIn/contact details explicit and prevent them from appearing as facts. |

## Implementation Steps

### Step 1: Project foundation
- **Plan item**: P1.1
- **Requirements**: REQ-001, REQ-007, REQ-008
- **Design inputs**: `research.md`, resume PDF, GitHub profile
- **Description**: Initialize Vite + React + TypeScript, configure strict lint/type checks, establish the design tokens, global layout, routing, and deployment-ready build.

### Step 2: Typed portfolio content model
- **Plan item**: P2.1
- **Requirements**: REQ-002, REQ-003, REQ-004, REQ-005, REQ-009
- **Design inputs**: Resume facts, GitHub repository README facts, LinkedIn access limitation
- **Description**: Create typed content for profile, skills, projects, experience, education, achievements, and social links. Use a separate `contact` object whose email/phone fields remain optional until confirmed.

### Step 3: Core visual system and shared components
- **Plan item**: P3.1
- **Requirements**: REQ-001, REQ-007
- **Design inputs**: UI/UX direction in `research.md`
- **Description**: Implement the visual language, responsive container, navigation, typography, buttons, cards, badges, section headings, focus states, and motion primitives.

### Step 4: Homepage sections and recruiter narrative
- **Plan item**: P4.1
- **Requirements**: REQ-001, REQ-002, REQ-003, REQ-004, REQ-005, REQ-006
- **Design inputs**: Resume, GitHub project summaries
- **Description**: Build the hero, professional story, skills, featured projects, experience, education, achievements, and contact sections. The hero should establish "AI/Data Fresher" positioning and link to projects and contact.

### Step 5: Project storytelling
- **Plan item**: P5.1
- **Requirements**: REQ-004, REQ-009
- **Design inputs**: GitHub repository details
- **Description**: Present projects with problem, approach, technologies, evidence, and repository links. Feature the medical RAG assistant, nutrition analytics, smart research assistant, and social media analytics; include the remaining GitHub projects in a secondary list.

### Step 6: SEO, accessibility, and production readiness
- **Plan item**: P6.1
- **Requirements**: REQ-006, REQ-007, REQ-008
- **Design inputs**: Final content model
- **Description**: Add metadata, Open Graph/Twitter cards, JSON-LD, favicon, sitemap/robots where appropriate, image optimization, accessibility checks, and deployment configuration.

### Step 7: Validation and launch
- **Plan item**: P7.1
- **Requirements**: REQ-001 through REQ-009
- **Design inputs**: Completed implementation
- **Description**: Run type checking, linting, unit tests, production build, responsive browser checks, keyboard checks, and Lighthouse audits. Confirm all user-provided facts before launch.

## Project Structure

```text
portfolio/
├── public/
│   ├── favicon.svg
│   ├── og-image.svg
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── layout/
│   │   ├── sections/
│   │   └── ui/
│   ├── content/
│   │   └── portfolio.ts
│   ├── hooks/
│   ├── styles/
│   │   └── globals.css
│   ├── types/
│   │   └── portfolio.ts
│   ├── App.tsx
│   └── main.tsx
├── tests/
│   └── e2e/
├── .env.example
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── plan.md
```

## Task Breakdown

### Phase 1: Setup

- [x] T001 [P] [Plan:1.1] Scaffold the Vite React TypeScript app in the portfolio root.
- [x] T002 [P] [Plan:1.1] Add strict TypeScript, ESLint, Prettier, and package scripts in package.json and tsconfig.json.
- [x] T003 [P] [Plan:1.1] Install React, Vite, Framer Motion, Lucide React, Vitest, Testing Library, and Playwright dependencies.
- [x] T004 [Plan:1.1] Configure Vite and test aliases in vite.config.ts and tsconfig.json.
- [x] T005 [Plan:1.1] Create the base public assets and index.html metadata shell.

### Phase 2: Foundation

- [x] T006 [Plan:2.1] Define the typed portfolio content interfaces in src/types/portfolio.ts.
- [x] T007 [Plan:2.1] Create the verified portfolio content dataset in src/content/portfolio.ts.
- [x] T008 [Plan:2.1] Add optional contact fields and an explicit `confirmed` flag to prevent unverified details from rendering.
- [x] T009 [Plan:1.1] Create design tokens and global styles in src/styles/globals.css.
- [x] T010 [Plan:1.1] Create reusable layout primitives and section heading components in src/components/layout and src/components/ui.
- [x] T011 [Plan:1.1] Implement responsive navigation with keyboard support and active-section behavior.

### Phase 3: Core UI

- [x] T012 [Plan:3.1] Build the hero section with name, positioning, concise value proposition, and primary actions.
- [x] T013 [Plan:3.1] Build the profile story section connecting electronics, data, AI, and end-to-end problem solving.
- [x] T014 [Plan:3.1] Build the skills section with grouped skill badges and accessible labels.
- [x] T015 [Plan:3.1] Build reusable project cards with repository links and evidence-oriented copy.
- [x] T016 [Plan:3.1] Build the experience timeline with Popular Systems and CodeAlpha entries.
- [x] T017 [Plan:3.1] Build education and achievements sections using verified resume facts.
- [x] T018 [Plan:3.1] Build the contact section with GitHub, LinkedIn, and conditionally rendered confirmed contact details.

### Phase 4: Project Storytelling

- [x] T019 [Plan:4.1] Add the Intelligent Medical Diagnosis Assistant case-study card with RAG, Merck Manuals, 4,000+ pages, and 4.5/5 groundedness/relevance evidence.
- [x] T020 [Plan:4.1] Add the Food & Health Nutrition Analytics project with MySQL, SQL, Power BI, and dashboard evidence.
- [x] T021 [Plan:4.1] Add the Smart Research Assistant project with FLAN-T5, TinyLlama, Streamlit, and Hugging Face details.
- [x] T022 [Plan:4.1] Add the Social Media Analytics, Handwritten Digit Recognition, and Python Tutor Chatbot projects.
- [x] T023 [Plan:4.1] Add project filtering or a featured/other grouping so the page remains scannable.

### Phase 5: Polish and Launch

- [x] T024 [Plan:5.1] Add SEO metadata, Open Graph/Twitter cards, JSON-LD, and canonical URL support in index.html and src.
- [ ] T025 [Plan:5.1] Add responsive imagery, favicon, social preview image, sitemap, and robots.txt. **Blocked: deployment domain not confirmed**
- [x] T026 [Plan:5.1] Add reduced-motion behavior, focus styles, semantic landmarks, and skip navigation.
- [x] T027 [Plan:6.1] Add production deployment configuration for the selected host.
- [x] T028 [Plan:7.1] Add focused component tests and Playwright journeys for navigation, projects, and contact actions.
- [x] T029 [Plan:7.1] Run type check, lint, tests, production build, and responsive browser validation.
- [x] T030 [Plan:7.1] Run Lighthouse and resolve failures for performance, accessibility, SEO, and best practices.
- [x] T031 [Plan:7.1] Perform a final fact audit against the resume and GitHub repositories; flag all unresolved LinkedIn details.

## Requirement Mapping

| REQ ID | Description | Plan Items | Implementation Evidence |
|---|---|---|---|
| REQ-001 | Recruiter-first hero and positioning | P1.1, P3.1 | src/components/sections/Hero.tsx, src/content/portfolio.ts |
| REQ-002 | Professional story | P2.1, P4.1 | src/components/sections/About.tsx, src/content/portfolio.ts |
| REQ-003 | Core skill display | P2.1, P3.1 | src/components/sections/Skills.tsx, src/content/portfolio.ts |
| REQ-004 | Verified project showcase | P2.1, P4.1, P5.1 | src/components/sections/Projects.tsx, src/content/portfolio.ts |
| REQ-005 | Education, experience, achievements | P2.1, P3.1 | src/components/sections/Experience.tsx, src/components/sections/Education.tsx |
| REQ-006 | Clear social/contact actions | P3.1, P5.1 | src/components/sections/Contact.tsx, index.html |
| REQ-007 | Responsive and accessible UI | P1.1, P3.1, P5.1 | src/styles/globals.css, src/components/layout, tests/e2e |
| REQ-008 | SEO and deployable build | P1.1, P5.1, P6.1 | index.html, public, vite.config.ts |
| REQ-009 | Accuracy and unverified data handling | P2.1, P4.1, P7.1 | src/content/portfolio.ts, final fact audit |

## Testing Strategy

- **appType**: SPA
- **Critical user journeys**:
  1. Visitor understands Dharshan's role focus and opens the project section.
  2. Visitor explores a featured project and reaches its GitHub repository.
  3. Visitor navigates from the mobile menu to experience and contact.
  4. Visitor uses keyboard-only navigation and visible focus.
  5. Visitor opens GitHub and LinkedIn links without broken URLs.
- **primaryValidationStack**: Vitest + Testing Library + Playwright + Lighthouse
- **fallbackMatrix**:
  - `browser-tier`: Playwright → manual browser validation. Prerequisite: Node.js + Playwright
- **Environment requirements**: Node.js 20+, npm/pnpm, modern Chromium
- **knownGaps**: Manual validation replaces automated browser checks if Playwright is unavailable.
- **Test data strategy**: Use the typed portfolio dataset directly; no external data or secrets.
- **Acceptance criteria**: All journeys pass at 375 px and 1440 px; no critical accessibility violations; production build succeeds; no broken internal/external links.
- **Validation review expectations**: Reviewer confirms facts, responsive layout, keyboard behavior, reduced-motion behavior, and deployed URL.

## Open Confirmation Items

- Exact LinkedIn employment dates, current title, location, and any additional experience.
- Confirmed email address and optional phone number.
- Preferred portfolio domain and deployment host.
- Preferred visual direction if the user wants a different style from the proposed AI/data aesthetic.

