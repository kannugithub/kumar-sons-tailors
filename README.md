# Kumar Sons Tailors — E-Commerce Website

A premium, luxury e-commerce website for Kumar Sons Tailors built with React + Vite + SCSS + Redux Toolkit.

## 🚀 Tech Stack

- **React 18** + **Vite 5** — Fast, modern frontend
- **React Router v6** — Client-side routing
- **Redux Toolkit** — Global state management
- **SCSS** — Styling with global color control via `_variables.scss`
- **react-hot-toast** — Elegant notifications
- **react-icons** — Icon library

## 📁 Project Structure

```
src/
├── assets/            # Logo, images
├── components/
│   ├── Navbar/        # Navigation bar
│   ├── Footer/        # Footer
│   └── CartDrawer/    # Sliding cart drawer
├── pages/
│   ├── Home/          # Homepage with all sections
│   ├── Services/      # Services detail page
│   ├── Collections/   # Gallery/shop page
│   ├── About/         # Brand story page
│   ├── Booking/       # Appointment booking
│   └── Contact/       # Contact form + map
├── store/
│   ├── store.js       # Redux store
│   ├── cartSlice.js   # Cart state
│   ├── uiSlice.js     # UI state (nav, filters)
│   └── bookingSlice.js # Booking form state
└── styles/
    ├── _variables.scss # 🎨 Global color system (edit here!)
    └── global.scss     # Global styles, buttons, utilities
```

## 🎨 Color System

All colors are controlled globally via `src/styles/_variables.scss`:

```scss
$color-gold: #c9a84c;        // Primary accent
$color-blue: #1a3a6b;        // Secondary accent
$color-black: #0a0a0a;       // Background
$color-white: #ffffff;        // Text
$color-cream: #f8f4ec;       // Light backgrounds
// ...and many more
```

**To change the brand colors**, simply update values in `_variables.scss` — all components will update automatically.

## 🛠️ Setup & Run

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📦 Redux State

| Slice | Purpose |
|-------|---------|
| `cartSlice` | Add/remove items, cart total, cart open/close |
| `uiSlice` | Mobile nav toggle, collection filter |
| `bookingSlice` | Appointment form data, submission status |

## 🌐 Pages

| Route | Page |
|-------|------|
| `/` | Homepage |
| `/services` | All Services |
| `/collections` | Gallery & Shop |
| `/about` | Brand Story |
| `/booking` | Book Appointment |
| `/contact` | Contact Us |

## ✨ Features

- ✅ Luxury dark theme with gold accents
- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ Animated hero section
- ✅ Sliding cart drawer
- ✅ Collection filters (Redux-powered)
- ✅ Booking form with Redux state
- ✅ Smooth page transitions
- ✅ SEO meta tags
- ✅ Custom scrollbar
- ✅ Toast notifications
