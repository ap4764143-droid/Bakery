# The Butter & Bloom — Bakery Website

A responsive, multi-page bakery website built with HTML, CSS and vanilla JavaScript.

## Pages
- `index.html` — home page, featured products and newsletter form
- `menu.html` — menu catalogue with category filters and add-to-basket buttons
- `about.html` — bakery story and values
- `contact.html` — contact details and enquiry form

## Folder structure
```text
THE_BUTTER_AND_BLOOM/
├── index.html
├── menu.html
├── about.html
├── contact.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── main.js
└── assets/
    └── bb-mark.svg
```

## Run locally
Open `index.html` in a browser. For the best development experience, use VS Code with the Live Server extension.

## Features
- Responsive layout with mobile navigation
- Separate pages with shared styling and JavaScript
- Menu category filters
- Demo basket using browser `localStorage`
- Contact and newsletter form validation with demo confirmation
- Accessible labels and button states

## Important notes
- Product photos are loaded from Unsplash URLs and require an internet connection.
- Google Fonts are loaded online; fallback fonts are included.
- Basket data is stored only in the visitor's browser. It is not a real checkout/payment system.
- Contact and newsletter forms are front-end demos. Connect Formspree, EmailJS or a backend to receive submissions.
- Replace the sample address, phone number, product prices and social links with your real bakery details before publishing.

## Deploy on GitHub Pages
1. Create a GitHub repository, e.g. `the-butter-and-bloom`.
2. Upload all files and folders while keeping the structure intact.
3. Open **Settings → Pages**.
4. Select **Deploy from a branch**, choose `main` and `/ (root)`, then save.
5. GitHub Pages will provide your public website URL after deployment.
