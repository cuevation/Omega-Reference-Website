# Omega Hardwood Flooring LLC Website

This project is a clean, modern marketing website for Omega Hardwood Flooring LLC. It presents the company brand, services, portfolio, estimate intake, company background, and contact details in a professional multi-page experience designed for trust and conversion.

## Key Technologies

- TanStack Start (file-based routing)
- React 19 + TypeScript
- Tailwind CSS 4 for layout and styling
- Vanilla JavaScript for mobile navigation and Formspree form behavior
- Formspree for estimate and contact form submissions

## Pages Included

- Home (`/`)
- Services (`/services`)
- Portfolio (`/portfolio`)
- Estimate Request (`/estimate`)
- About (`/about`)
- Contact (`/contact`)

## Run Locally

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open `http://localhost:3000`.

## Formspree Setup

Both forms currently use a placeholder Formspree endpoint:

- `https://formspree.io/f/your-form-id`

Replace it with a real Formspree form ID in:

- `src/routes/estimate.tsx`
- `src/routes/contact.tsx`
