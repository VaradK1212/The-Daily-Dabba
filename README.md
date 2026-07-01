# 🍱 The Daily Dabba — Food Delivery Website

A responsive food delivery landing page built with **HTML, CSS, and vanilla JavaScript**, created for Internship Task 2. It combines a contact form with validation, a Flexbox/Grid responsive layout, and a dynamic cart built through DOM manipulation.

## 🔗 Live Demo
_(Add your GitHub Pages link here once deployed — see "Deploying with GitHub Pages" below)_

## ✨ Features

- **Contact form with input types** — text, email, tel, and textarea fields styled with custom CSS
- **JavaScript form validation** — checks required fields, validates email format with regex, validates phone number length, and shows inline error messages
- **Responsive layout** — Flexbox for the navigation bar and step sections, CSS Grid for the menu, with media queries for tablet (900px) and mobile (640px) breakpoints
- **Dynamic cart (DOM manipulation)** — add/remove dishes from a live cart panel, with running item count and total price, similar to a dynamic to-do list
- **Category filtering** — a tiffin-tier-styled filter lets users browse Breakfast, Lunch, Dinner, and Snacks
- **Toast notifications** and a mobile hamburger menu

## 🛠️ Built With

- HTML5
- CSS3 (Flexbox, Grid, custom properties, media queries)
- Vanilla JavaScript (ES6, DOM manipulation, event delegation)
- Google Fonts (Fraunces, Inter, JetBrains Mono)

## 📂 Project Structure

```
food-delivery/
├── index.html      # Page structure: nav, hero, menu, contact form, cart panel
├── style.css        # All styling, design tokens, responsive media queries
├── script.js        # Menu rendering, cart logic, form validation
└── README.md
```

## 🚀 Getting Started

1. Clone the repo:
   ```bash
   git clone https://github.com/<your-username>/<repo-name>.git
   ```
2. Open `index.html` in your browser — no build step or dependencies required.

## 🌐 Deploying with GitHub Pages

1. Push this project to a GitHub repository.
2. Go to **Settings → Pages**.
3. Under "Build and deployment", set **Source** to `Deploy from a branch`.
4. Choose the `main` branch and `/ (root)` folder, then **Save**.
5. Your site will be live at `https://<your-username>.github.io/<repo-name>/` within a minute or two.

## 📋 What Each Task Covers

| Internship Task | Where it lives |
|---|---|
| Contact form with text/email inputs | `index.html` (`#contact`), styled in `style.css` |
| JS form validation | `script.js` — `fields` object and `validateField()` |
| Flexbox + Grid responsive layout | `style.css` — nav/how-steps use Flexbox, menu uses Grid, media queries at bottom |
| Dynamic list via DOM manipulation | `script.js` — `addToCart()` / `removeFromCart()` / `renderCart()` |

## 📄 License

Free to use for learning purposes.
