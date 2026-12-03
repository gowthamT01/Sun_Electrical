# SUN Electrical — Mysore

Professional electrical, home appliance repair, and motor servicing website for **SUN Electrical** (Mysore, Karnataka, India).

## Tech Stack
- **Framework**: Next.js 16 (App Router) + React + TypeScript
- **Styling**: Tailwind CSS with centralized color tokens (`src/config/colors.ts` + `src/app/globals.css`)
- **UI & Motion**: Lucide React + Framer Motion

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

## Project Structure (Step 1 Base)
- `src/config/colors.ts` — Centralized theme palette
- `src/config/site.ts` — Company details, Mysore location, navigation, and WhatsApp/phone configuration
- `src/data/services.ts` — Structured service catalog with `₹` starting rates
- `src/components/layout/` — `Navbar` and `Footer`
- `src/components/home/` — `HomeClient` and `ServiceCard`
- `src/app/` — App Router layout, global styles, and Home page
