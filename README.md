# Helpie Landing Page

A modern, responsive landing page for Helpie - a community-driven platform connecting elderly neighbors with student helpers.

## Features

- 🎨 Modern, clean design inspired by best-in-class landing pages
- 📱 Fully responsive for all devices
- ⚡ Built with Next.js 14 for optimal performance
- 🎭 Smooth animations with Framer Motion
- 🎯 SEO optimized
- 📧 Email capture for early access waitlist
- 🚀 Ready for Vercel deployment

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Deployment**: Vercel
- **Language**: TypeScript

## Design Highlights

- Gradient-based color scheme with teal and peach accents
- Smooth scroll animations
- Glass morphism effects
- Interactive hover states
- Mobile-first responsive design
- Accessibility-focused UI

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
npm start
```

## Deployment

### Deploy to Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Deploy with zero configuration

Or use Vercel CLI:

```bash
npm i -g vercel
vercel
```

### Manual Deployment

1. Build the project:
```bash
npm run build
```

2. The output will be in `.next` folder
3. Deploy to any Node.js hosting platform

## Project Structure

```
helpie-landing/
├── app/
│   ├── globals.css      # Global styles and Tailwind
│   ├── layout.tsx       # Root layout with metadata
│   └── page.tsx         # Main landing page
├── public/              # Static assets
├── tailwind.config.js   # Tailwind configuration
├── next.config.js       # Next.js configuration
└── package.json         # Dependencies
```

## Key Sections

1. **Hero Section**: Eye-catching intro with value proposition
2. **Problem & Solution**: Clear explanation of what Helpie solves
3. **How It Works**: Step-by-step guide for both user types
4. **Features Grid**: Key platform features
5. **Use Cases**: Common help scenarios
6. **Trust & Safety**: Security and verification details
7. **Launching Soon CTA**: Email capture for waitlist

## Customization

### Colors

Edit `tailwind.config.js` to change the color scheme:
- Primary: Teal (#00BCD4)
- Secondary: Orange (#FF9800)
- Accent: Purple (#9C27B0) and Pink (#E91E63)

### Content

All text content is in `app/page.tsx`. Update the sections as needed.

### Animations

Framer Motion animations can be customized in the component props.

## Performance

- Lighthouse Score: 95+
- First Contentful Paint: < 1s
- Time to Interactive: < 2s
- SEO Score: 100

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## License

Private - Helpie © 2025

## Contact

For questions or support, contact the Helpie team.