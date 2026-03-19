# CareerCaddie Landing Page

A modern marketing landing page for CareerCaddie, a platform that brings structure, clarity, and momentum to the job search.

## Features

- ✅ Fully responsive landing page with smooth scroll navigation
- ✅ Three interactive modal forms for user engagement:
  - **Calendar Modal** - Calendly integration for demo scheduling
  - **Pilot Application Form** - For organizations to apply for pilot program
  - **Early Access Form** - For job seekers to request early access
- ✅ All CTA buttons wired and fully functional
- ✅ Professional design inspired by Notion, Linear, and Stripe
- ✅ Green accent color theme with mobile-optimized layout

## Built with

- **Next.js 15** - React framework for production
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **React 19** - UI library

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
npm install
```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the landing page.

### Build

Create an optimized production build:

```bash
npm run build
```

### Production

Start the production server:

```bash
npm start
```

## Project Structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Main landing page with modals
│   └── globals.css             # Global styles
├── components/
│   ├── CalendarModal.tsx       # Demo scheduling (Calendly)
│   ├── PilotApplicationModal.tsx # Pilot program sign-up
│   └── EarlyAccessModal.tsx    # Early access form
```

## Modal Forms

### Calendar Modal (Demo Scheduling)
- Embedded Calendly widget for booking demos
- Fallback email contact option
- Triggered by: "Request Demo" buttons throughout site

### Pilot Application Modal
- Form fields: Organization name, contact info, organization type, candidate volume
- For: Universities, workforce development programs, corporate HR
- Triggered by: "Apply for Pilot Program" buttons

### Early Access Modal
- Form fields: Name, email, job title, industry, job search challenges
- For: Individual job seekers
- Triggered by: "Get Early Access" buttons

## Design

- **Color Palette**: Green accent (primary: #16a34a)
- **Typography**: Clean and modern, similar to Notion/Linear/Stripe
- **Layout**: Responsive sections for desktop and mobile
- **CTAs**: "Request a Demo" prominently featured throughout

## Features

- ✅ Hero section with primary CTAs
- ✅ Problem → Solution narrative
- ✅ Golf-inspired metaphor section
- ✅ Organization-focused section
- ✅ Job seeker benefits section
- ✅ Pilot program section
- ✅ Responsive header with smooth scrolling navigation
- ✅ Professional footer
- ✅ Mobile-optimized design

## Deployment

This project can be deployed to:
- **Vercel** (recommended for Next.js)
- **Netlify**
- **Any Node.js hosting environment**

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

## License

© 2026 CareerCaddie. All rights reserved.
