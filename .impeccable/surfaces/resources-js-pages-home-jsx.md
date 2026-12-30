---
version: 1
slug: "resources-js-pages-home-jsx"
primary_target: "resources/js/pages/Home.jsx"
related_targets: ["resources/js/Layout.jsx","resources/js/pages/Practice.jsx","resources/js/pages/Auth.jsx"]
---

# Surface Brief: Práctica ICFES (Home, Practice, Auth)

- **Scope:** Whole application visual redesign (`resources/js/pages/Home.jsx`, `resources/js/pages/Practice.jsx`, `resources/js/pages/Auth.jsx`, `resources/js/Layout.jsx`, `resources/css/app.css`, `resources/views/app.blade.php`).
- **Visitor Mode:** Persuade on `/` (`Home`); Operate on `/practica/{area}` (`Practice`) and `/login`, `/register` (`Auth`).
- **Audience & Job:** Colombian grade 10–11 students preparing independently for Saber 11 on mobile and desktop who want a modern, distraction-free study space with instant zero-friction practice, clear explanations, timed simulations, and optional account access.
- **Constraints:** Preserve name "Práctica ICFES", the five official Saber 11 areas, Spanish (`es-CO`), working guest + authenticated flows, and strict honesty (label illustrative sample exercises as samples; no fabricated metrics or testimonials). Clearly differentiate from both `laravel-quiz-livewire` (playful green/white tactile UI) and the rejected antique Coptic-bookbinding direction.

## Direction contract

- **THESIS:** Práctica ICFES is a modern dark-mode focus studio ("Estudio Nocturno de Enfoque") built for glare-free Saber 11 concentration on mobile and desktop—refusing both playful gamified ed-tech (`laravel-quiz-livewire`) and antique paper/book aesthetics.
- **OWN-WORLD:** Deep obsidian ground (`#0B0F17`), elevated studio slate (`#131A26`), recessed input/option panels (`#0F1520`), hairline slate borders (`#1E293B`), crisp ice-white ink (`#F8FAFC`), muted slate secondary (`#94A3B8`), warm electric amber primary accent (`#F59E0B`), emerald correct state (`#34D399`), and rose alert state (`#FB7185`); set in Bricolage Grotesque (display), Public Sans (body/UI), and JetBrains Mono (timers, counts, option keys).
- **STORY:** A student opens a calm, ultra-modern dark study station, immediately sees the five official Saber 11 areas and tries a live illustrative question with instant feedback, then jumps straight into any area or creates an account.
- **FIRST VIEWPORT:** Clean top bar with amber lamp mark and account actions; asymmetric two-column desktop hero (stacked cleanly on mobile) with Bricolage Grotesque display headline (no kicker above it), concise value statement, amber primary + obsidian secondary actions, interactive 5-area selector list on the left, and a live interactive Saber 11 sample exercise panel on the right.
- **FORM:** Estudio Nocturno de Enfoque (`pick-r2`), IMPECCABLE'S PICK selected by the user in re-roll round 1; `seed:69bd03d240bbeb53`.
- **FINISH:** unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.
