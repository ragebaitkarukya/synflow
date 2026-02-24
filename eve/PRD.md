# Product Requirements Document (PRD) – SynFlow v1.0
**Digital Therapeutic Ecosystem for ADHD & Dyslexia**  
**Version:** 1.0 (MVP + Core Platform)  
**Date:** February 24, 2026  
**Status:** Final – Use this document to build the entire website, browser extension, mobile app, and B2B integration.

## 1. Vision & Objectives

**Vision**  
SynFlow is the first truly autonomous, predictive digital therapeutic that removes cognitive friction for neurodivergent learners in real time — without any manual toggling, diagnosis, or extra cognitive load.

**One-sentence pitch**  
“SynFlow watches how your brain works and instantly reshapes the digital world around you so you can stay in flow.”

**Core Objectives**
1. Reduce task abandonment by ≥40% for ADHD/dyslexic users (measured via local telemetry).
2. Increase reading comprehension & dwell time by ≥35% on academic content.
3. Achieve 85%+ weekly retention for individual users.
4. Become the default accessibility layer for Indian coaching platforms (Physics Wallah, Allen, Byju’s) via LTI 1.3.
5. Operate 100% locally for privacy (zero behavioral data leaves the device).

**Business Goals**
- Freemium consumer growth → 50k MAU in 6 months.
- B2B institutional licensing → 5 major Indian edtech platforms by end of 2026.
- Revenue: 60% from institutions, 40% from Pro subscriptions.

## 2. Target Users & Personas (Detailed)

**Primary Persona – Aarav Sharma (17)**  
- Class 12, Kota, preparing for JEE Advanced.  
- Diagnosed ADHD + Dyslexia (comorbid).  
- Studies 14–18 hrs/day, severe time-blindness, visual crowding, frequent tab-switching.  
- Pain points: dense NCERT PDFs, Physics Wallah lectures, mock tests.  
- Needs: automatic focus mode, bionic reading, micro-timers, AI simplification, exam mode.

**Secondary Persona – Priya Mehta (34)**  
- Mathematics teacher at Allen Career Institute, 180 students.  
- Wants class-level cognitive load analytics without invading privacy.  
- Needs educator dashboard + LTI integration with existing LMS.

**Tertiary Persona – Ramesh Patel (48)**  
- Parent of 15-year-old dyslexic daughter.  
- Needs non-invasive traffic-light insights + IEP/504 tracker.  
- Zero keystroke logging, zero screenshots.

**User Segments**
- Individual students (freemium)  
- Coaching institutes & schools (B2B)  
- Parents (linked accounts)

## 3. Core Features (MVP Scope)

### 3.1 Adaptive Focus Engine (The Brain)
- Local telemetry only (TensorFlow.js):
  - Tab switching velocity (`chrome.tabs.onActivated`)
  - Scroll & input cadence
  - Opt-in WebGazer.js gaze tracking (no video stored)
- Triggers “Focus Mode” automatically when thresholds breached (configurable but smart defaults).
- All processing on-device. No cloud telemetry.

### 3.2 Focus Mode Interventions (Instant, Zero-Tap)
1. Digital sensory overlay (user-chosen soft tint: peach, mint, pale green)
2. Dynamic reading ruler (follows cursor/touch, dims periphery)
3. Bionic text chunking (2–3 sentence blocks + initial-letter bold)
4. Typography override (OpenDyslexic + optimal spacing, no justified text, zebra striping)
5. STEM accessibility (auto-detect LaTeX/images → MathML + color-coded variables)
6. AI Content Simplification (highlight or auto-trigger → GPT-4o-mini summary + bullets + analogies). Future: fully local quantized Llama 3 via WebGPU.

### 3.3 Executive Function Tools
- Micro-burst timers (10–15 min gentle depleting progress bar at top – never Pomodoro)
- Focus Room (WebRTC peer-to-peer body doubling)
  - Modes: Video (with blur), Avatar/Presence only, Task Declaration
  - Low-latency, privacy-first

### 3.4 Dashboards & Portals
- **Student** – Personal dashboard in extension popup + web
- **Educator** – Anonymized class cognitive load heatmap, extraneous load alerts, LTI gradebook sync
- **Parent** – Traffic-light cognitive effort summary + IEP/504 tracker (no keystroke logging)

### 3.5 High-Stakes Exam Mode
- Mock test layer with keyboard navigation, screen-reader optimized, simulated accommodations
- Works on Physics Wallah, Allen, NTA mock portals

### 3.6 B2B Institutional Features (MVP+)
- LTI 1.3 + OneRoster SSO & roster sync
- Caliper/xAPI analytics export
- SIS bidirectional sync
- Admin console for accommodation management

## 4. User Stories & Acceptance Criteria (Key Examples)

**US-01** As a student with ADHD, I want Focus Mode to activate automatically so I don’t have to think about it.  
Acceptance: When >5 tabs switched in <30s or gaze leaves content >15s → Focus Mode on. User can disable with one tap.

**US-07** As a dyslexic student, I want dense text automatically chunked and bionic-styled so reading is less painful.  
Acceptance: Paragraphs >3 sentences are split; OpenDyslexic applied; initial letters bolded.

**US-12** As an educator, I want to see aggregated cognitive load per module without identifying students.  
Acceptance: Heatmap + “70% of class struggling on Module 3 – Physics” alert.

**US-18** As an institution, I want single sign-on via LTI 1.3 so students never manage extra logins.  
Acceptance: Seamless launch from Canvas/Moodle/Physics Wallah.

## 5. Non-Functional Requirements

**Privacy & Security**
- 100% local inference (TensorFlow.js, WebGPU)
- No behavioral data ever leaves device
- GDPR + Indian DPDP Act compliant
- Shadow DOM isolation for all injected UI

**Performance**
- Extension bundle < 1.8 MB gzipped
- No perceptible lag on 4-year-old laptops
- Mobile app < 25 MB install size (Expo DOM first)

**Accessibility**
- WCAG 2.2 AA + Section 508
- Full VoiceOver / TalkBack support
- Minimum 48 dp touch targets
- High-contrast mode that is actually comfortable (no pure black/white)

**Cross-Platform**
- Browser: Chrome, Edge, Firefox (Manifest V3)
- Mobile: iOS & Android (React Native + Expo DOM)
- Future: Progressive Web App

## 6. Technical Constraints (from tech-stack.md)

- Extension: WXT + Vite + React + Tailwind + Shadow DOM
- Mobile: React Native + Expo `use dom` directive (reuse web components)
- AI: GPT-4o-mini (MVP) → local Llama 3 (Phase 2)
- ML: TensorFlow.js + WebGazer.js (local only)
- Video: WebRTC (peer-to-peer)
- B2B: LTI 1.3, OneRoster, Caliper/xAPI

## 7. Design & UX Guidelines (from design-doc.md)

- Empathy-centered microcopy (“Looks heavy? Want a quick summary or 5-min breather?”)
- Sensory-friendly palette only
- Progressive disclosure everywhere
- No dark patterns, no guilt, no streaks
- All animations 300ms ease-out, never bouncy

## 8. B2B Integration Requirements

- LTI 1.3 deep linking & grade passback
- OneRoster roster sync
- Admin dashboard for bulk licensing & usage reports
- White-label option for large coaching chains

## 9. Roadmap

**MVP (Q1 2026)**
- Browser extension (Chrome first)
- Core Focus Engine + all interventions
- Micro-timers + Focus Room (avatar mode)
- Student dashboard
- Freemium + Pro tier

**Phase 2 (Q2 2026)**
- Mobile app (Expo DOM)
- Educator & Parent portals
- LTI 1.3 integration (first 2 platforms)
- Local AI simplification

**Phase 3 (Q3–Q4 2026)**
- Full local LLM
- Institutional analytics suite
- Exam mode for NTA portals
- 5+ B2B clients

## 10. Success Metrics & KPIs

**Product**
- Weekly active Focus Mode sessions: ≥12 min average
- Retention: 85% D7, 60% D30
- NPS ≥ 70

**Business**
- 50k MAU
- 500 paid Pro users
- 5 institutional contracts (minimum 10k students each)

**Clinical/Impact**
- Self-reported focus improvement ≥40%
- Mock test score improvement for neurodivergent cohort (tracked via partner platforms)
