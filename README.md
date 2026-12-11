# Tyo Sadira Zahir | Personal Digital CV

Interactive digital CV and portfolio for Tyo Sadira Zahir, a Telecommunications Engineering student at Politeknik Negeri Semarang. Built to present networking labs, IoT monitoring systems, bare-metal home server setups, and automation work in a format recruiters and engineers can scan quickly.

Live site: [tyosadira.vercel.app](https://tyosadira.vercel.app)

## Preview

![Portfolio Preview](public/images/index.png)

## Sections & Features

The site is organized into eight sections on a single scrollable page:

- **Profile (`#profile`):** Portrait frame with interactive fanned project cards, short bio, print-to-PDF button, and quick links.
- **About (`#about`):** Engineering focus tiles covering networking, IoT telemetry, and edge deployment, paired with background and career direction.
- **Education (`#education`):** Scroll-traced vertical timeline with academic history and relevant coursework.
- **Skills (`#skills`):** Tabbed filter across Networking & Telecom, Software & Tools, and Non-Technical skills with practical context.
- **Experience (`#experience`):** Expandable accordion for lab work, campus organizations, and committee roles.
- **Projects (`#projects`):** Searchable and filterable project catalog with an architecture detail modal for problem statements, topology notes, and outcomes.
- **Certificates (`#certificates`):** Verified credentials from Cisco Networking Academy and related programs.
- **Contact (`#contact`):** Public-safe contact channels, one-click email copy, and a `mailto:` contact form.

Additional site-wide behavior includes a calibrated light and dark theme toggle with local storage persistence, keyboard-accessible navigation and modals, reduced-motion support, and print-ready CSS for exporting to PDF.

## Tech Stack

- **Framework:** Next.js 16 (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS v4 with custom light and dark theme tokens
- **Animation:** Framer Motion (`MotionConfig reducedMotion="user"`)
- **Typography:** Instrument Serif, Hanken Grotesk, and Red Hat Mono via `next/font/google`
- **Icons:** Lucide React and custom SVG brand/topology diagrams
- **Hosting:** Vercel

## Project Structure

```text
src/
├── app/
│   ├── globals.css          # Theme tokens, typography, and print styles
│   ├── layout.tsx           # Root layout, Google fonts, and metadata
│   └── page.tsx             # Main page assembling all eight sections
├── components/              # Section components, modal, theme provider, and SVG diagrams
└── data/
    └── cv.ts                # Centralized CV data, projects, skills, and contact details
```

## Running Locally

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

To run lint and production build checks:

```bash
npm run lint
npm run build
```

## Contact

- Email: [tyo.sadira78@gmail.com](mailto:tyo.sadira78@gmail.com)
- LinkedIn: [linkedin.com/in/tyo-sadira-zahir](https://www.linkedin.com/in/tyo-sadira-zahir/)
- GitHub: [github.com/zennn-fkit](https://github.com/zennn-fkit)
- Instagram: [instagram.com/tyo_sadira_zahir_](https://www.instagram.com/tyo_sadira_zahir_/)
- Live Portfolio: [tyosadira.vercel.app](https://tyosadira.vercel.app)
