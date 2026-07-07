# Gramora — Marketing Site (React)

An informational site for Gramora — no cart, no checkout, just Home / About / Categories / Contact.
Built with React + Vite + React Router.

## Run it locally

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

## Build for production

```bash
npm run build
```

Output goes to `dist/` — drop that folder on Netlify, Vercel, GitHub Pages, or any static host.

## Structure

```
src/
  components/
    Header.jsx       nav bar with mobile menu
    Footer.jsx        site footer
    Layout.jsx         wraps every page in Header + Footer
    Icons.jsx           brand mark + all small SVG icons
    Stamp.jsx           the recurring ink-stamp seal (signature design element)
    TornDivider.jsx    the torn-paper section divider
  pages/
    Home.jsx
    About.jsx
    Categories.jsx
    Contact.jsx           has the mailto-based contact form
  hooks/
    useReveal.js         scroll-reveal animation hook, respects prefers-reduced-motion
  index.css                   all design tokens + styles (forest green / saffron gold theme)
```

## Notes

- The contact form doesn't have a backend — submitting it opens the visitor's email client with the
  message pre-filled (`mailto:`). Swap in a real form handler (Formspree, a serverless function, etc.)
  when you're ready to collect messages properly.
- Placeholder contact details (email, phone, "Notify me" links) — replace with the real ones.
- Colors and fonts live as CSS custom properties at the top of `src/index.css` if you want to adjust
  the theme later.
