# Vastraangan Ecommerce Website

Vastraangan is a mobile-first demo ecommerce website for an Indian fashion brand. It showcases women's ethnic wear, women's western wear, and men's clothing in a calm ivory and heritage-green visual style.

## Features

- Responsive home, shop, product, cart, about, and contact pages
- Product filters and dynamic product details
- Shopping cart saved in the browser with `localStorage`
- Quantity updates, item removal, and automatic total calculation
- WhatsApp checkout with pre-filled order details
- UPI payment placeholder for future Razorpay integration
- SEO titles, descriptions, and social-sharing tags
- No frameworks, build tools, or package installation required

## Technology

- HTML5
- CSS3
- Vanilla JavaScript
- Browser `localStorage`

## Preview Locally

You can open `index.html` directly in a browser.

For a local web-server preview, open a terminal in this folder and run:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000` in your browser.

## Important Demo Details

The products, reviews, policies, WhatsApp number, email address, UPI ID, QR code, and images are demo content. Replace them with the client's final information before accepting real orders or payments.

The editable product catalogue is stored in `js/products.js`. Store contact and payment placeholders are near the top of `js/main.js`.

## Deployment

This static website can be hosted on GitHub Pages, Netlify, Cloudflare Pages, or another static hosting service.

