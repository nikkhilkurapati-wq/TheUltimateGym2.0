# The Ultimate Gym 2.0 — Website

A dark, cinematic single-page site for The Ultimate Gym 2.0 (Hyderabad), built with React + Vite
and GSAP/ScrollTrigger. Uses the supplied logo, founder photo, gym photography, and the hammer
scroll image as the centerpiece scroll-driven animation.

## Run it

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

Build for production:

```bash
npm run build
npm run preview
```

## Google Maps setup

The Location section embeds an interactive Google Map. It reads the key from an environment
variable — never hardcode a key in source.

1. Create a project at [Google Cloud Console](https://console.cloud.google.com/).
2. Enable **Maps Embed API** (used here) — or **Maps JavaScript API** if you swap in a custom
   JS-rendered map later.
3. Create an API key under **APIs & Services → Credentials**.
4. Restrict the key: set an **HTTP referrer** restriction to your domain(s), and limit the API
   restriction to the Maps Embed API.
5. Copy `.env.example` to `.env` and paste the key:

   ```
   VITE_GOOGLE_MAPS_API_KEY=your_key_here
   ```

6. Restart `npm run dev`.

If no key is set, the Location section shows a styled fallback card with the address and a
link to open the gym directly in Google Maps — the site never breaks or shows a blank box.

## Project structure

```
src/
  components/       one component + one CSS file per section
  assets/images/    the supplied brand + gym photography
  gsapSetup.js       registers GSAP's ScrollTrigger once
  App.jsx            assembles the page
  index.css          design tokens (color/type) + global resets
```

## Asset mapping

| File in `src/assets/images/` | Used for |
|---|---|
| `logo.jpeg` | Navbar brand mark + footer |
| `intropic.jpeg` | Founders section (Charan & Gautam) |
| `scroll-hero.png` | Centerpiece pinned scroll animation (base image) |
| `scroll-ref.jpeg` | Scroll animation color reveal + gallery |
| `athlete-flex-red.jpeg` | Hero background + Gym Experience "Discipline" + Community poster |
| `athlete-portrait.jpeg` | Gym Experience "Strength" + Instagram CTA background + Community poster |
| `gymrats-group.jpeg` | Gym Experience "Community" + Community poster + final CTA background |
| `gymrats-mirror.jpeg` | About section + Gym Experience "Results" + Community poster |

## Notes

- Only the business facts supplied were used (address, phone, rating/review count, Instagram
  handle, founder names). Nothing about pricing, hours, trainers, or certifications was invented.
- The Instagram section links out to the real profile rather than faking a feed.
- Reduced motion (`prefers-reduced-motion`) disables the custom cursor and shortens transitions
  sitewide.
- The custom cursor is automatically disabled on touch devices.
