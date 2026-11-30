# RRAP Portfolio

A personal portfolio and creative showcase for **Rizky Ryu Aditya Putra (RRAP)**,
built with Next.js and TypeScript.

## Highlights

- Responsive portfolio, experience, and skill sections
- Light and dark theme with saved preferences
- Projects and certification collections
- Drawing, design, and video-editing portfolio pages
- Static-export support for simple hosting
- Accessible navigation and reduced-motion support

## Technology Stack

- Next.js 15
- React 19
- TypeScript 5
- Tailwind CSS 4
- Three.js

## Getting Started

### Prerequisites

- Node.js 20 or newer
- npm 10 or newer

### Installation

```bash
npm install
```

### Local Development

```bash
npm run dev
```

Open `http://localhost:3000`.

### Quality and Production

```bash
npm run typecheck
npm run build
```

The production build is exported as static files in `out/`.

## Project Structure

```text
src/
├── app/                    # App Router pages and global styles
├── components/             # Shared UI and page sections
├── data/                   # Structured portfolio content
└── global.d.ts
public/
├── fonts/                  # Local font assets
└── images/                 # Photos, certificates, and portfolio media
```

## Deployment

This project uses `output: "export"` in `next.config.ts`. Deploy the contents of
the generated `out/` directory to any static web host.

## Author

**Rizky Ryu Aditya Putra**

- GitHub: [honestklee](https://github.com/honestklee)
- Instagram: [@ryuuadtya](https://www.instagram.com/ryuuadtya/)
- LinkedIn: [Rizky Ryu Aditya Putra](https://www.linkedin.com/in/rizky-ryu-245869271/)
