# India Realty — Real Estate Website

A modern, responsive, single-page Indian real estate website built strictly with **HTML5**, **CSS3**, and **Vanilla JavaScript** (zero frontend frameworks).

## Color Palette

| Role | Color | Hex |
| --- | --- | --- |
| Primary Navy Blue | Deep Navy | `#101E49` |
| Secondary Orange | Brand Orange | `#FF7900` |
| White | Surface | `#FFFFFF` |
| Light Background | Section Tint | `#F7F8FC` |
| Body Text | Slate Navy | `#17213D` |
| Purple Accent | Highlight | `#6424B8` |

## Folder Structure

```text
india-realty/
│
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   └── script.js
│
├── images/
│   ├── logo.png
│   ├── hero-banner.jpg
│   ├── apartment.jpg
│   ├── apartment-rent.jpg
│   ├── villa.jpg
│   ├── villa-why.jpg
│   ├── commercial.jpg
│   ├── retail.jpg
│   ├── plot.jpg
│   ├── farm-house.jpg
│   ├── projects.jpg
│   ├── charminar.jpg
│   ├── avatar-1.jpg
│   ├── avatar-2.jpg
│   └── avatar-3.jpg
│
└── README.md
```

## Included Sections (Single Page)

1. **Sticky Header & Navigation** — Brand logo, tagline (*Real Estate Solutions Across India*), smooth anchor links, active section highlight, direct call link, and responsive hamburger menu (no login/signup/registration).
2. **Hero Section** — Full-width residential banner, four trust indicators, interactive **Buy / Rent / Sell / Projects** tabs, and dynamic search filters (City, Property Type, Budget).
3. **Popular Property Categories** — Six clickable category cards (*Apartments, Villas, Plots / Land, Commercial, Retail / Shops, Farm Houses*) that filter listings live.
4. **Featured Properties** — Dynamic cards showcasing all 4 requested Hyderabad featured properties by default, plus **View All Properties** expanding to 10 verified listings across Hyderabad, Bengaluru, Mumbai, and Pune.
5. **Projects Spotlight** — RERA-approved residential township showcase with quick filter and brochure inquiry pre-fill.
6. **Why Choose India Realty?** — Two-column section featuring luxury villa photography and five key trust pillars.
7. **Our Services** — Four colourful action cards (*Buy a Property, Sell a Property, Rent a Property, Invest in Projects*).
8. **Customer Testimonials** — Dark navy/purple gradient band with three white 5-star review cards and profile avatars.
9. **Contact Section** — Three-area layout with Hyderabad contact info, validated enquiry form, and Charminar visual.
10. **Footer** — Dark navy footer with quick links, property categories, social icons, Privacy Policy & Terms modals, and copyright notice.

## JavaScript Features

- Responsive mobile navigation drawer with backdrop & `Escape` key support
- Sticky header elevation and back-to-top button
- Smooth scrolling with sticky-header offset
- Active navigation highlighting via `IntersectionObserver`
- Interactive **Buy / Rent / Sell / Projects** tabs with dynamic budget options
- Multi-filter property search (city, type, budget)
- Clickable category card filtering
- Wishlist heart toggle with live counter & **Saved** filter
- Persistent favourites saved in `localStorage`
- Property details modal with dynamic specs, amenities & enquiry pre-fill
- Contact form validation with inline field errors
- Success confirmation banner and toast notifications
- Dynamic property card rendering from a structured JS dataset
- **View All Properties** expand/collapse toggle

## How to Run

Simply open `india-realty/index.html` directly in any modern browser (Chrome, Edge, Firefox, or Safari). All images and icons are bundled locally so the site works cleanly offline.
