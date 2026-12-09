# Iconic Cleaning Services LTD

Official website for **Iconic Cleaning Services LTD** — a residential and commercial cleaning, property maintenance, and sustainable landscaping company serving Ndola and Lusaka, Zambia since 2020.

**Live Site:** [iconic-cleaners.vercel.app](https://iconic-cleaners.vercel.app)

## Features

- **Responsive Multi-Page Design:** Clean, modern UI built with semantic HTML5, custom CSS3 design tokens, and vanilla JavaScript.
- **Service Showcase:** Dedicated pages for Furniture Cleaning, Property Maintenance, Landscaping, and House Cleaning.
- **Interactive Gallery:** Category filtering (`All`, `Cleaning`, `Maintenance`, `Landscaping`) and a full-screen lightbox modal.
- **Quote Request & Contact:** Service-specific contact form, business hours, and direct WhatsApp integration.
- **Scroll & Navigation UX:** Sticky glassmorphic navbar, mobile drawer menu, and intersection-observer scroll-reveal animations.

## Project Structure

```text
Iconic Cleaners/
├── index.html          # Home page (hero, services preview, testimonials, CTA)
├── about.html          # Company story, values, and expert team
├── services.html       # Detailed service breakdowns and feature checklists
├── gallery.html        # Filterable project gallery with lightbox
├── contact.html        # Contact details and quote request form
├── css/
│   └── styles.css      # Design system, layout grids, and responsive styles
├── js/
│   └── script.js       # Navigation, scroll reveal, gallery filters, lightbox, validation
└── img/                # Project and team photography
```

## Local Development

Since this is a static site, you can open `index.html` directly in a browser or serve it locally with any static server:

```bash
npx serve .
```

## Deployment

The site is deployed on **Vercel** (`https://iconic-cleaners.vercel.app`). To deploy updates via the Vercel CLI:

```bash
vercel --prod --yes
```

## Contact

- **Location:** Ndola, Zambia
- **Phone:** +260 97 123 4567
- **Email:** info@iconiccleaning.com
