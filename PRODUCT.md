# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary users:** Colombian high school students in grades 10 and 11 preparing independently for the Saber 11 (ICFES) exam, studying across both mobile phones and desktop computers.

## Product Purpose

**Práctica ICFES** is a web preparation platform for Colombia's Saber 11 exam covering its five official areas: Lectura crítica, Matemáticas, Sociales y ciudadanas, Ciencias naturales, and Inglés. It helps students practice deliberately, understand why answers are right or wrong, simulate real exam timing, and track their readiness over time. Success means a student can start practicing immediately with zero friction and feel genuinely prepared for exam day.

## Positioning

Unlike its parent project (`laravel-quiz-livewire`, a general technical-interview quiz platform with a playful/gamified aesthetic), Práctica ICFES is built specifically around the Colombian Saber 11 exam experience:
- Focused practice by official Saber 11 area with immediate feedback and clear explanations.
- Timed full-length simulations faithful to the real Saber 11 format.
- Account-backed progress tracking, estimated score, and weak-area diagnostics.
- Instant quick-start practice without mandatory registration.

## Operating Context

- Students alternate between short mobile study sessions (commuting, between classes, quick drills) and longer focused desktop sessions (reading passages, timed simulations).
- The real Saber 11 exam revolves around reading comprehension, charts/data interpretation, multiple-choice booklets (cuadernillos), answer sheets, time management, and area-by-area score weighting.

## Capabilities and Constraints

- **Stack:** Laravel 13, React 19, Inertia.js 3, Tailwind CSS 4, Vite 7, MySQL (`icfes_practica`).
- **Existing routes and screens:**
  - `/` (`Home`): Landing and entry to the five official areas.
  - `/practica/{area}` (`Practice`): Area practice view (currently a placeholder without database-backed questions yet; redesign should enrich it with real study/exercise structure while keeping any illustrative sample content clearly honest).
  - `/login` and `/register` (`Auth`): Session-based authentication backed by MySQL, plus `/logout`.
- **Must preserve:** The name **Práctica ICFES**, the five official Saber 11 areas (`lectura-critica`, `matematicas`, `sociales-y-ciudadanas`, `ciencias-naturales`, `ingles`), and working guest + authenticated flows.
- **Undecided / future backend scope:** Question bank database schema, scoring engine, and full timed-simulation persistence are not yet built in the backend; UI should not fabricate live user metrics or fake commercial claims.

## Brand Commitments

- Must be visually distinct from the parent project (`laravel-quiz-livewire`, which uses a playful green/blue tactile Duolingo-like UI with rounded-full 3D-shadow buttons and mesh gradients).
- Must feel substantially richer and more purposeful than the current minimal placeholder layout (`icfes-practica`'s current sparse cream/book-spine layout).
- Spanish (Colombia, `es-CO`) throughout.

## Evidence on Hand

- Official five Saber 11 areas defined in `app/Http/Controllers/PracticeController.php`.
- Working Inertia + React + Laravel authentication routes in `routes/web.php`.
- **Absences (do not fabricate):** No real student testimonials, no real user counts, no real institution logos, and no live database question bank yet (any preview/sample exercise must be clearly presented as an illustrative sample).

## Product Principles

1. **Zero-friction start:** Let students jump into practice immediately without forcing account creation, while making the value of an account (progress, diagnostics, score estimates) clear.
2. **Exam-true clarity:** Treat Saber 11 seriously—structured reading, clear options, honest feedback, and calm focus over noisy gamification.
3. **Mobile-and-desktop continuity:** Every practice flow and navigation pattern must work comfortably on a phone screen as well as a desktop monitor.
4. **Honest proof:** Never invent stats, testimonials, or fake scores; demonstrate the learning mechanism itself.

## Accessibility & Inclusion

- High readability for long reading-comprehension passages and Spanish accents/punctuation.
- Keyboard navigable and `prefers-reduced-motion` respectful.
