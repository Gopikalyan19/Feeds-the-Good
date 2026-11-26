# Feeds the Good 🐾

A playful, fully interactive dog-food website and shop. It's built with plain **HTML**, **Tailwind CSS** and **vanilla JavaScript**: no frameworks, no backend and no internet connection needed.

---

## Quick start

| What you want | What to do |
|---|---|
| **Just look at it** | Double-click `index.html`, or `standalone/feeds-the-good.html`. Either opens in any modern browser. |
| **Send it to someone** | Send `standalone/feeds-the-good.html`. It's a single file with everything inside it. |
| **Edit the code** | Edit `index.html`, `js/app.js` and `src/input.css`, then rebuild the CSS (see below). |
| **Put it online** | Drag this folder onto [Netlify Drop](https://app.netlify.com/drop), or push it to GitHub Pages or Vercel. No build step is needed. |

To serve it locally:

```bash
npx serve .          # or: python3 -m http.server 8080
```

---

## Pages and routes

The site is a single-page app. Each "page" is a view with its own address, so the browser's Back button and deep links work.

| Page | How to reach it | Address |
|---|---|---|
| **Home / hero** | Opens by default | `index.html` |
| **Pets** (Dogs / Cats / Other pets / Clinics tabs) | Scroll, or the floating menu → Pets | `#pets` |
| **Food range** (filters, sizes, add to bowl) | Floating menu → Food | `#range` |
| **How it works** (pinned scroll story) | Hero → Services, or the menu | `#how` |
| **Portion calculator** | Menu → Portions | `#calculator` |
| **Ingredients** ("What's in the bowl") | Menu → Ingredients, or hero → Natural ↗ | `#bowl` |
| **FAQ** | Menu → FAQ | `#faq` |
| **Newsletter** | Scroll | `#join` |
| **Product page – Mini Bites** | Click a food card, the Dog Foods menu, a headline word or a footer link | `#product/mini` |
| **Product page – Daily Bowl** | Same | `#product/daily` |
| **Product page – Special Care** | Same | `#product/special` |
| **Product page – Nature Raw** | Same | `#product/nature` |
| **Cart** ("Your bowl") | Cart button (floating menu, or the round button on phones) | panel |
| **Orders** (past receipts) | Cart → Orders tab | panel |
| **Checkout** (Details → Payment → Review) | Cart → Checkout, or Buy now | full-screen view |
| **Receipt** (printable slip) | After paying, or Orders → tap an order | full-screen view |
| **Plan picker** | Hero → Get Started | pop-up |

---

## Features

**Shop and orders**
- Product pages with pack sizes (1 kg / 3 kg, showing the saving), quantity, Add to bowl, Buy now, and tabs for Ingredients, Feeding guide and Nutrition. Phones get a sticky "Add to bowl" bar.
- Cart with a free-delivery progress bar (free over ₹999), size switching, quantity steppers, **Undo** on remove, a "Pairs well with" suggestion and promo codes (`WOOF15`, `PAWS10`).
- Three-step checkout with friendly validation, delivery day and time slots, and "Remember my details". Payment can be UPI, card (with a live card preview) or cash on delivery.
- A paper-slip receipt that "prints" out of a little printer, with a PAID / Pay on delivery stamp, barcode, delivery tracker, **Print / save as PDF** and copy order number.
- Cart, promo code, saved details and order history are kept in `localStorage`, so they survive a page refresh.

**Interactions (kept calm and minimal)**
- A quick, one-time hero entrance, then everything stays still unless you interact with it.
- A floating menu that highlights the section you're in, plus a thin scroll progress bar.
- A pinned "How it works" section: your scrolling plays out its three steps.
- Soft hover states, and content that fades gently into view as you scroll.
- Fully responsive from 320 px phones to wide screens, keyboard accessible, and respects the "reduce motion" setting.

> ⚠️ **The payment is a demo.** No real payment is taken. Card details never leave the page and are never saved (the receipt shows only the last 4 digits). To take real orders, connect a payment provider (e.g. Razorpay or Stripe) and a backend.

---

## Project structure

```
feeds-the-good/
├── index.html                 ← markup for every page and view
├── css/styles.css             ← compiled Tailwind and custom styles (ready to use)
├── js/app.js                  ← all behaviour: cart, checkout, receipt, animations…
├── assets/
│   ├── images/                ← every illustration as an SVG (dog, fox, bags, icons…)
│   └── fonts/                 ← Patrick Hand (SIL Open Font License)
├── src/input.css              ← Tailwind source (edit this, then rebuild)
├── tailwind.config.js         ← colours, fonts, shadows
├── package.json               ← build scripts
└── standalone/
    └── feeds-the-good.html    ← the whole site in ONE file (images, font, CSS, JS inlined)
```

---

## Editing

| To change… | Look in `js/app.js` for… |
|---|---|
| Product names, prices, badges, colours | `const PRODUCTS = [` |
| Product page details (ingredients, nutrition, feeding guide) | `const DETAILS = {` |
| Promo codes | `const PROMOS = {` |
| Free-delivery threshold and delivery fee | `const FREE_AT = 999, SHIP = 49;` |
| Pet tab slides and care tips | `const PETS = {` |
| Ingredients section | `const INGS = [` |
| Portion calculator maths | `function updateCalc()` |

Brand colours live in `tailwind.config.js`: `brand` is orange, `mint` is green, `sky` is light blue and `ink` is the dark text colour.

### Rebuilding the CSS (only if you add or change Tailwind classes)

```bash
npm install
npm run build        # one-off build → css/styles.css
npm run dev          # rebuilds automatically while you edit
```

Requires Node 16 or newer. Changes to `js/app.js` or to text in `index.html` don't need a rebuild.

### Clearing saved data

Saved data lives in these `localStorage` keys: `ftg_cart`, `ftg_promo`, `ftg_orders` and `ftg_details`. To reset, open DevTools → Application → Local Storage and delete them, or run `localStorage.clear()` in the console.

---

## Browser support

Recent versions of Chrome, Edge, Safari and Firefox, on desktop and mobile.

## Credits and licences

- Typeface: **Patrick Hand** by Patrick Wagesreiter, under the SIL Open Font License 1.1 (see `assets/fonts/`).
- Illustrations: original SVGs made for this project.
- Prices, promo codes, nutrition figures and FAQ answers are placeholders. Replace them before going live.
"# Feeds-the-Good" 
