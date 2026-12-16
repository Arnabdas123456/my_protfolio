# NEON COAST — Developer Portfolio

> **CODE YOUR OWN WORLD.**

Personal developer portfolio for **Arnab Das** (`Full-Stack Developer | AI/ML Enthusiast`), styled with an original **GTA VI / Vice City-inspired** cinematic Miami aesthetic and built with React, TypeScript, Vite, Tailwind CSS, and shadcn/ui.

- **Repository**: https://github.com/Arnabdas123456/my_protfolio

---

## Tech Stack

| Category | Technologies |
| :--- | :--- |
| **Framework & Build** | React 18.3, TypeScript 5.8, Vite 5.4 (`@vitejs/plugin-react-swc`) |
| **Styling & Design** | Tailwind CSS 3.4, `tailwindcss-animate`, `@tailwindcss/typography`, custom CSS variables & animations |
| **UI Components** | shadcn/ui (`@radix-ui/*` primitives, `class-variance-authority`, `clsx`, `tailwind-merge`) |
| **Icons & Fonts** | `lucide-react`, Google Fonts (`Bebas Neue`, `Plus Jakarta Sans`, `JetBrains Mono`) |
| **Routing & State** | `react-router-dom` v6, `@tanstack/react-query` v5 |
| **Forms & Notifications** | `formsubmit.co` AJAX integration, `useToast` (`Toaster`), `sonner` |

---

## Project Structure

```text
my protfolio/
├── matrix.pdf                                    # Generated project documentation PDF
├── README.md                                     # Root repository documentation
└── neon/
    ├── public/
    │   ├── Arnab Das_CSE_2027.pdf                # Downloadable resume/CV
    │   ├── apple-touch-icon.png                  # Mobile touch icon (180x180)
    │   ├── favicon-16x16.png                     # Favicon PNG (16x16)
    │   ├── favicon-32x32.png                     # Favicon PNG (32x32)
    │   ├── favicon.svg                           # Vice City VI-inspired SVG favicon
    │   └── mp3/                                  # Background music track
    ├── src/
    │   ├── assets/                               # Profile photo (Me.png) & Vice City backdrops
    │   ├── components/
    │   │   ├── ui/                               # shadcn/ui primitives
    │   │   ├── About.tsx                         # Split-screen bio, skills, mission & status
    │   │   ├── Contact.tsx                       # Contact info, social links & FormSubmit form
    │   │   ├── Footer.tsx                        # Minimal Vice City footer
    │   │   ├── Hero.tsx                          # Full-screen Vice City skyline, CTA & CV download
    │   │   ├── Navbar.tsx                        # Fixed glassmorphic navbar & music player
    │   │   ├── Projects.tsx                      # Cinematic gallery (6 projects) & detail modal
    │   │   └── Services.tsx                      # Editorial service cards
    │   ├── hooks/                                # use-mobile, use-toast
    │   ├── lib/                                  # cn() utility
    │   ├── pages/                                # Index.tsx, NotFound.tsx
    │   ├── App.tsx                               # Providers & router
    │   ├── index.css                             # Vice City theme tokens & utilities
    │   └── main.tsx                              # React root mount
    ├── index.html                                # Page metadata & favicons
    ├── package.json                              # Dependencies & scripts
    ├── tailwind.config.ts                        # Custom colors, fonts & animations
    └── vite.config.ts                            # Vite configuration (port 8080, @ alias)
```

---

## Portfolio Sections

1. **Hero (`#home`)**: Full-screen Miami/Vice City twilight skyline, animated tagline (`CODE YOUR OWN WORLD.`), **Explore My Work** smooth scroll, and **Download Resume** (`/Arnab%20Das_CSE_2027.pdf`).
2. **About (`#about`)**: Editorial split-screen featuring roles (`Full-Stack Developer`, `AI/ML Enthusiast`), skills (**Languages**, **Libraries**, **Frameworks**, **Databases**, **AI & Generative AI**: `Prompt Engineering`, `MCP`, `LLM Fundamentals`), **Current Mission**, **Active Status**, and profile portrait.
3. **Services (`#services`)**: **Frontend Development**, **Backend Development**, **Data Analysis**, and **Full-Stack Solutions**.
4. **Projects (`#projects`)**: Asymmetric cinematic gallery with detail modals:
   - **Seamless Legal Support for India Powered by AI** (`Production`) — [GitHub](https://github.com/Arnabdas123456/HexaLaw.git) | [Demo](https://justiceia-ai.netlify.app/)
   - **WorkIvo Job Portal Website** (`Beta`) — [GitHub](https://github.com/Arnabdas123456/Job-Portal-Website)
   - **Journey Cusine** (`Production`) — [GitHub](https://github.com/Arnabdas123456/JourneyCusine) | [Demo](https://journey-cusine.vercel.app/)
   - **Stock Market Price Analysis** (`Beta`) — [GitHub](https://github.com/Arnabdas123456/Stock-Market-Price-Analysis-)
   - **Last of Us UI** (`Production`) — [GitHub](https://github.com/Arnabdas123456/Last-Of-Us-UI) | [Demo](https://last-of-us-nine.vercel.app/)
   - **NORDLYS** (`Production`) — [GitHub](https://github.com/Arnabdas123456/nordlys-winter) | [Demo](https://nordlys-winter.netlify.app/) | [NPM](https://www.npmjs.com/package/nordlys-winter?activeTab=readme)
5. **Contact (`#contact`)**: Direct contact info, social links (GitHub, LinkedIn, Instagram), and FormSubmit-powered contact form.

---

## Getting Started

```bash
cd neon
npm install
npm run dev
```

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts Vite dev server on port `8080`. |
| `npm run build` | Builds the production bundle into `neon/dist/`. |
| `npm run preview` | Previews the production build locally. |
| `npm run lint` | Runs ESLint across `.ts` / `.tsx` files. |
