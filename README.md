<div align="center">

# 🐾 Feeds the Good

**Natural food and little extras for dogs, cats and rabbits.**<br>
A playful pet-food shop built with plain HTML, Tailwind CSS and vanilla JavaScript.

![HTML](https://img.shields.io/badge/HTML-1B2230?style=flat-square&logo=html5&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-2A8C5F?style=flat-square&logo=tailwindcss&logoColor=white)
![JavaScript](https://img.shields.io/badge/Vanilla_JS-ABDDF6?style=flat-square&logo=javascript&logoColor=1B2230)
![No backend](https://img.shields.io/badge/no_backend-A6E39A?style=flat-square&logoColor=1B2230)

<img src="docs/preview.png" alt="Feeds the Good home page: a blue dog climbs out of a hole below the headline 'From Mini to Daily to Special to Nature'" width="860">

</div>

## ✨ Highlights

- **Shop:** filters, pack sizes, product pages, and a cart with promo codes and a free-delivery bar
- **Checkout:** three steps, with UPI, card or cash on delivery
- **Receipt:** a cute paper slip that prints out of a little printer, with order tracking
- **Feel:** friendly mascots, a pinned "How it works" story and gentle motion that respects *reduce motion*
- **Simple:** no frameworks and no backend. Runs from a folder, even offline.

## 🚀 Quick start

```bash
npx serve .        # then open http://localhost:3000
```

Or just open `index.html` in a browser. To share the whole site as **one file**, send `standalone/feeds-the-good.html`.

## 🗺️ Pages

| Page | File |
|---|---|
| Home | `index.html` |
| Shop | `shop.html` |
| Product | `product.html?p=daily` |
| Cart | `cart.html` |
| Checkout and receipt | `checkout.html` |
| About | `about.html` |

## 🛠️ Editing

All six pages are generated from one template, so edit the sources, not the built pages:

| Change | Where |
|---|---|
| Markup and text | `src/template.html` |
| Styles | `src/input.css` |
| Behaviour, products, prices, promo codes | `js/app.js` |
| Colours and fonts | `tailwind.config.js` |

Then rebuild:

```bash
npm install
npm run build                # pages + css/styles.css
node build-standalone.js     # optional: the single-file copy
```

## 🎨 Design

| | |
|---|---|
| **Fonts** | Fredoka (headings) and Nunito (text), self-hosted |
| **Colours** | ink `#1B2230` · brand `#2A8C5F` · mint `#A6E39A` · sky `#ABDDF6` |

## 📁 Structure

```
├── src/            template.html + input.css (edit these)
├── js/app.js       all behaviour
├── css/            built styles
├── assets/         SVG illustrations and fonts
├── standalone/     the whole site in one HTML file
└── *.html          built pages
```

## 📝 Notes

- **Payments are a demo.** Nothing is charged and card details are never stored. Connect a provider such as Razorpay or Stripe, plus a backend, before taking real orders.
- Cart, orders and saved details live in `localStorage` (`ftg_*` keys). Run `localStorage.clear()` to reset.
- Prices, promo codes, nutrition figures and FAQ answers are placeholders.
- Fonts are under the SIL Open Font License (see `assets/fonts/`). Illustrations are original to this project.

<div align="center"><sub>Made with 💚 for pets everywhere.</sub></div>
