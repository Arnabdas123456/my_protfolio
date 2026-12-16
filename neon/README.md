# Matrix Profile — Developer Portfolio

A dark, hacker/Matrix-themed personal portfolio website for **Arnab Das** (Full-Stack Developer, AI/ML Enthusiast, and Bug Bounty Hunter), built with React, TypeScript, Vite, Tailwind CSS, and shadcn/ui.

- **Repository**: https://github.com/Arnabdas123456/neon-coder-lair
- **Original Scaffold**: Lovable (`lovable-tagger` enabled in development mode)

---

## Tech Stack

| Category | Technologies |
| :--- | :--- |
| **Framework & Build** | React 18.3, TypeScript 5.8, Vite 5.4 (`@vitejs/plugin-react-swc`) |
| **Styling & Design** | Tailwind CSS 3.4, `tailwindcss-animate`, `@tailwindcss/typography`, custom CSS variables & animations |
| **UI Components** | shadcn/ui (`@radix-ui/*` primitives, `class-variance-authority`, `clsx`, `tailwind-merge`) |
| **Icons & Fonts** | `lucide-react`, Google Fonts (`JetBrains Mono`, `Orbitron`) |
| **Routing & State** | `react-router-dom` v6, `@tanstack/react-query` v5 |
| **Forms & Validation** | `react-hook-form`, `@hookform/resolvers`, `zod` |
| **Notifications** | Custom `useToast` hook (`Toaster`) and `sonner` |

---

## Project Structure

```text
neon/
├── public/
│   ├── Arnab Das_CSE_2027.pdf                    # Downloadable resume/CV
│   ├── hacker.svg                                # Site favicon
│   └── mp3/
│       └── Suzume no TojimariSuzumeTheme Song.mp3 # Background music track
├── src/
│   ├── assets/
│   │   └── Me.jpg                                # Profile image used in About section
│   ├── components/
│   │   ├── ui/                                   # shadcn/ui primitives (Button, Toast, Dialog, etc.)
│   │   ├── About.tsx                             # Animated code-style bio & profile section
│   │   ├── Contact.tsx                           # Contact details, social links & FormSubmit form
│   │   ├── Footer.tsx                            # Terminal prompt & copyright footer
│   │   ├── Hero.tsx                              # Matrix rain, typing terminal & CV download
│   │   ├── Navbar.tsx                            # Fixed navigation bar & audio player
│   │   ├── Projects.tsx                          # Project grid & interactive detail modal
│   │   └── Services.tsx                          # Service cards & technologies overview
│   ├── hooks/
│   │   ├── use-mobile.tsx                        # Responsive viewport hook
│   │   └── use-toast.ts                          # Toast state management
│   ├── lib/
│   │   └── utils.ts                              # `cn()` class-merging utility
│   ├── pages/
│   │   ├── Index.tsx                             # Main single-page portfolio layout
│   │   └── NotFound.tsx                          # 404 fallback page
│   ├── App.tsx                                   # Providers & router configuration
│   ├── index.css                                 # Theme CSS variables, base styles & utilities
│   └── main.tsx                                  # React root mount
├── components.json                               # shadcn/ui configuration (`@/*` aliases)
├── eslint.config.js                              # ESLint 9 flat config
├── index.html                                    # HTML entry point & OpenGraph metadata
├── package.json                                  # Dependencies & npm scripts
├── tailwind.config.ts                            # Custom theme colors, fonts & keyframes
├── tsconfig.json / tsconfig.app.json             # TypeScript configuration
└── vite.config.ts                                # Vite config (port 8080, `@` alias)
```

---

## Application Architecture & Sections

### Routing & Providers (`src/App.tsx`)
Wraps the application in `QueryClientProvider`, `TooltipProvider`, `Toaster`, `Sonner`, and `BrowserRouter`:
- `/` renders `Index` (`src/pages/Index.tsx`), which composes `Navbar`, `Hero`, `About`, `Services`, `Projects`, `Contact`, and `Footer`.
- `*` renders `NotFound` (`src/pages/NotFound.tsx`), logging the invalid route to the console and linking back to `/`.

### Section Breakdown

1. **`Navbar.tsx` (`#home` – `#contact`)**
   - Fixed glassmorphic top bar with `<Matrix/>` branding and smooth-scrolling section links (`Home`, `About`, `Services`, `Projects`, `Contact`).
   - Responsive mobile drawer toggle.
   - Built-in looping audio player (`HTMLAudioElement`) playing `/mp3/Suzume no TojimariSuzumeTheme Song.mp3` at `0.5` volume.

2. **`Hero.tsx` (`#home`)**
   - Renders 50 randomized `animate-matrix-rain` text columns in the background.
   - Terminal card (`terminal@matrix:~$`) with a typing animation cycling through 4 taglines.
   - **Explore My Work** button (smooth-scrolls to `#about`) and **Download Resume** button (triggers download of `/Arnab%20Das_CSE_2027.pdf`).

3. **`About.tsx` (`#about`)**
   - Uses `IntersectionObserver` (`threshold: 0.3`) to reveal a JavaScript-style `Developer` class block (`about.js`) line-by-line, listing name, roles, languages, libraries, frameworks, and databases.
   - Displays `src/assets/Me.jpg` with floating animated accents, plus **Current Mission** and **Active Status** cards.

4. **`Services.tsx` (`#services`)**
   - Displays 5 service cards with Lucide icons and technology badges:
     - **Frontend Development** (React, TypeScript, Tailwind CSS, Next.js)
     - **Backend Development** (Node.js, Express, MongoDB, PostgreSQL)
     - **Data Analysis** (Python, Pandas, NumPy, Matplotlib, Excel, SQL)
     - **Full-Stack Solutions** (MERN, REST APIs)
     - **Bug Bounty Hunting** (Web Security, Penetration Testing, OWASP, Burp Suite, Reconnaissance)
   - Includes a CTA button scrolling to `#contact`.

5. **`Projects.tsx` (`#projects`)**
   - Showcases 5 projects with status badges (`Production`, `Beta`), technology tags, GitHub links, and optional live demo links:
     1. *Seamless Legal Support for India Powered by AI* (`Production`)
     2. *WorkIvo Job Portal Website* (`Beta`)
     3. *Journey Cusine* (`Production`)
     4. *Stock Market Price Analysis* (`Beta`)
     5. *Last of Us UI* (`Production`)
   - Clicking any card opens a modal with the full description, complete tech stack, and action buttons.

6. **`Contact.tsx` (`#contact`)**
   - Displays contact details (Email, Phone, Location: Kolkata, India) and social links (GitHub, LinkedIn, Instagram).
   - Contact form submits JSON payloads (`name`, `email`, `message`, `_captcha: "false"`, `_template: "box"`) to `https://formsubmit.co/ajax/arnabdas9575@gmail.com` and surfaces feedback via `useToast`.

7. **`Footer.tsx`**
   - Renders a blinking terminal prompt and dynamic copyright year.

---

## Design System & Theming

- **Color Palette (`src/index.css` & `tailwind.config.ts`)**:
  - Dark backgrounds: `--dark-bg` (`0 0% 4%`), `--darker-bg` (`0 0% 2%`), `--console-bg` (`0 0% 6%`).
  - Accents: `--neon-green` (`120 100% 50%`), `--electric-blue` (`195 100% 50%`), `--terminal-green` (`120 100% 25%`).
- **Custom Utility Classes (`src/index.css`)**: `.text-neon`, `.text-electric`, `.glow-effect`, `.terminal-border`, `.console-text`, `.bg-gradient-animated`.
- **Custom Button Variants (`src/components/ui/button.tsx`)**: `neon`, `electric`, `terminal`, and `glow` alongside standard shadcn/ui variants.
- **Custom Animations (`tailwind.config.ts`)**: `typing`, `blink`, `glow-pulse`, `float`, `matrix-rain`, `slide-in-left`, `slide-in-right`, `fade-in-up`.

---

## Getting Started

### Prerequisites
- Node.js & npm (or Bun, as `bun.lockb` is also present).

### Installation & Commands

Run commands from inside the `neon/` directory:

```bash
cd neon
npm install
```

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts Vite dev server on port `8080` (`host: "::"`). |
| `npm run build` | Builds the production bundle into `dist/`. |
| `npm run build:dev` | Builds using Vite development mode. |
| `npm run preview` | Previews the production build locally. |
| `npm run lint` | Runs ESLint across all `.ts` / `.tsx` files. |

---

## Configuration Notes

- **Path Aliases**: `@/*` resolves to `./src/*` in `vite.config.ts`, `tsconfig.json`, `tsconfig.app.json`, and `components.json`.
- **TypeScript**: `tsconfig.app.json` has `strict: false`, `noImplicitAny: false`, `noUnusedLocals: false`, and `noUnusedParameters: false`.
- **External Services**: The contact form relies on `formsubmit.co` and requires network access to deliver submissions.
