# Aerion Medtech — Frontend Web Application

A responsive, single-page corporate and lead-generation web application built for **Aerion Medtech** (a healthcare innovation and certified medical technology procurement company based in Ahmedabad, India). Features a scroll-spy navigation system, company & founder showcase, Formspree-powered enquiry workflow, interactive legal/discovery modals, and an AI-powered floating chat assistant.

---

## Table of Contents

- [Tech Stack & Design Choices](#tech-stack--design-choices)
- [Folder & File Structure](#folder--file-structure)
- [Architecture & Runtime Flows](#architecture--runtime-flows)
- [Key Engineering Features ("What & Why")](#key-engineering-features-what--why)
- [Getting Started & Scripts](#getting-started--scripts)
- [Environment Variables](#environment-variables)
- [Key Bug Fixes & Quality Improvements](#key-bug-fixes--quality-improvements)
- [Future Optimization Opportunities](#future-optimization-opportunities)
- [Interview & Resume Quick-Prep Guide](#interview--resume-quick-prep-guide)

---

## Tech Stack & Design Choices

| Layer | Technology | Version | Why It Was Chosen |
|---|---|---|---|
| **UI Library** | React + React DOM | `^19.1.1` | Component-based UI with hooks (`useState`, `useEffect`, `useRef`, `useCallback`) for clean state isolation across sections. |
| **Build Tool** | Vite (`@vitejs/plugin-react`) | `^7.1.0` | Fast development HMR, tree-shaken ES module bundling, and lightweight production output (~71.5 kB gzipped JS). |
| **Styling** | Tailwind CSS v4 (`@tailwindcss/vite`) | `^4.1.11` | First-party Vite plugin requiring zero `tailwind.config.js` or PostCSS boilerplate; rapid responsive design across mobile, tablet, and desktop. |
| **Icons** | `react-icons` (`react-icons/fa`) | `^5.5.0` | Tree-shakeable SVG icons instead of loading full external icon font stylesheets. |
| **Lead Capture** | Formspree (`POST` with `FormData`) | — | Serverless form submission (`https://formspree.io/f/xkgbegry`), keeping enquiry delivery reliable even if the AI chat backend is sleeping. |
| **AI Assistant** | Custom Backend API (`VITE_API_BASE_URL`) | — | Connects to a dedicated `/chat` endpoint for dynamic welcome greetings and real-time visitor Q&A. |
| **Linting** | ESLint (Flat Config) | `^9.32.0` | Enforces `js.configs.recommended`, `eslint-plugin-react-hooks`, and `eslint-plugin-react-refresh`. |
| **Hosting** | Netlify (SPA static build) | — | Configured with `base: '/'` in `vite.config.js`; pairs with a startup backend wake-up ping to offset cloud cold starts. |

---

## Folder & File Structure

```text
AerionF/
├── index.html                   # HTML entry point, SEO meta description, Google site verification, favicon
├── package.json                 # Project metadata, scripts (dev, build, lint, preview), and dependencies
├── package-lock.json            # Exact locked dependency tree for reproducible builds
├── vite.config.js               # Vite configuration (base: '/', React plugin, Tailwind v4 Vite plugin)
├── eslint.config.js             # ESLint 9 flat config for JS/JSX, React Hooks, and Fast Refresh rules
├── README.md                    # Complete project & interview documentation
├── public/                      # Unhashed static assets copied directly to dist/ root
│   ├── Aerionlogo.png           # Favicon referenced in index.html
│   ├── notify.mp3               # Audio chime played by Chatbot 5s after Discover modal dismissal
│   └── vite.svg                 # Default template SVG (unused)
└── src/
    ├── main.jsx                 # React 19 createRoot mount inside <StrictMode> + global CSS import
    ├── App.jsx                  # Root component; fires backend wake-up health check on mount
    ├── App.css                  # Empty stylesheet placeholder
    ├── index.css                # Tailwind v4 import, smooth scroll, modal/chat keyframes, scoped scrollbar
    ├── assets/                  # Bundled & content-hashed media imported as ES modules
    │   ├── aerionstick.png      # Brand logo rendered in Navbar (~130 KB)
    │   ├── bg4.jpg              # Full-bleed Hero background image (~202 KB)
    │   ├── founder.jpg          # Portrait of founder Aarya Lekhadia (~628 KB)
    │   └── react.svg            # Default template SVG (unused)
    ├── pages/
    │   └── Homepage.jsx         # Single-page composition assembling all 8 UI sections
    └── components/
        ├── Navbar.jsx           # Sticky header, scroll-shrink logo, IntersectionObserver scroll-spy, mobile drawer
        ├── Hero.jsx             # Full-screen hero banner, CTAs, bottom-left "Discover" pill, auto-opening modal
        ├── About.jsx            # "About the Company" & "Our Mission" cards (#about)
        ├── Services.jsx         # "Founder's Note" & "About the Founder" sections (#OurServices)
        ├── Enquiry.jsx          # Two-column contact details & Formspree enquiry form (#enquire)
        ├── Faq.jsx              # Accessible FAQ accordion with 8 visible + 7 expandable items (#faq)
        ├── Footer.jsx           # Quick links, social links, locations, credit, Privacy & Terms modals (#contact)
        └── Chatbot.jsx          # Floating AI assistant, lazy greeting, unread badge, audio unlock & /chat integration
```

### Detailed File Responsibilities

- **`index.html`**: Sets `Aerion Medtech | Trusted Medical Innovation`, meta description for healthcare device certification (FDA/CE), Google Search Console verification (`google-site-verification`), and `/Aerionlogo.png` icon.
- **`src/App.jsx`**: Executes a non-blocking `GET` request to `import.meta.env.VITE_API_BASE_URL` on mount (guarded when unset and cancelled cleanly via `AbortController` on unmount) so free-tier/serverless backends spin up before a user opens the chat widget.
- **`src/pages/Homepage.jsx`**: Composes `Navbar`, `Hero`, `About`, `Services`, `Enquiry`, `FAQSection`, `Footer`, and `ChatBot` in a single-page flow without requiring `react-router-dom`.
- **`src/components/Navbar.jsx`**:
  - Shrinks header padding (`py-4` → `py-2`) and logo size (`h-16 sm:h-20` → `h-12 sm:h-16`) when `window.scrollY > 20`.
  - Uses `IntersectionObserver` (`threshold: 0.2`, `rootMargin: "-100px 0px -100px 0px"`) to highlight the active nav item, mapping both `#about` and `#OurServices` to `"about"`.
  - Dynamically subtracts `nav.offsetHeight` during smooth scroll so fixed navigation never obscures section titles.
  - Manages a slide-in mobile drawer with outside-click dismissal (`menuRef` + `buttonRef`) and `aria-expanded`.
- **`src/components/Hero.jsx`**:
  - Renders the `min-h-screen` hero section (`#home`) with a `#1F2F5A/80` navy overlay and brand accent `#ae7e4b`.
  - Auto-opens the **Discover Aerion Medtech** modal 2 seconds after mount; supports `Escape` key and backdrop click-to-close.
  - Dispatches `window.dispatchEvent(new Event("aboutClosed"))` on modal close to coordinate the chatbot nudge without shared state or prop drilling.
- **`src/components/About.jsx`**: Presents company procurement capabilities (FDA-approved, CE-marked, ISO-compliant sourcing and future manufacturing vision) and mission statement (`#about`).
- **`src/components/Services.jsx`**: Renders **Founder’s Note** and **About the Founder** (Aarya Lekhadia, Biomedical Engineer educated at UPenn & Penn State) under `#OurServices`. *(Note: Retained the `Services.jsx` filename and `#OurServices` ID from earlier iterations while mapping `#OurServices` to `"about"` in `Navbar.jsx`.)*
- **`src/components/Enquiry.jsx`**: Collects `name`, `email`, `organization`, `designation`, `inquiry` category, and `message`, submitting `FormData` to Formspree with `Accept: application/json`, loading state (`Submitting...`), and error handling.
- **`src/components/Faq.jsx`**: Displays 8 core FAQs (`faqsVisible`) and toggles 7 additional FAQs (`faqsHidden`) covering regulatory certifications (FDA, CE, ISO, CDSCO, BIS), clinical evidence, logistics, training, partnerships, and credit terms.
- **`src/components/Footer.jsx`**: Houses quick navigation, external social links (`target="_blank" rel="noopener noreferrer"`), India & worldwide operations info, and on-demand **Privacy Policy** and **Terms of Use** modals with `Escape`/backdrop dismissal.
- **`src/components/Chatbot.jsx`**:
  - Floating bottom-right toggle button with unread badge (`1`).
  - Fetches an AI-generated greeting once on first open (`hasFetchedGreeting`), falling back gracefully when offline or unconfigured.
  - Unlocks browser autoplay for `/notify.mp3` on first user interaction (`click`, `keydown`, `scroll`, `touchstart`, etc.) so the 5-second post-modal notification chime plays reliably.

---

## Architecture & Runtime Flows

### Component Structure

```mermaid
flowchart TD
    Main["main.jsx (StrictMode)"] --> App["App.jsx (Backend Wake-Up Ping)"]
    App --> Home["pages/Homepage.jsx"]
    Home --> Nav["Navbar.jsx (Scroll-Spy + Mobile Drawer)"]
    Home --> Hero["Hero.jsx (Hero + Auto Discover Modal)"]
    Home --> About["About.jsx (Company & Mission)"]
    Home --> Services["Services.jsx (Founder's Note & Bio)"]
    Home --> Enquiry["Enquiry.jsx (Formspree Form)"]
    Home --> Faq["Faq.jsx (Expandable Accordion)"]
    Home --> Footer["Footer.jsx (Links + Privacy/Terms Modals)"]
    Home --> Bot["Chatbot.jsx (AI Assistant + Audio Nudge)"]
```

### Runtime Interaction Sequence

```mermaid
sequenceDiagram
    participant Visitor
    participant App as App.jsx
    participant Hero as Hero.jsx
    participant Bot as Chatbot.jsx
    participant Backend as Backend (VITE_API_BASE_URL)
    participant Formspree

    App->>Backend: GET VITE_API_BASE_URL (wake cold-start instance)
    Note over Hero: 2000ms timer after mount
    Hero->>Visitor: Display "Discover Aerion Medtech" modal
    Visitor->>Hero: Close modal (button / Escape / backdrop)
    Hero->>Bot: Dispatch window event "aboutClosed"
    Note over Bot: 5000ms timer; if chat unopened, show badge "1" & play /notify.mp3
    Visitor->>Bot: Open chat widget
    Bot->>Backend: POST /chat (welcome prompt)
    Backend-->>Bot: { reply }
    Visitor->>Bot: Send question
    Bot->>Backend: POST /chat { message }
    Backend-->>Bot: { reply }
    Visitor->>Formspree: POST FormData (Enquiry form)
    Formspree-->>Visitor: HTTP 200 OK -> Reset form & show confirmation
```

---

## Key Engineering Features ("What & Why")

1. **Cold-Start Mitigation (`App.jsx`):**
   - Cloud backends on sleep-on-idle tiers can take 20–50s on the first request. Pinging `VITE_API_BASE_URL` when the SPA mounts warms up the server silently while the visitor reads the hero section.
2. **IntersectionObserver Scroll-Spy (`Navbar.jsx`):**
   - Replaces expensive `scroll` event position calculations with `IntersectionObserver` (`rootMargin: "-100px 0px -100px 0px"`), keeping scroll performance smooth and highlighting `#about` across both `#about` and `#OurServices`.
3. **Browser Autoplay Unlock (`Chatbot.jsx`):**
   - Modern browsers reject programmatic `audio.play()` without a prior user gesture. `Chatbot.jsx` preloads `/notify.mp3`, silently plays/pauses/resets on the first user interaction (`{ once: true }`), and tracks unlock state so the notification chime works cleanly later.
4. **Decoupled Sibling Coordination (`aboutClosed` CustomEvent):**
   - `Hero.jsx` and `Chatbot.jsx` communicate via a standard DOM `Event` on `window` rather than lifting modal state into `Homepage.jsx`, keeping both components self-contained.
5. **Lazy AI Greeting:**
   - The chatbot only calls `POST /chat` for a greeting the first time the user opens the chat drawer (`hasFetchedGreeting`), saving API/LLM costs for visitors who don't interact with the assistant.
6. **Serverless Lead Capture (`Enquiry.jsx`):**
   - Delegating contact submissions to Formspree eliminates backend email/SMTP dependencies while keeping form validation, loading state, and network error feedback directly in React.

---

## Getting Started & Scripts

Run all commands inside the `AerionF/` directory:

```bash
# 1. Install dependencies
npm install

# 2. Start local Vite dev server with HMR
npm run dev

# 3. Run ESLint across all JS/JSX files
npm run lint

# 4. Build optimized production bundle into dist/
npm run build

# 5. Preview the production build locally
npm run preview
```

---

## Environment Variables

Create a `.env` file inside `AerionF/` (excluded from Git by `.gitignore`) when connecting to the live chatbot backend:

```env
VITE_API_BASE_URL=https://your-backend-service.onrender.com
```

- If `VITE_API_BASE_URL` is omitted locally:
  - `App.jsx` safely skips the wake-up ping.
  - `Chatbot.jsx` gracefully displays fallback welcome/offline messages without firing broken requests.

---

## Key Bug Fixes & Quality Improvements

Recent hardening across the codebase resolved the following issues (verified with `npm run lint` — 0 warnings/errors — and `npm run build`):

- **Fixed missing contact icons (`Enquiry.jsx`):** Replaced unloaded FontAwesome `<i>` classes (`fas fa-envelope`, `fas fa-map-marker-alt`) with `FaEnvelope` and `FaMapMarkerAlt` from `react-icons/fa`.
- **Added form resilience (`Enquiry.jsx`):** Added `try / catch / finally` around Formspree `fetch` and a `submitting` state to prevent double submissions and surface network errors.
- **Resolved ESLint & hook bugs (`Chatbot.jsx`):** Wrapped `fetchGreeting` in `useCallback`, switched to functional `setMessages(prev => ...)` updates, guarded unset `VITE_API_BASE_URL`, disabled empty/concurrent sends, and changed the audio/listener `useEffect` dependency array from `[open]` to `[]` using `openRef` + `hasNotifiedRef` so listeners aren't re-attached on every chat toggle.
- **Fixed undefined wake-up fetch (`App.jsx`):** Prevented `fetch(undefined)` from hitting `/` and logging `index.html` when `VITE_API_BASE_URL` is absent.
- **Eliminated `<style jsx>` warning & CSS leaks (`Hero.jsx`, `Footer.jsx`, `index.css`):** Moved Next.js-only `<style jsx>` keyframes and global `div::-webkit-scrollbar` rules into `src/index.css` with a scoped `.custom-scrollbar` class.
- **Accessibility & HTML semantics (`index.html`, `Navbar.jsx`, `Hero.jsx`, `About.jsx`, `Services.jsx`, `Faq.jsx`, `Footer.jsx`):** Removed duplicate `<title>` tag, eliminated nested `<nav>` inside `<nav>`, enforced proper `<h1>` → `<h2>` heading hierarchy, converted clickable `<div>`/`<span>` elements to `<button type="button">` with `aria-expanded` / `aria-label`, added `Escape` + backdrop modal dismissal, and added `scroll-mt-20` to remaining anchor targets.

---

## Future Optimization Opportunities

- **Image Optimization:** `src/assets/founder.jpg` (~628 KB) accounts for the largest share of the production payload; converting it to WebP and adding `loading="lazy"` would significantly improve LCP.
- **Asset & Template Cleanup:** Remove unused template files (`public/vite.svg`, `src/assets/react.svg`, empty `src/App.css`) and add a `.env.example` file.
- **Component Naming Alignment:** Optionally rename `Services.jsx` / `#OurServices` to `Founder.jsx` / `#founder` and update `Navbar.jsx` accordingly.

---

## Interview & Resume Quick-Prep Guide

### 30-Second Project Pitch
> "During my internship, I built and deployed the production frontend for **Aerion Medtech**, a healthcare device procurement company, using **React 19, Vite 7, and Tailwind CSS v4**. Beyond crafting a responsive, accessible single-page experience with an `IntersectionObserver` scroll-spy navbar and interactive modals, I integrated a Formspree lead-generation workflow and an AI-powered floating chatbot—solving real-world edge cases like cloud backend cold starts with a startup warm-up ping, browser audio autoplay restrictions for chat notifications, and graceful offline fallbacks."

### High-Value Talking Points & Expected Questions

1. **Why Vite + React 19 + Tailwind CSS v4 without Redux or React Router?**
   - It's a focused single-page corporate & lead-capture site. Avoiding a client router and global state library kept the JS bundle lean (`~71.5 kB` gzipped), while local React hooks and a single custom DOM event (`aboutClosed`) handled all state cleanly.
2. **How did you handle fixed-navbar overlap and active section highlighting?**
   - Used `IntersectionObserver` with `rootMargin: "-100px 0px -100px 0px"` to track visible sections without scroll-event jank, paired with dynamic `nav.offsetHeight` calculation on click and `scroll-mt-20` on anchor sections.
3. **Why ping `VITE_API_BASE_URL` on app load in `App.jsx`?**
   - To proactively wake up the hosted chat backend from idle sleep before the visitor opens the chat widget, minimizing perceived latency.
4. **How did you solve browser autoplay blocking for the chatbot chime?**
   - Preloaded `/notify.mp3` and unlocked audio playback on the user's first page interaction via `{ once: true }` event listeners, silently playing and resetting `currentTime = 0` so the delayed notification sound works reliably.
5. **Why use Formspree for enquiries instead of the same backend as the chatbot?**
   - Decoupling business-critical lead capture from the AI chat server guarantees hospital/partner enquiries still succeed even if the AI backend is scaling, sleeping, or restarting.
