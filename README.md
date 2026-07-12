A Next.js 14 marketing website for Dr. Ceyhun Aydogan's bariatric surgery practice, targeting international patients in English and German. Built with React 18, Framer Motion, Swiper, and PWA support for lead generation and patient engagement.

## Project Schematic

```
ceyhun-aydogan-v2/
├── src/
│   ├── app/                          # Next.js App Router (server-rendered pages)
│   │   ├── layout.js                 # Root layout (Poppins font, PWA, analytics)
│   │   ├── globals.css               # Global styles
│   │   ├── (index)/page.js           # Homepage (English)
│   │   └── (inside)/
│   │       ├── (english)/            # English surgery pages
│   │       └── (german)/             # German surgery page
│   ├── ClientProvider/
│   │   └── HomeClientv1.jsx          # Client-side page orchestrator
│   ├── components/                   # 18 section components
│   │   ├── HeroSection/              # Landing hero with CTA
│   │   ├── AboutSection/             # Doctor bio & credentials
│   │   ├── TestimonialsSection/      # Patient reviews
│   │   ├── PricingSection/           # Surgery packages
│   │   ├── FAQSection/               # Common questions
│   │   ├── FormSection/              # Contact/lead form
│   │   └── ...                       # +11 more sections
│   ├── data/                         # JSON content (EN/DE, leads, phone)
│   ├── hooks/                        # Custom React hooks
│   ├── multistep-form/               # Multi-step intake form
│   └── ReusableComponents/           # Shared UI (links, forms)
├── public/
│   ├── images/                       # Static images
│   ├── videos/                       # Video assets
│   ├── js/                           # Client-side scripts
│   ├── manifest.json                 # PWA manifest
│   └── sw.js                         # Service worker
├── package.json
├── next.config.js
└── jsconfig.json
```

## Tech Stack

| Layer            | Technology                          |
| ---------------- | ----------------------------------- |
| Framework        | Next.js 14 (App Router)             |
| UI               | React 18, Framer Motion, Swiper     |
| Styling          | Plain CSS (per-component)           |
| Forms            | Custom multistep, reCAPTCHA, intl-tel-input |
| PWA              | Service Worker, manifest.json       |
| Analytics        | Hotjar, GTM, Zoho CRM               |
| Image Processing | Sharp                               |

## Getting Started

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.
