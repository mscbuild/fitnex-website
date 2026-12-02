# Fitnex — implementation plan

## Scope
Fitnex is a vibrant personal-training community website with an immersive homepage, weekly class countdown, browsable events, routes, registration/payment interaction, attendance motivation, a photo zone, beginner guidance, and an organizer admin view.

## Design options considered
- **Neon Training Club** — 0.08: dark industrial canvas, cobalt light, lime energy, oversized condensed headlines.
- **Editorial Track Club** — 0.06: warm paper, monochrome photography, red timing accents, race-day typography.
- **Soft Wellness Grid** — 0.04: pale mist background, mint gradients, rounded cards, calm editorial spacing.

## Chosen direction: Neon Training Club

### Design Movement
Contemporary sports editorial meets brutalist training-room signage: high-contrast blocks, cropped photography, hard lines, and asymmetrical content rails.

### Core Principles
1. Momentum first: every section makes the next action obvious.
2. Proof over promise: show live capacity, registrants, and attendance streaks.
3. Utility with attitude: useful details are framed as energetic visual moments.
4. Human community: faces, names, and shared rituals keep the product warm.

### Color Philosophy
The base is near-black/navy to feel focused and premium. Electric lime is the ownable energy color for action and progress. Cobalt blue adds performance-tech credibility; coral is reserved for urgency and live status.

### Layout Paradigm
Use an editorial split-screen with offset modules, narrow utility rails, and large media crops rather than centered card grids. Hero copy anchors left while the training image and countdown occupy the right.

### Signature Elements
- Lime slash motif used in the wordmark, active tabs, and progress marks.
- Cobalt route lines and coral timing chips for wayfinding/status.
- Small uppercase utility labels paired with oversized condensed headlines.

### Interaction Philosophy
Interactions should feel like checking into a class: fast, tactile, and rewarding. Buttons use compact verbs, overlays keep context visible, and successful registration immediately updates the participant count and leaderboard.

### Animation
Use short 180–260ms ease-out transitions, slight lift on hover, and a subtle pulse on live countdown dots. Avoid ornamental motion that competes with the class CTA.

### Typography System
Use `Barlow Condensed` for headlines and `DM Sans` for interface copy. Headlines are uppercase, tight, and oversized; utility labels are 10–12px with tracking; body copy stays at comfortable 15–17px.

### Brand Essence
Personal training for people who want structure, momentum, and a crew — not a crowded gym floor. Personality: direct, electric, welcoming.

### Brand Voice
Short, kinetic, specific. Example lines: “Show up. Level up.” and “Your week has a pace. Pick yours.”

### Wordmark & Logo
FITNEX is set as a compact all-caps wordmark with a lime forward slash cutting through the X, suggesting motion and a route marker.

### Signature Brand Color
Electric lime `#D9F94B`.

## Implementation structure
- `client/src/pages/Home.tsx`: public Fitnex experience, local interaction state, registration/payment modal, admin view.
- `client/src/index.css`: full visual system, responsive layout, map illustration, modal and dashboard styling.
- `client/src/App.tsx`: route shell for `/` and `/admin`.
- `public/manus-routes.json`: discoverable page route declarations.
- `server/`: starter server remains available for future database-backed events, payment webhooks, and announcements; current demo interactions are intentionally front-end responsive for preview.
